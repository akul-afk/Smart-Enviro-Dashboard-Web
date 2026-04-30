import "./globals.css";
import LayoutWrapper from "@/shared/components/layout/LayoutWrapper";

export const metadata = {
  title: "EcoSmart EDU | Environmental Dashboard",
  description: "Smart Environmental Education Dashboard",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <LayoutWrapper>
          {children}
        </LayoutWrapper>
      </body>
    </html>
  );
}
