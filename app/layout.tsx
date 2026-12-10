import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import { getSession } from "@/lib/auth";
import { headers } from "next/headers";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Assignment Tracker",
  description: "Student Assignment & Performance Tracker",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await getSession();
  const headersList = headers();
  const pathname = headersList.get("x-invoke-path") || "";
  
  // Hide sidebar and navbar on home, login, and register pages
  const isFullScreenPage = pathname === "/" || pathname === "/login" || pathname === "/register";

  return (
    <html lang="en">
      <body className={`${inter.className} bg-slate-50 text-slate-900`}>
        {!isFullScreenPage && (
          <Navbar user={session ? { name: session.email, role: session.role } : null} />
        )}
        <div className={`flex ${isFullScreenPage ? 'min-h-screen w-full' : 'min-h-[calc(100vh-64px)]'}`}>
          {session && !isFullScreenPage && (
            <Sidebar role={session.role as "admin" | "teacher" | "student"} />
          )}
          <main className={`flex-1 ${isFullScreenPage ? '' : 'p-6 md:p-8 overflow-y-auto'}`}>
            {isFullScreenPage ? (
              children
            ) : (
              <div className="max-w-6xl mx-auto">
                {children}
              </div>
            )}
          </main>
        </div>
      </body>
    </html>
  );
}