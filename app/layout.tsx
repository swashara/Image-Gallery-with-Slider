import "./globals.css";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Image Gallery",
  description: "Responsive image gallery with modal slider",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        <div className="max-w-6xl mx-auto p-6">{children}</div>
      </body>
    </html>
  );
}
