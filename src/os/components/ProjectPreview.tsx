import type { ProjectItem } from '../../data/portfolio';

export function ProjectPreview({ project }: { project: ProjectItem }) {
  if (project.id === 'running-tracker-fyp') {
    return (
      <div className="relative overflow-hidden rounded-xl border border-emerald-400/25 bg-gradient-to-br from-emerald-950/70 via-slate-950 to-slate-900 p-4">
        <div className="flex items-center justify-between font-mono text-[10px] text-emerald-300">
          <span className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            GPS LIVE TRACKING · UITM JASIN
          </span>
          <span className="rounded bg-rose-500/20 px-1.5 py-0.5 text-rose-300 ring-1 ring-rose-400/40">
            TELEGRAM SOS ARMED
          </span>
        </div>
        <div className="mt-3 grid grid-cols-12 items-center gap-3">
          <svg viewBox="0 0 220 82" className="col-span-7 h-20 w-full rounded-lg bg-black/35 p-2">
            <path
              d="M12 64 C 42 58, 52 24, 88 30 S 134 62, 162 24 S 196 18, 208 26"
              fill="none"
              stroke="#34d399"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <circle cx="12" cy="64" r="4" fill="#fbbf24" />
            <circle cx="208" cy="26" r="5" fill="#34d399" />
          </svg>
          <div className="col-span-5 space-y-1.5 font-mono text-[11px]">
            <div className="rounded bg-white/[0.05] px-2.5 py-1.5">
              <div className="text-[9px] text-slate-400">DISTANCE / PACE</div>
              <div className="font-bold text-white">5.42 km · 5:18/km</div>
            </div>
            <div className="rounded bg-emerald-500/15 px-2.5 py-1.5 text-emerald-200">
              <div className="text-[9px] text-emerald-300/80">AI COACH TIER</div>
              <div className="font-bold">MID → HARD READY</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (project.id === 'nettrace-forensics') {
    return (
      <div className="relative overflow-hidden rounded-xl border border-amber-400/25 bg-gradient-to-br from-amber-950/45 via-slate-950 to-slate-900 p-4 font-mono">
        <div className="flex items-center justify-between text-[10px]">
          <span className="text-amber-300">PCAP DEEP PACKET INSPECTION</span>
          <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 text-emerald-300">
            SHA-256 VERIFIED ✓
          </span>
        </div>
        <div className="mt-3 grid grid-cols-12 items-end gap-3">
          <div className="col-span-6 flex h-16 items-end gap-1.5 rounded-lg bg-black/40 p-2">
            {[28, 42, 35, 92, 85, 48, 30, 64, 38, 26].map((h, i) => (
              <div
                key={i}
                style={{ height: `${h}%` }}
                className={`flex-1 rounded-t ${
                  h > 75 ? 'bg-rose-400/85' : h > 50 ? 'bg-amber-400/75' : 'bg-emerald-400/55'
                }`}
              />
            ))}
          </div>
          <div className="col-span-6 space-y-1 text-[10px]">
            <div className="text-rose-300">[ALERT] DDoS Burst · SYN flood</div>
            <div className="text-amber-300">[FLAG] C2 Beacon · 185.x.x.42</div>
            <div className="text-slate-400">Ingress == Egress Hash Match</div>
            <div className="text-emerald-300">Export: report.pdf + dash.html</div>
          </div>
        </div>
      </div>
    );
  }

  if (project.id === 'posecount-repquest') {
    return (
      <div className="relative overflow-hidden rounded-xl border border-cyan-400/25 bg-gradient-to-br from-cyan-950/60 via-slate-950 to-slate-900 p-4 font-mono">
        <div className="flex items-center justify-between text-[10px] text-cyan-300">
          <span>ML KIT · 33 BODY LANDMARKS</span>
          <span className="rounded bg-cyan-500/20 px-1.5 py-0.5 text-cyan-200">
            STATE: PUSH UP
          </span>
        </div>
        <div className="mt-3 flex items-center justify-between gap-4">
          <svg viewBox="0 0 180 72" className="h-18 w-44 rounded-lg bg-black/40 p-2">
            <line x1="24" y1="54" x2="72" y2="38" stroke="#22d3ee" strokeWidth="2.5" />
            <line x1="72" y1="38" x2="124" y2="24" stroke="#22d3ee" strokeWidth="2.5" />
            <line x1="124" y1="24" x2="112" y2="54" stroke="#34d399" strokeWidth="2.5" />
            <line x1="124" y1="24" x2="150" y2="18" stroke="#22d3ee" strokeWidth="2.5" />
            {[
              [24, 54],
              [72, 38],
              [124, 24],
              [112, 54],
              [150, 18],
            ].map(([cx, cy], idx) => (
              <circle key={idx} cx={cx} cy={cy} r="3.5" fill="#fbbf24" />
            ))}
          </svg>
          <div className="text-right">
            <div className="text-[10px] text-slate-400">VALIDATED REPS</div>
            <div className="text-3xl font-bold text-white">24</div>
            <div className="text-[10px] text-emerald-300">Elbow Vector: 164°</div>
          </div>
        </div>
      </div>
    );
  }

  if (project.id === 'safecampus') {
    return (
      <div className="relative overflow-hidden rounded-xl border border-rose-400/25 bg-gradient-to-br from-rose-950/45 via-slate-950 to-slate-900 p-4 font-mono">
        <div className="flex items-center justify-between text-[10px]">
          <span className="text-rose-300">OSMDROID GPS · FIRESTORE SYNC</span>
          <span className="rounded bg-rose-500/20 px-1.5 py-0.5 text-rose-200">
            LIVE CAMPUS BROADCAST
          </span>
        </div>
        <div className="mt-3 grid grid-cols-12 gap-3 text-[10px]">
          <div className="col-span-5 flex flex-col items-center justify-center rounded-lg border border-white/10 bg-black/40 p-2.5 text-center">
            <span className="h-3 w-3 rounded-full bg-rose-400 shadow-[0_0_12px_#fb7185]" />
            <span className="mt-1.5 text-slate-200">UiTM Jasin Pin</span>
            <span className="text-[9px] text-slate-400">2.2214° N, 102.4531° E</span>
          </div>
          <div className="col-span-7 space-y-1.5">
            <div className="rounded border border-rose-400/30 bg-rose-500/10 px-2 py-1 text-rose-200">
              [EMERGENCY] Security Dispatched
            </div>
            <div className="rounded border border-amber-400/25 bg-amber-500/10 px-2 py-1 text-amber-200">
              [ALERT] Facility Hazard Logged
            </div>
            <div className="rounded border border-emerald-400/25 bg-emerald-500/10 px-2 py-1 text-emerald-200">
              [INFO] Admin Web Dashboard Synced
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (project.id === 'ascii-bouquet') {
    return (
      <div className="relative overflow-hidden rounded-xl border border-fuchsia-400/30 bg-gradient-to-br from-fuchsia-950/50 via-slate-950 to-slate-900 p-4 font-mono">
        <div className="flex items-center justify-between text-[10px] text-fuchsia-300">
          <span>3D ASCII PROJECTION · 28 KB WINFORMS</span>
          <span className="rounded bg-fuchsia-500/20 px-1.5 py-0.5 text-fuchsia-200">
            LIVE PWA DEMO
          </span>
        </div>
        <div className="mt-2.5 flex items-center justify-between gap-3">
          <pre className="text-[10px] leading-[1.15] text-fuchsia-300">
{`   .@*@  .*@*.
  @*@*@ *@*@*@
   \\|/    \\|/
    \\  ||  /
     \\ || /`}
          </pre>
          <div className="space-y-1 text-right text-[10px]">
            <div className="text-white font-semibold">4 Palettes · 1080px PNG</div>
            <div className="text-slate-400">Native .NET Widget (~24 MB RAM)</div>
            <div className="text-emerald-300">Interactive inside DanialOS ↓</div>
          </div>
        </div>
      </div>
    );
  }

  if (project.id === 'secure-file-sharing') {
    return (
      <div className="relative overflow-hidden rounded-xl border border-sky-400/25 bg-gradient-to-br from-sky-950/50 via-slate-950 to-slate-900 p-4 font-mono">
        <div className="flex items-center justify-between text-[10px] text-sky-300">
          <span>REACT + TAILWIND UPLOAD ENGINE</span>
          <span className="text-emerald-300">SIGNED LINK READY</span>
        </div>
        <div className="mt-3 rounded-lg border border-dashed border-sky-400/35 bg-black/35 p-3">
          <div className="flex items-center justify-between text-[11px] text-slate-200">
            <span>architecture-spec.pdf</span>
            <span className="text-sky-300">100%</span>
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
            <div className="h-full w-full rounded-full bg-gradient-to-r from-sky-400 to-emerald-400" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-xl border border-indigo-400/25 bg-gradient-to-br from-indigo-950/50 via-slate-950 to-slate-900 p-4 font-mono">
      <div className="flex items-center justify-between text-[10px] text-indigo-300">
        <span>KOTLIN · ANDROID STUDIO</span>
        <span className="text-emerald-300">MATERIAL DRAWER</span>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2 text-center text-[10px]">
        <div className="rounded-lg bg-black/35 p-2">
          <div className="text-slate-400">PRINCIPAL</div>
          <div className="mt-0.5 font-bold text-white">RM 72,000</div>
        </div>
        <div className="rounded-lg bg-black/35 p-2">
          <div className="text-slate-400">INTEREST</div>
          <div className="mt-0.5 font-bold text-amber-300">3.1% p.a.</div>
        </div>
        <div className="rounded-lg bg-indigo-500/20 p-2 ring-1 ring-indigo-400/30">
          <div className="text-indigo-200">MONTHLY</div>
          <div className="mt-0.5 font-bold text-white">RM 1,042</div>
        </div>
      </div>
    </div>
  );
}
