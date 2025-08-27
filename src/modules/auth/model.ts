import { t } from "elysia";

export namespace AuthModel {
  //dtos
  export const signUpBody = t.Object({
    username: t.String(),
    password: t.String(),
  });

  export const signInBody = t.Object({
    username: t.String(),
    password: t.String(),
  });

  export type signInBody = typeof signInBody.static;

  export type signUpBody = typeof signUpBody.static;

  export const signInResponse = t.Object({
    username: t.String(),
    token: t.String(),
  });

  export const signUpResponse = t.Object({
    username: t.String(),
    token: t.String(),
  });

  export type signInResponse = typeof signInResponse.static;
  export type signUpResponse = typeof signUpResponse.static;

  export const signInInvalid = t.Literal("Invalid username or password");
  export type signInInvalid = typeof signInInvalid.static;

  export const signUpInvalid = t.Literal("Username already exists");
  export type signUpInvalid = typeof signUpInvalid.static;

  export const signInSuccess = t.Literal("Sign in successful");
  export type signInSuccess = typeof signInSuccess.static;

  export const signUpSuccess = t.Literal("Sign up successful");
  export type signUpSuccess = typeof signUpSuccess.static;
}
