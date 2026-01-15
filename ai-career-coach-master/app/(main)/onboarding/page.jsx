import { redirect } from "next/navigation";
import { industries } from "@/data/industries";
import OnboardingWrapper from "./_components/onboarding-wrapper";
import { getUserOnboardingStatus } from "@/actions/user";

export default async function OnboardingPage() {
  // Check if user is already onboarded
  const { isOnboarded } = await getUserOnboardingStatus();

  if (isOnboarded) {
    redirect("/dashboard");
  }

  return (
    <main>
      <OnboardingWrapper industries={industries} />
    </main>
  );
}
