"use client";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth/auth-client";
import {
  SUPPORTED_OAUTH_PROVIDER_DETAILS,
  SUPPORTED_OAUTH_PROVIDERS,
} from "@/lib/auth/o-auth-providers";

export default function SocialLogin() {
  return (
    <>
      {SUPPORTED_OAUTH_PROVIDERS.map((provider) => {
        const Icon = SUPPORTED_OAUTH_PROVIDER_DETAILS[provider].Icon;

        return (
          <Button
            variant="outline"
            type="button"
            key={provider}
            className="flex-1 h-12 border-gray-200 hover:bg-gray-50"
            onClick={() => {
              authClient.signIn.social({ provider, callbackURL: "/" });
            }}
          >
            <Icon className="w-5 h-5 mr-2" />
            {SUPPORTED_OAUTH_PROVIDER_DETAILS[provider].name}
          </Button>
        );
      })}
    </>
  );
}
