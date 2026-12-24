import type { Metadata } from 'next';
import { canonicalDocsUrl } from '@/lib/canonical';
import { RELEASE_TAG } from '@/lib/release';
import Guide from '@/content/docs/cli-super-configurator.mdx';

export const metadata: Metadata = {
  title: 'Neovim Super Configurator, axonwall-tui, eluvixctl & ZSH Workstation | EluvixOS Documentation',
  description: `Configure every EluvixOS ${RELEASE_TAG} subsystem from SSH or serial console using the 14-domain Neovim Super Configurator (axonwall-config), standalone axonwall-tui + Btrfs Snapper + NastyMap simulator, eluvixctl CLI (including plugins, starter packs, cache-status & netflow), and opt-in ZSH workstation.`,
  alternates: { canonical: canonicalDocsUrl('/cli-super-configurator') },
};

export default function CliSuperConfiguratorGuide() {
  return (
    <div className="mdx-content">
      <Guide />
    </div>
  );
}
