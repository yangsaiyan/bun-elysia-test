import { t } from "elysia";

export namespace UserModel {
  export const sessionExpired = t.Literal("Session expired");
  export const notAuthorized = t.Literal("Not authorized");

  export type sessionExpired = typeof sessionExpired.static;
  export type notAuthorized = typeof notAuthorized.static;
}
