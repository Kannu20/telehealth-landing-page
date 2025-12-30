// src/app/layout.tsx
import "./globals.css";

export const metadata = {
  title: "Telehealth Platform",
  description: "AI Powered Healthcare Platform",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-white text-slate-900">
        {children}
      </body>
    </html>
  );
}
