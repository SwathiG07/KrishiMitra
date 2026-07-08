import "./globals.css";

export const metadata = {
  title: "KrishiMitra — Agricultural Intelligence for Indian Farmers",
  description:
    "Voice-and-SMS agricultural intelligence platform for small/marginal Indian farmers. Crop recommendations, dry-spell advisories, and crop health diagnosis with RSK routing.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
