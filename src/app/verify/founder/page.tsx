import type { Metadata } from "next";
import { getMemberBySlug } from "@/data/team";
import VerificationCard from "@/components/verify/VerificationCard";
import { notFound } from "next/navigation";

const member = getMemberBySlug("founder");

export const metadata: Metadata = {
  title: "Founder & CEO Verification | Plenoware Tech",
  description:
    "Official verification page for Nafis Quaisar, Founder & CEO of Plenoware Tech. Verify employment status and credentials.",
  robots: { index: false, follow: false },
};

export default function FounderVerificationPage() {
  if (!member) return notFound();
  return <VerificationCard member={member} />;
}
