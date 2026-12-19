import "./globals.css";

export const metadata = {
  title: "The Art of a Story",
  description: "An interactive 3D book experience.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
