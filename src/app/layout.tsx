import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LiveStream - Plataforma de Streaming ao Vivo",
  description: "Plataforma de transmissões ao vivo com WebRTC. Assista streams, interaja no chat e solicite sessões privadas.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="font-poppins antialiased">
        {children}
      </body>
    </html>
  );
}
