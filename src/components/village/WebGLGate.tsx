"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useWebGLSupport } from "@/hooks/useWebGLSupport";

interface WebGLGateProps {
  children: React.ReactNode;
  fallbackPath?: string;
}

export default function WebGLGate({
  children,
  fallbackPath = "/cli",
}: WebGLGateProps) {
  const supported = useWebGLSupport();
  const router = useRouter();

  useEffect(() => {
    if (supported === false) {
      router.replace(fallbackPath);
    }
  }, [supported, router, fallbackPath]);

  // While detecting, render nothing (loading screen handles the UX)
  if (supported === null || supported === false) {
    return null;
  }

  return <>{children}</>;
}
