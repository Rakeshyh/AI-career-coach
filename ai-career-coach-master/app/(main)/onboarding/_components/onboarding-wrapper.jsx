"use client";

import dynamic from "next/dynamic";

const OnboardingForm = dynamic(() => import("./onboarding-form"), { ssr: false });

export default function OnboardingWrapper({ industries }) {
  return <OnboardingForm industries={industries} />;
}
