import "./globals.css";

export const metadata = {
  title: "kocholo:)",
  description: "ما",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
