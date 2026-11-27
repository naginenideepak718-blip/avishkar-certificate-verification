
import "./globals.css";

export const metadata = {
  title: "Avishkar | Certificate Verification",
  description: "Verify your Avishkar internship certificate."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
