import type { Metadata } from "next";
import "./globals.css";
import { AdminProvider } from "../context/AdminContext";
import AdminSidebar from "../components/AdminSidebar";
import AdminHeader from "../components/AdminHeader";
import ToastContainer from "../components/Toast";

export const metadata: Metadata = {
  title: "Maharani Sarees - Admin Management Console",
  description: "Official Admin Panel for Maharani Sarees luxury e-commerce store.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-[#fcf9f5] min-h-screen text-stone-900">
        <AdminProvider>
          <div className="flex min-h-screen">
            <AdminSidebar />
            <div className="flex-1 flex flex-col min-w-0">
              <AdminHeader />
              <main className="flex-1 p-8 overflow-y-auto">
                {children}
              </main>
            </div>
          </div>
          <ToastContainer />
        </AdminProvider>
      </body>
    </html>
  );
}
