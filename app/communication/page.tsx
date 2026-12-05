import { Suspense } from "react";
import CommunicationScreen from "@/components/CommunicationScreen";

export default function CommunicationPage() {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-black" />}>
      <CommunicationScreen />
    </Suspense>
  );
}
