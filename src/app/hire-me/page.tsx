import type { Metadata } from "next";
import { HireMeClient } from "@/components/hire/HireMeClient";

export const metadata: Metadata = {
  title: "Hire Me",
  description:
    "Recruiter overview for Kanisha Mohan — interactive role-fit explorer for Frontend, Full-Stack, and QA/API Testing roles.",
};

export default function HireMePage() {
  return <HireMeClient />;
}
