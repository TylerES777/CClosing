"use client";
import { Scene } from "@/components/ui/rubik-s-cube";

export function DemoOne() {
  return (
    <div className="absolute inset-0 -z-10">
      <Scene />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60" />
    </div>
  );
}
