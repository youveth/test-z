import { Shippori_Mincho, Zen_Kaku_Gothic_New } from "next/font/google";
import "./globals.css";

const display = Shippori_Mincho({ weight: ["500", "700"], subsets: ["latin"], variable: "--display" });
const body = Zen_Kaku_Gothic_New({ weight: ["400", "700"], subsets: ["latin"], variable: "--body" });

export const metadata = {
  title: "Youveth | Calm work, steady growth",
  description: "Organize work, track progress and grow with less effort. Built for freelancers and small teams.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="dark" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "try{document.documentElement.dataset.theme=localStorage.theme||'dark'}catch(e){}" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
