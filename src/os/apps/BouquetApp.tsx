import { ExternalLink, Sparkles } from 'lucide-react';
import { PROFILE } from '../../data/portfolio';

export function BouquetApp() {
  return (
    <div className="flex h-full flex-col bg-[#07090f] text-slate-200">
      <div className="flex items-center justify-between border-b border-white/10 bg-slate-950/90 px-3.5 py-2 text-xs">
        <div className="flex items-center gap-2">
          <Sparkles className="h-3.5 w-3.5 text-fuchsia-400" />
          <span className="font-mono text-slate-300">
            Live Embed · dani-danial.github.io/ascii-bouquet/demo
          </span>
        </div>
        <a
          href={PROFILE.liveBouquetUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 rounded border border-fuchsia-400/35 bg-fuchsia-500/15 px-2 py-0.5 font-mono text-[11px] text-fuchsia-200 transition hover:bg-fuchsia-500/25"
        >
          Open Fullscreen
          <ExternalLink className="h-3 w-3" />
        </a>
      </div>
      <div className="relative flex-1 bg-black">
        <iframe
          src={PROFILE.liveBouquetUrl}
          title="ASCII Bouquet Live App"
          className="h-full w-full border-0"
          loading="lazy"
        />
      </div>
    </div>
  );
}
