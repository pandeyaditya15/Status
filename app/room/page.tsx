import { Suspense } from "react";
import RoomScreen from "@/components/RoomScreen";

export default function RoomPage() {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-black" />}>
      <RoomScreen />
    </Suspense>
  );
}
