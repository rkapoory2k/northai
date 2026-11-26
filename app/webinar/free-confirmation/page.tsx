import type { Metadata } from "next";
import ConfirmationPage from "@/components/webinar/ConfirmationPage";

export const metadata: Metadata = { title: "You’re registered | North AI live training", robots: { index: false } };
export default function Page() {
  return <ConfirmationPage vip={false} />;
}
