import { DesktopLogo } from "@/components/logo";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ShoppingCart } from "lucide-react";
import Link from "next/link";
import React from "react";
import SocialLogin from "./forms/social-login";

type AuthWrapperProps = {
  title: string;
  description: string;
  children: React.ReactNode;
  login?: boolean;
  signup?: boolean;
  reset?: boolean;
};

export default function AuthWrapper({
  title,
  description,
  children,
  login = false,
  signup = false,
  reset = false,
}: AuthWrapperProps) {
  return (
    <Card className="w-full border-0 shadow-lg">
      <CardHeader>
        <div className="flex items-center justify-start gap-2">
          <div className="w-6 h-6 bg-orange-500 rounded-[2px] flex items-center justify-center">
            <ShoppingCart className="w-4 h-4 text-white" />
          </div>
          <span className="text-xl font-bold">
            <DesktopLogo size="sm" />
          </span>
        </div>
        <div className="text-center">
          <CardTitle className="text-3xl font-bold">{title}</CardTitle>
          <CardDescription className="text-base">{description}</CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        {children}
        {!reset && (
          <div className="flex gap-4">
            <SocialLogin />
          </div>
        )}
      </CardContent>
      <CardFooter className="flex justify-center">
        <p className="text-sm text-gray-600">
          {login && "Don't have an account?"}{" "}
          {signup && "Already have an account?"}{" "}
          {reset && "Remembered your password?"}{" "}
          <Link
            href={login ? "/auth/sign-up" : "/auth/login"}
            className="text-orange-500 font-medium hover:underline"
          >
            {login && "Sign Up"}
            {reset && "Login"}
            {signup && "Login"}
          </Link>
        </p>
      </CardFooter>
    </Card>
  );
}
