import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MAA Transport — Fleet & Machinery | Construction Equipment Hire",
  description:
    "MAA Transport provides heavy construction equipment — dumpers, excavators, pavers, rollers, water tankers and more. Call us to enquire about fleet availability.",
  keywords:
    "construction equipment hire, dumper truck, excavator, poclain, road roller, paver, transit mixer, water tanker, JCB hire",
  openGraph: {
    title: "MAA Transport — Fleet & Machinery",
    description:
      "Heavy-duty construction equipment for contractors. Trusted. Timely. Together.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600;700&family=Inter:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-brand-offwhite antialiased">
        {children}
      </body>
    </html>
  );
}
