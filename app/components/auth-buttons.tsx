"use client";
import { Button } from "@/components/ui/button";
import {
  SignInButton,
  SignUpButton,
  UserButton,
  useAuth,
} from "@clerk/nextjs";
import { ModeToggle } from "./mode";

export default function AuthButtons() {
  const { isSignedIn, isLoaded } = useAuth();

  if (!isLoaded) return null;

  if (isSignedIn) {
    return <UserButton />;
  }

  return (
    <div className="flex items-center gap-3">
      <SignInButton mode="modal">
        <Button variant="default">Sign In</Button>
      </SignInButton>

      <SignUpButton mode="modal">
        <Button variant="secondary">Sign Up</Button>
      </SignUpButton>
      <ModeToggle></ModeToggle>
    </div>
  );
}