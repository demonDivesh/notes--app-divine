import "../styles/globals.css";
import "../styles/layout.css";

export const metadata = {
  title: "Notes App",
  description: "Simple full-stack notes app",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
