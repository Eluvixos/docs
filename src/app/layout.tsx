import type { Metadata } from 'next';
import './globals.css';
import { DocsSidebar } from '@/components/DocsSidebar';
import { DocsShell } from '@/components/DocsShell';

export const metadata: Metadata = {
  title: 'Eluvix Docs — P500 Technical Index',
  description:
    'The single source of Eluvix and EluvixOS documentation. Broadcast Teletext Read-register index for Personal AI, Switchyard Router, and Linux 6.12 LTS appliance.',
  metadataBase: new URL('https://docs.eluvix.com'),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-MBSB3FNJ" />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date());`,
          }}
        />
      </head>
      <body className="min-h-screen bg-[#000000] text-[#f3f2f2] font-mono antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-[100] focus:bg-[#f7f715] focus:px-4 focus:py-2 focus:text-sm focus:font-black focus:text-[#000000]"
        >
          SKIP TO CONTENT
        </a>
        <DocsShell
          brandLink={
            <a href="/" className="flex items-center gap-2 font-black tracking-wider uppercase">
              <span className="text-[#f3f2f2] text-base">P500</span>
              <span className="text-[#f7f715] text-base">ELUVIX DOCS</span>
            </a>
          }
          sidebar={<DocsSidebar />}
        >
          {children}
        </DocsShell>
      </body>
    </html>
  );
}
