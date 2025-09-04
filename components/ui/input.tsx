"use client";
import * as React from "react";
import { cn } from "@/components/ui/lib-cn";

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={cn(
        "w-full rounded-md bg-white/10 px-3 py-2 text-white placeholder-white/60 outline-none ring-1 ring-white/15 focus:ring-2 focus:ring-brand",
        className
      )}
      {...props}
    />
  )
);
Input.displayName = "Input";
