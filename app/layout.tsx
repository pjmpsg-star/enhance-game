import "./globals.css";

export const metadata = {
  title: "3장 중 하나를 골라봐",
  description: "사진 3장 중 하나를 고르면 다음 세계로 이동합니다.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}