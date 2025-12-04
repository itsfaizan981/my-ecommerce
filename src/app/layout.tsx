import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "NextShop",
  description: "Professional E-commerce Store",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased flex flex-col min-h-screen">
        <Header />       {/* ✅ Client Component */}
        <main className="flex-1">{children}</main>
        <Footer />       {/* ✅ Client Component */}
      </body>
    </html>
  );
}
