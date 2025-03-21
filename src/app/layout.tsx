import "./globals.css";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <link rel="icon" href="./favicon.svg" />
      <body className="bg-white font-Alata">{children}</body>
    </html>
  );
}
