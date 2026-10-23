
"use client";

import {
  SignInButton,
  SignUpButton,
  UserButton,
  useAuth,
} from "@clerk/nextjs";

export default function AuthButtons() {
  const { isSignedIn, isLoaded } = useAuth();

  if (!isLoaded) return null;

  if (isSignedIn) {
    return <UserButton />;
  }

  return (
    <div className="flex items-center gap-3">
      <SignInButton mode="modal">
        <button className="rounded-md border px-4 py-2">
          Sign In
        </button>
      </SignInButton>

      <SignUpButton mode="modal">
        <button className="rounded-md bg-black px-4 py-2 text-white">
          Sign Up
        </button>
      </SignUpButton>
    </div>
  );
}
