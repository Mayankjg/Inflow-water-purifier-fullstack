import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
export const metadata: Metadata = { title: "Inflow Water Technologies | Water Solutions for a Better World", description: "Water purification solutions for homes, businesses and industries, backed by expert installation and service support." };
export default function RootLayout({ children }: { children: React.ReactNode }) {
    return <html lang="en">
        <body>
            <Navbar />
            <main>{children}</main>
            <Footer />
        </body>
    </html>
}
