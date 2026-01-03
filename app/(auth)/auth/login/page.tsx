import AuthWrapper from "../../_components/auth-wrapper";
import { LoginForm } from "../../_components/forms/login-form";

export default function page() {
  return (
    <AuthWrapper
      title="Welcome Back"
      description="Please login to your account"
      login={true}
    >
      <LoginForm />
    </AuthWrapper>
  );
}
