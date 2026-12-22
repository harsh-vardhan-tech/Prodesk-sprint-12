import "./globals.css";

export const metadata = {
  title: "UI Component Kit",
  description: "Reusable UI components documented in Storybook"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
