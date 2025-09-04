export const metadata = {
  title: "CloseRoom — The deal room where prospects become clients",
  description:
    "CloseRoom unifies video calls, e-signatures, payments, and client management into one closing workspace."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="bg-hero-gradient">
      <body className="min-h-screen text-white antialiased">{children}</body>
    </html>
  );
}
