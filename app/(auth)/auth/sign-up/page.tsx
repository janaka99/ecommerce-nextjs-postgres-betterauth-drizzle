import AuthWrapper from "../../_components/auth-wrapper";
import { SignUpForm } from "../../_components/forms/sign-up-form";

export default function page() {
  return (
    <AuthWrapper
      title="Create an Account"
      description="Please sign up to your account"
      signup={true}
    >
      <SignUpForm />
    </AuthWrapper>
  );
}
