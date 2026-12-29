import type { Metadata } from "next";
import "./style.css";

export const metadata: Metadata = {
  title: "サンレンタン ONLINE",
  description: "友達と遊べるサンレンタン風オンラインゲーム"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ja"><body>{children}</body></html>;
}
