"use client";

import { UserButton } from "@clerk/nextjs";
import { useEffect, useState } from "react";

export default function UserMenu() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <div className="w-7 h-7" />;

  return <UserButton />;
}