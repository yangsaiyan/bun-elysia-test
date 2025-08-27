import { Elysia, t } from "elysia";
import { cookie } from "@elysiajs/cookie";

import { jwt } from "@elysiajs/jwt";
import { UserModel } from "./model";

export const user = new Elysia({ prefix: "/user" })
  .use(cookie())
  .use(
    jwt({
      name: "jwt",
      secret: Bun.env.JWT_SECRET ?? "secret",
    })
  )
  .get("/", async ({ cookie: { auth }, jwt }) => {
    const token = auth.value;

    if (!token) {
      throw UserModel.sessionExpired;
    }

    const verificationStatus = await jwt.verify(token);

    if (!verificationStatus) {
      throw UserModel.notAuthorized;
    }

    return { username: verificationStatus.username, status: "success" };
  });
