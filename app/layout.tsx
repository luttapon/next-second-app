import type { Metadata } from "next";
import { Kanit } from "next/font/google";
import "./globals.css";
import localFont from "next/font/local";

// const kanit = Kanit({
//   subsets: ["latin"],
//   weight: ["100", "200", "300", "400", "500", "600", "700"],
// });

const dsthunder = localFont({
  src: "./fonts/DSThunderTester.ttf",
});

export const metadata: Metadata = {
  title: "DTI-SAU 2025",
  description: "Aventure 888 พร้อมให้บริการ 24 ชั่วโมง",
  keywords: ["DTI-SAU", "พร้อมให้บริการ 24 ชั่วโมง"],
  icons: {
    icon: [
      {
        url: "next.svg",
        type: "image/svg+xml",
      },
    ],
  },
  authors: [
    {
      name: "DTI-SAU",
      url: "https://dti-sau.com",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        // className={kanit.className}
        className={dsthunder.className}>
        {children}
      </body>
    </html>
  );
}
