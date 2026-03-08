import type { Metadata } from "next";
import VillagePage from "@/components/village/VillagePage";

export const metadata: Metadata = {
  title: "Nahwan Kim — 빌리지 포트폴리오",
  description:
    "Nahwan Kim의 인터랙티브 3D 빌리지 포트폴리오 — 서울 기반 풀스택 & 임베디드 엔지니어",
  openGraph: {
    title: "Nahwan Kim",
    description: "인터랙티브 3D 빌리지 포트폴리오",
    url: "https://nahwan.kim",
    siteName: "nahwan.kim",
    type: "website",
  },
  icons: { icon: "/favicon.ico" },
};

export default function Home() {
  return <VillagePage />;
}
