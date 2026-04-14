import "./globals.css";

export const metadata = {
  title: "AgentBazaar",
  description: "Autonomous AI agent marketplace MVP",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}