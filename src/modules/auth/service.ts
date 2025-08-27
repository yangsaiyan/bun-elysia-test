import { status } from "elysia";
import type { AuthModel } from "./model";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export abstract class Auth {
  static async signIn({ username, password }: AuthModel.signInBody) {
    const user = await prisma.user.findUnique({ where: { username } });

    if (!user || !(await Bun.password.verify(password, user.password)))
      throw status(
        400,
        "Invalid username or password" satisfies AuthModel.signInInvalid
      );

    return { username, status: "success" };
  }

  static async signUp({ username, password }: AuthModel.signUpBody) {
    const checkUser = await prisma.user.findUnique({ where: { username } });

    if (checkUser) {
      throw status(
        400,
        "Username already exists" satisfies AuthModel.signUpInvalid
      );
    }

    const hashedPassword = await Bun.password.hash(password);

    try {
      await prisma.user.create({
        data: { username, password: hashedPassword },
      });
    } catch (error) {}

    return { username, status: "success" };
  }
}
