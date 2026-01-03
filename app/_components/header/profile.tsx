"use client";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { authClient } from "@/lib/auth/auth-client";
import { DollarSign, Grid, LogOutIcon, Settings, User } from "lucide-react";
import Link from "next/link";

export function Profile() {
  const { data: session, isPending: loading } = authClient.useSession();

  if (loading) {
    return (
      <Button variant="ghost" size="icon" disabled>
        <>
          <User className="h-5 w-5" />
          <span className="sr-only">Account</span>
        </>
      </Button>
    );
  }

  if (!session?.user) {
    return (
      <div className="flex items-center gap-2">
        <Button size="sm" variant="ghost" asChild>
          <Link href="/auth/login">Login</Link>
        </Button>
        <Button size="sm" className="bg-orange-500 hover:bg-orange-600" asChild>
          <Link href="/auth/sign-up">Sign Up</Link>
        </Button>
      </div>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon">
          <>
            <User className="h-5 w-5" />
            <span className="sr-only">Account</span>
          </>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="start">
        <DropdownMenuLabel>My Account</DropdownMenuLabel>
        <DropdownMenuGroup>
          <DropdownMenuItem>
            Profile
            <DropdownMenuShortcut>
              <User className="w-4 h-4 mr-2 inline-block" />
            </DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem>
            Billing
            <DropdownMenuShortcut>
              <DollarSign className="w-4 h-4 mr-2 inline-block" />
            </DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem>
            Settings
            <DropdownMenuShortcut>
              <Settings className="w-4 h-4 mr-2 inline-block" />
            </DropdownMenuShortcut>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuSeparator />
        <DropdownMenuItem>GitHub</DropdownMenuItem>
        <DropdownMenuItem>Support</DropdownMenuItem>
        <DropdownMenuItem disabled>API</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <button
            onClick={async () => {
              await authClient.signOut();
            }}
            className="w-full"
          >
            sign out
            <DropdownMenuShortcut>
              <LogOutIcon className="w-4 h-4 mr-2 inline-block" />
            </DropdownMenuShortcut>
          </button>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
