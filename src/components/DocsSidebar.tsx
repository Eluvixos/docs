/**
 * Docs sidebar, driven by nav.yaml (see src/lib/nav.ts).
 * Broadcast Teletext Read-register styling (square corners, yellow headings, cyan links).
 */
import Link from 'next/link';
import { entryHref, loadNav } from '@/lib/nav';

export function DocsSidebar() {
  const nav = loadNav();
  return (
    <nav aria-label="Documentation" className="space-y-5 text-xs font-mono">
      {nav.sections.map((section) => (
        <div key={section.title} className="space-y-1">
          <div className="px-2 py-1 text-[11px] font-black uppercase tracking-wider text-[#f7f715]">
            {section.title}
          </div>
          <ul className="ml-2 space-y-0.5 border-l-2 border-[#3a3a3a] pl-2">
            {section.entries.map((entry) => (
              <li key={`${entry.slug}#${entry.anchor ?? ''}:${entry.title}`}>
                {entry.status === 'live' ? (
                  <Link
                    href={entryHref(entry)}
                    className="flex items-center justify-between px-2 py-1.5 text-[#f3f2f2] hover:bg-[#090909] hover:text-[#00e5ff]"
                  >
                    <span className="truncate">{entry.title}</span>
                    {entry.badge && (
                      <span className="ml-2 shrink-0 bg-[#0808f4] px-1 py-0.5 text-[10px] font-black text-[#f3f2f2]">
                        {entry.badge}
                      </span>
                    )}
                  </Link>
                ) : (
                  <span
                    className="flex items-center justify-between px-2 py-1.5 text-[#7a7a7a]"
                    title="Guide not migrated yet"
                  >
                    <span className="truncate">{entry.title}</span>
                    {entry.badge && (
                      <span className="ml-2 shrink-0 bg-[#111111] px-1 py-0.5 text-[10px] text-[#7a7a7a]">
                        {entry.badge}
                      </span>
                    )}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      ))}
      <div className="border-t-2 border-[#3a3a3a] px-2 pt-3 text-[11px] text-[#c8c8c8]">
        <p>
          Main site:{' '}
          <a
            href="https://eluvix.com"
            className="text-[#00e5ff] underline underline-offset-2 hover:bg-[#00e5ff] hover:text-[#000000]"
          >
            eluvix.com
          </a>
        </p>
      </div>
    </nav>
  );
}
