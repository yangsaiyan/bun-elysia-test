import { status } from "elysia";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export abstract class User {
  static async getUser({ username }: { username: string }) {
    const user = await prisma.user.findUnique({ where: { username } });
    return user;
  }
}
