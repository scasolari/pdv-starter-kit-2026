"use server";

import { signIn, signOut } from "../../auth.js";

export async function signInWithGitHub() {
  await signIn("github");
}

export async function signOutUser() {
  await signOut();
}
