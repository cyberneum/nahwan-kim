import type { Metadata } from "next";
import Terminal from "@/components/Terminal";

export const metadata: Metadata = {
  title: "Nahwan Kim | 터미널",
  description: "터미널 포트폴리오 — 'help'를 입력해보세요",
  openGraph: {
    title: "Nahwan Kim | 터미널",
    description: "터미널 포트폴리오 — 'help'를 입력해보세요",
    url: "https://nahwan.kim/cli",
    siteName: "nahwan.kim",
    type: "website",
  },
};

export default function CliPage() {
  return (
    <div className="terminal-page">
      <Terminal />
    </div>
  );
}
