"use client";
import { authClient } from "@/lib/auth/auth-client";
export default function Logout() {
  return (
    <button
      onClick={async () => {
        await authClient.signOut();
      }}
    >
      sign out
    </button>
  );
}
