export const metadata = {
  title: 'WeddingInvite — demo',
  description: 'Standalone preview of the WeddingInvite component',
};

export default function RootLayout({ children }) {
  return (
    <html lang="nl">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
