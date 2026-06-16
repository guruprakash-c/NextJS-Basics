import { interTight } from './ui/font';
import './ui/global.css';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`{interTight.className} antialiased`}> {children}</body>
    </html >
  );
}
