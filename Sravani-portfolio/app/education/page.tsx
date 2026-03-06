"use client";

import { redirect } from "next/navigation";
import { useEffect } from "react";

export default function EducationPage() {
  useEffect(() => {
    redirect("/#education");
  }, []);

  return null;
}
