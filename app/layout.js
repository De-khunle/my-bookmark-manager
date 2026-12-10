import "./globals.css";

export const metadata = {
  title: "Bookmark Manager",
  description: "Save and organise your favourite websites.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
