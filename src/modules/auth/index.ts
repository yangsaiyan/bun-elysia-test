import { Elysia, t } from "elysia";
import { cookie } from "@elysiajs/cookie";

import { Auth } from "./service";
import { AuthModel } from "./model";
import { jwt } from "@elysiajs/jwt";

export const auth = new Elysia({ prefix: "/auth" })
  .use(cookie())
  .use(
    jwt({
      name: "jwt",
      secret: "asdasdasdasdasdasdasdasd",
    })
  )
  // default route
  .get("/", "auth")
  // sign in route
  .post(
    "/sign-in",
    async ({ body: { username, password }, cookie: { auth }, jwt }) => {
      const response = await Auth.signIn({ username, password });

      if (response) {
        const token = await jwt.sign(response);
        auth.set({
          value: token,
          httpOnly: true,
          maxAge: 7 * 86400,
          path: "/",
        });
      }

      return response;
    },
    {
      body: AuthModel.signInBody,
    }
  )
  // sign up route
  .post(
    "/sign-up",
    async ({ body: { username, password }, cookie: { auth }, jwt }) => {
      const response = await Auth.signUp({ username, password });

      if (response) {
        const token = await jwt.sign(response);
        auth.set({
          value: token,
          httpOnly: true,
          maxAge: 7 * 86400,
          path: "/",
        });
      }
      return response;
    },
    {
      body: AuthModel.signUpBody,
    }
  );
