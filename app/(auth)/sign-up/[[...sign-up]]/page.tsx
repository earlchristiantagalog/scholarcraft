import { SignUp } from "@clerk/nextjs";
import { clerkAppearance } from "@/lib/clerkTheme";

export default function SignUpPage() {
  return (
    <SignUp
      appearance={clerkAppearance}
      routing="path"
      path="/sign-up"
      signInUrl="/sign-in"
      forceRedirectUrl="/"
    />
  );
}
