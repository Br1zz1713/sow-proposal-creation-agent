import type { Metadata } from 'next';
import '@/styles/globals.css';

export const metadata: Metadata = {
  title: 'Topcoder SOW Agent | AI-Powered Proposal Creation',
  description: 'Generate professional Statement of Work and proposals using AI-driven reasoning and Topcoder challenge structures.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div id="root-layout">
          {children}
        </div>
      </body>
    </html>
  );
}
