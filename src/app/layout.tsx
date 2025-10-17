import "@/app/globals.css";
import { Inter } from "next/font/google";
import React, { ReactNode } from "react";

interface Props {
  children?: ReactNode;
}
const inter = Inter({
  subsets: ["latin"],
  display: "block",
  variable: "--font-inter",
});

export default function RootLayout({ children }: Props) {
  return (
    <html lang="en" className={`${inter.variable} font-sans`}>
      <head>
        <title>Next JS Sample Repo</title>
      </head>
      <body>
        <div>{children}</div>
      </body>
    </html>
  );
}
