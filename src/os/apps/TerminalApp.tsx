import { useEffect, useRef, useState } from 'react';
import { PROFILE, PROJECTS, SKILL_GROUPS, WORK_EXPERIENCE } from '../../data/portfolio';
import { formatMalaysiaFull } from '../../lib/time';

interface TerminalLine {
  id: number;
  kind: 'cmd' | 'out' | 'accent' | 'error';
  text: string;
}

interface TerminalAppProps {
  onOpenApp: (appId: string) => void;
  onKeySound?: () => void;
}

const KNOWN_COMMANDS = [
  'help',
  'whoami',
  'neofetch',
  'ls',
  'cat about.txt',
  'projects',
  'experience',
  'skills',
  'contact',
  'resume',
  'linkedin',
  'github',
  'open welcome',
  'open projects',
  'open about',
  'open experience',
  'open contact',
  'open bouquet',
  'uname -a',
  'date',
  'clear',
];

const INITIAL_LINES: TerminalLine[] = [
  { id: 1, kind: 'accent', text: 'DanialOS Shell v2.6.0 — Netcentric Workstation (CDCS251)' },
  { id: 2, kind: 'out', text: 'Type "help" to list commands, or try "neofetch", "projects", "open bouquet".' },
];

export function TerminalApp({ onOpenApp, onKeySound }: TerminalAppProps) {
  const [lines, setLines] = useState<TerminalLine[]>(INITIAL_LINES);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState(-1);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const nextIdRef = useRef(10);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [lines]);

  const appendLines = (newLines: Omit<TerminalLine, 'id'>[]) => {
    setLines((prev) => [
      ...prev,
      ...newLines.map((l) => ({ ...l, id: nextIdRef.current++ })),
    ]);
  };

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    setHistory((prev) => [trimmed, ...prev.slice(0, 39)]);
    setHistIdx(-1);

    const lower = trimmed.toLowerCase();
    const parts = lower.split(/\s+/);
    const cmd = parts[0];
    const arg = parts.slice(1).join(' ');

    if (cmd === 'clear' || cmd === 'cls') {
      setLines([]);
      return;
    }

    const out: Omit<TerminalLine, 'id'>[] = [
      { kind: 'cmd', text: `danial@workstation:~$ ${trimmed}` },
    ];

    if (cmd === 'help') {
      out.push(
        { kind: 'accent', text: 'Available commands:' },
        { kind: 'out', text: '  whoami           Show developer profile summary' },
        { kind: 'out', text: '  neofetch         Display DanialOS workstation system info' },
        { kind: 'out', text: '  projects         List all 7 public GitHub repositories' },
        { kind: 'out', text: '  experience       Show Software Support Intern work history' },
        { kind: 'out', text: '  skills           Print technical stack grouped by domain' },
        { kind: 'out', text: '  ls               List virtual home directory files' },
        { kind: 'out', text: '  cat about.txt    Read developer bio' },
        { kind: 'out', text: '  open <app>       Launch window (welcome|projects|about|experience|contact|bouquet)' },
        { kind: 'out', text: '  resume           Download updated PDF resume (CGPA 3.40)' },
        { kind: 'out', text: '  linkedin         Open LinkedIn profile in new tab' },
        { kind: 'out', text: '  github           Open https://github.com/dani-danial in new tab' },
        { kind: 'out', text: '  contact          Print email, LinkedIn & GitHub details' },
        { kind: 'out', text: '  uname -a / date  System kernel & current time' },
        { kind: 'out', text: '  clear            Clear terminal screen' }
      );
    } else if (cmd === 'whoami') {
      out.push(
        { kind: 'accent', text: `${PROFILE.fullName} (@${PROFILE.handle})` },
        { kind: 'out', text: `${PROFILE.program} — ${PROFILE.university}` },
        { kind: 'out', text: `CGPA: ${PROFILE.cgpa} · ${PROFILE.honors} · ROTU / PALAPES` },
        { kind: 'out', text: `Status: ${PROFILE.availability}` }
      );
    } else if (cmd === 'neofetch') {
      out.push(
        { kind: 'accent', text: '   ____              _       _  ___  ____  ' },
        { kind: 'accent', text: '  |  _ \\  __ _ _ __ (_) __ _| |/ _ \\/ ___| ' },
        { kind: 'accent', text: '  | | | |/ _` | \'_ \\| |/ _` | | | | \\___ \\ ' },
        { kind: 'accent', text: '  | |_| | (_| | | | | | (_| | | |_| |___) |' },
        { kind: 'accent', text: '  |____/ \\__,_|_| |_|_|\\__,_|_|\\___/|____/ ' },
        { kind: 'out', text: '' },
        { kind: 'out', text: `  User:      ${PROFILE.shortName} (${PROFILE.email})` },
        { kind: 'out', text: `  OS:        ${PROFILE.osVersion} (WebGL + Homography 3D)` },
        { kind: 'out', text: `  Campus:    ${PROFILE.university}` },
        { kind: 'out', text: `  CGPA:      ${PROFILE.cgpa} (${PROFILE.honors})` },
        { kind: 'out', text: `  Repos:     ${PROJECTS.length} public repositories` },
        { kind: 'out', text: '  Stack:     Laravel, Node.js, React, Flutter, Kotlin, Python, GCP' }
      );
    } else if (cmd === 'ls') {
      out.push({
        kind: 'out',
        text: 'about.txt   projects/   experience.md   contact.vcf   ascii-bouquet.app',
      });
    } else if (cmd === 'cat') {
      if (arg === 'about.txt' || arg === 'about') {
        out.push(
          { kind: 'out', text: PROFILE.tagline },
          { kind: 'out', text: `Studying ${PROFILE.program} at ${PROFILE.university}.` }
        );
      } else {
        out.push({ kind: 'error', text: `cat: ${arg || '<file>'}: No such file. Try "cat about.txt".` });
      }
    } else if (cmd === 'projects') {
      out.push({ kind: 'accent', text: `GitHub Repositories (${PROJECTS.length}):` });
      PROJECTS.forEach((p, i) => {
        out.push({
          kind: 'out',
          text: `  ${i + 1}. ${p.title.padEnd(24)} [${p.language}] — ${p.tagline}`,
        });
      });
      out.push({ kind: 'out', text: 'Tip: run "open projects" to inspect details visually.' });
    } else if (cmd === 'experience') {
      WORK_EXPERIENCE.forEach((w) => {
        out.push(
          { kind: 'accent', text: `${w.role} — ${w.company} (${w.period})` },
          { kind: 'out', text: `  Location: ${w.location}` },
          ...w.initiatives.map((init) => ({
            kind: 'out' as const,
            text: `  • ${init.name}: ${init.summary}`,
          })),
          { kind: 'out', text: 'Tip: run "open experience" for the full breakdown.' }
        );
      });
    } else if (cmd === 'skills') {
      SKILL_GROUPS.forEach((g) => {
        out.push({ kind: 'accent', text: `[${g.label}]` });
        out.push({ kind: 'out', text: `  ${g.items.join(' · ')}` });
      });
    } else if (cmd === 'contact') {
      out.push(
        { kind: 'accent', text: 'Contact & Links:' },
        { kind: 'out', text: `  Email:    ${PROFILE.email}` },
        { kind: 'out', text: `  LinkedIn: ${PROFILE.linkedinUrl}` },
        { kind: 'out', text: `  GitHub:   ${PROFILE.githubUrl}` },
        { kind: 'out', text: `  Status:   ${PROFILE.availability}` },
        { kind: 'out', text: '  Tip: run "open contact" or "resume" to download PDF.' }
      );
    } else if (cmd === 'resume') {
      const a = document.createElement('a');
      a.href = PROFILE.resumeUrl;
      a.download = 'Muhammad-Danial-Danny-Resume.pdf';
      a.click();
      out.push({ kind: 'accent', text: 'Downloading Muhammad-Danial-Danny-Resume.pdf (CGPA 3.40)...' });
    } else if (cmd === 'linkedin') {
      window.open(PROFILE.linkedinUrl, '_blank', 'noopener,noreferrer');
      out.push({ kind: 'accent', text: `Opening ${PROFILE.linkedinUrl} ...` });
    } else if (cmd === 'github') {
      window.open(PROFILE.githubUrl, '_blank', 'noopener,noreferrer');
      out.push({ kind: 'accent', text: `Opening ${PROFILE.githubUrl} ...` });
    } else if (cmd === 'open') {
      const valid = ['welcome', 'projects', 'about', 'experience', 'contact', 'bouquet', 'terminal'];
      if (valid.includes(arg)) {
        onOpenApp(arg);
        out.push({ kind: 'accent', text: `Launched "${arg}" window.` });
      } else {
        out.push({
          kind: 'error',
          text: `Unknown app "${arg}". Valid apps: ${valid.join(', ')}`,
        });
      }
    } else if (cmd === 'uname') {
      out.push({
        kind: 'out',
        text: 'DanialOS 2.6.0-cdcs251 ThreeJS-CSS3D x86_64 Netcentric/CloudflarePages',
      });
    } else if (cmd === 'date') {
      out.push({ kind: 'out', text: formatMalaysiaFull(new Date()) });
    } else {
      out.push({
        kind: 'error',
        text: `zsh: command not found: ${cmd}. Type "help" for available commands.`,
      });
    }

    appendLines(out);
  };

  return (
    <div
      className="flex h-full flex-col bg-[#06090e] font-mono text-xs text-slate-200"
      onClick={() => inputRef.current?.focus()}
    >
      <div className="os-scroll flex-1 overflow-y-auto p-4 space-y-1.5">
        {lines.map((line) => (
          <pre
            key={line.id}
            className={`whitespace-pre-wrap break-words leading-relaxed ${
              line.kind === 'cmd'
                ? 'text-amber-300'
                : line.kind === 'accent'
                  ? 'text-emerald-300'
                  : line.kind === 'error'
                    ? 'text-rose-400'
                    : 'text-slate-300'
            }`}
          >
            {line.text}
          </pre>
        ))}
        <div ref={endRef} />
      </div>

      {/* Prompt bar */}
      <form
        className="flex items-center gap-2 border-t border-white/10 bg-slate-950/90 px-4 py-2.5"
        onSubmit={(e) => {
          e.preventDefault();
          runCommand(input);
          setInput('');
        }}
      >
        <span className="shrink-0 text-emerald-400">danial@workstation:~$</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => {
            onKeySound?.();
            setInput(e.target.value);
          }}
          onKeyDown={(e) => {
            if (e.key === 'ArrowUp') {
              e.preventDefault();
              if (history.length === 0) return;
              const next = Math.min(histIdx + 1, history.length - 1);
              setHistIdx(next);
              setInput(history[next]);
            } else if (e.key === 'ArrowDown') {
              e.preventDefault();
              if (histIdx <= 0) {
                setHistIdx(-1);
                setInput('');
              } else {
                const next = histIdx - 1;
                setHistIdx(next);
                setInput(history[next]);
              }
            } else if (e.key === 'Tab') {
              e.preventDefault();
              const match = KNOWN_COMMANDS.find((c) => c.startsWith(input.toLowerCase()));
              if (match) setInput(match);
            }
          }}
          placeholder="Type a command (try: neofetch)"
          autoComplete="off"
          spellCheck={false}
          className="w-full bg-transparent text-slate-100 placeholder:text-slate-600 focus:outline-none"
        />
      </form>
    </div>
  );
}
