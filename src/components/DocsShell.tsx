'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, Menu, X } from 'lucide-react';

export function DocsShell({
  brandLink,
  sidebar,
  children,
}: {
  brandLink: React.ReactNode;
  sidebar: React.ReactNode;
  children: React.ReactNode;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);
  const prevFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!mobileOpen) return;
    prevFocusRef.current = document.activeElement as HTMLElement | null;
    drawerRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        return;
      }
      if (e.key !== 'Tab' || !drawerRef.current) return;
      const focusable = drawerRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      prevFocusRef.current?.focus();
    };
  }, [mobileOpen]);

  return (
    <div className="min-h-screen bg-[#000000] text-[#f3f2f2] flex flex-col font-mono">
      <header className="sticky top-0 z-40 h-14 shrink-0 bg-[#0808f4] border-b-2 border-[#000000] px-4 sm:px-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle documentation menu"
            aria-expanded={mobileOpen}
            aria-controls="e2-docs-drawer"
            className="md:hidden p-2 bg-[#000000] text-[#f7f715]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          {brandLink}
        </div>

        <a
          href="https://eluvix.com"
          className="inline-flex items-center gap-1.5 bg-[#000000] text-[#00e5ff] hover:bg-[#f7f715] hover:text-[#000000] px-3 py-1.5 text-xs font-black uppercase"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>eluvix.com</span>
        </a>
      </header>

      <div className="mx-auto flex w-full max-w-7xl flex-1">
        <aside className="hidden w-72 shrink-0 md:block border-r-2 border-[#3a3a3a] bg-[#000000]">
          <div className="sticky top-14 h-[calc(100vh-3.5rem)] overflow-y-auto px-3 py-5">
            {sidebar}
          </div>
        </aside>

        {mobileOpen && (
          <div className="fixed inset-0 z-50 md:hidden flex">
            <div
              className="fixed inset-0 bg-black/80"
              onClick={() => setMobileOpen(false)}
            />
            <div
              ref={drawerRef}
              id="e2-docs-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Documentation menu"
              tabIndex={-1}
              className="relative z-10 w-4/5 max-w-sm h-full bg-[#000000] border-r-2 border-[#f7f715] flex flex-col"
            >
              <div className="flex items-center justify-between px-4 py-3 border-b-2 border-[#3a3a3a]">
                <span className="text-sm font-black text-[#f7f715] uppercase">P500 Index</span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  className="p-1.5 bg-[#090909] text-[#f3f2f2] hover:text-[#f7f715]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div
                className="flex-1 overflow-y-auto p-4"
                onClick={(e) => {
                  if ((e.target as HTMLElement).closest('a')) setMobileOpen(false);
                }}
              >
                {sidebar}
              </div>
            </div>
          </div>
        )}

        <main id="main-content" className="min-w-0 flex-1 px-6 sm:px-10 py-10">
          <div className="mx-auto w-full max-w-[72ch]">{children}</div>
        </main>
      </div>
    </div>
  );
}
