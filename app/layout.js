import {Suspense} from "react";
import {Geist, Geist_Mono} from "next/font/google";
import {ProfileBootstrap} from "../components/profile-bootstrap.jsx";
import {ThemeProvider} from "../components/theme-provider.jsx";
import "./globals.css";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata = {
    title: "PDV Starter Kit",
    description: "Next.js starter kit with GitHub authentication and Prisma on MySQL.",
};

export default function RootLayout({children}) {
    return (
        <html
            lang="en"
            className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
            suppressHydrationWarning
        >
        <body className="min-h-full flex flex-col">
        <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
        >
            <Suspense
                fallback={
                    <div
                        className="min-h-screen bg-background"
                        aria-hidden="true"
                    />
                }
            >
                <ProfileBootstrap>{children}</ProfileBootstrap>
            </Suspense>
        </ThemeProvider>
        </body>
        </html>
    );
}
