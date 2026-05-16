// app/layout.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { UserProvider } from "@/context/UserContext";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Eurovision Jury",
  description: "Score the performances live!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <UserProvider>
          <main className="max-w-md mx-auto min-h-screen bg-euroDark relative shadow-2xl overflow-x-hidden">
            {children}
          </main>
        </UserProvider>
      </body>
    </html>
  );
}