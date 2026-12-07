export type ProjectCategory = 'All' | 'Mobile & AI' | 'Security & Systems' | 'Web & Creative';

export interface ProjectItem {
  id: string;
  title: string;
  repoName: string;
  tagline: string;
  category: Exclude<ProjectCategory, 'All'>;
  language: string;
  year: string;
  featured?: boolean;
  summary: string;
  highlights: string[];
  stack: string[];
  repoUrl: string;
  liveUrl?: string;
  accent: string;
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface TimelineItem {
  period: string;
  title: string;
  org: string;
  type: 'Education' | 'Milestone' | 'Focus';
  description: string;
  tags: string[];
}

export const PROFILE = {
  fullName: 'Muhammad Danial Danny Bin Mazlan',
  shortName: 'Danial Danny',
  handle: 'dani-danial',
  role: 'Netcentric Computing Student & Full-Stack / Mobile Developer',
  tagline: 'Building AI-integrated mobile apps, digital forensics tools, and interactive web experiences.',
  university: 'UiTM Melaka Kampus Jasin',
  program: 'B.Sc. (Hons.) Netcentric Computing (CDCS251)',
  location: 'Malaysia',
  availability: 'Open to Internships & Software Engineering Roles',
  avatarUrl: 'https://avatars.githubusercontent.com/u/173137692?v=4',
  githubUrl: 'https://github.com/dani-danial',
  liveBouquetUrl: 'https://dani-danial.github.io/ascii-bouquet/demo/',
  osVersion: 'DanialOS v2.6',
  biosVersion: 'DANIAL-BIOS v2.6 (CDCS251)',
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'running-tracker-fyp',
    title: 'Running Tracker (FYP)',
    repoName: 'FYPPROJECT',
    tagline: 'AI-Integrated Fitness Platform with Live GPS & Telegram SOS',
    category: 'Mobile & AI',
    language: 'Laravel / Blade',
    year: '2026',
    featured: true,
    summary:
      'Final Year Project for Netcentric Computing (CDCS251) at UiTM Melaka Kampus Jasin. Combines Strava-style live GPS run tracking with an interactive AI Coach and real-time emergency response via a Telegram SOS Bot.',
    highlights: [
      'Conversational AI onboarding chatbot that dynamically classifies runners into LOW, MID, or HARD fitness tiers',
      'Live GPS distance, duration, and average pace tracking with synced run history',
      'Context-aware AI Coach generating tailored running schedules and dietary plans from height/weight stats',
      'Integrated Telegram SOS Bot for real-time community safety and emergency alerts',
    ],
    stack: ['Laravel', 'Blade', 'PHP', 'AI Coach', 'GPS Tracking', 'Telegram Bot API'],
    repoUrl: 'https://github.com/dani-danial/FYPPROJECT',
    accent: 'emerald',
  },
  {
    id: 'nettrace-forensics',
    title: 'NetTrace Forensic Tool',
    repoName: 'PYTHON-BASED-DIGITAL-FORENSIC-TOOL',
    tagline: 'Automated PCAP Network Forensics & Threat Detection Engine',
    category: 'Security & Systems',
    language: 'Python',
    year: '2026',
    featured: true,
    summary:
      'Automated digital forensic suite for systematic Packet Capture (PCAP/PCAPNG) investigations, pairing Deep Packet Inspection with cryptographic chain-of-custody verification and executive reporting.',
    highlights: [
      'Dual-stage Ingress/Egress SHA-256 & MD5 hashing to mathematically verify evidence integrity',
      'Heuristic detection engine flagging C2 malware beacons, DDoS flood spikes, and suspicious HTTP signatures',
      'Automated interactive HTML dashboards plus static PDF forensic reports with matplotlib charts',
      'Timestamped forensic audit trail logging every stage of investigation',
    ],
    stack: ['Python', 'PyShark', 'Pandas', 'NumPy', 'Matplotlib', 'FPDF'],
    repoUrl: 'https://github.com/dani-danial/PYTHON-BASED-DIGITAL-FORENSIC-TOOL',
    accent: 'amber',
  },
  {
    id: 'posecount-repquest',
    title: 'PoseCount (RepQuest)',
    repoName: 'RepQuest',
    tagline: 'Real-Time Computer Vision Push-Up Tracker in Flutter',
    category: 'Mobile & AI',
    language: 'Dart / Flutter',
    year: '2026',
    featured: true,
    summary:
      'AI-powered real-time push-up counting mobile app built with Flutter and Google ML Kit Pose Detection. Maps a 33-landmark structural skeleton over live camera frames to validate form and count reps accurately.',
    highlights: [
      'Tracks 33 human body landmarks in real time over the native camera image stream',
      'Custom-painted live skeleton overlay (joint dots & structural lines) for instant visual form feedback',
      'Vector elbow-angle state machine (LOWER BODY -> PUSH UP) that eliminates false-positive counts',
      'Scannable HUD overlay with responsive rep counter and motion state indicator',
    ],
    stack: ['Flutter', 'Dart', 'Google ML Kit', 'MediaPipe', 'Computer Vision', 'Camera API'],
    repoUrl: 'https://github.com/dani-danial/RepQuest',
    accent: 'cyan',
  },
  {
    id: 'safecampus',
    title: 'SafeCampus',
    repoName: 'SafeCampus',
    tagline: 'Real-Time University Safety Reporting & Admin Broadcast Suite',
    category: 'Mobile & AI',
    language: 'Java / Android',
    year: '2026',
    summary:
      'Mobile campus safety platform tailored for UiTM Melaka Kampus Jasin, enabling students and staff to report incidents with GPS/map pinning while syncing live safety alerts from a Web Admin Dashboard.',
    highlights: [
      'Firebase Authentication with student/staff email verification and Firestore real-time sync',
      'Categorized incident reporting (Accident, Crime, Fire Hazard, Damaged Facilities, Suspicious Activity)',
      'Auto-GPS coordinates plus interactive OpenStreetMap (OSMDroid) manual pin picker',
      'Live push-synced announcements categorized as Emergency, Alert, or Info',
    ],
    stack: ['Java', 'Android', 'Firebase Auth', 'Cloud Firestore', 'OSMDroid', 'Web Dashboard'],
    repoUrl: 'https://github.com/dani-danial/SafeCampus',
    accent: 'rose',
  },
  {
    id: 'ascii-bouquet',
    title: 'ASCII Bouquet',
    repoName: 'ascii-bouquet',
    tagline: 'Interactive 3D Spinning ASCII Flower Bouquet PWA & 28 KB Windows Widget',
    category: 'Web & Creative',
    language: 'JavaScript / C#',
    year: '2026',
    featured: true,
    summary:
      'A creative interactive 3D ASCII flower bouquet built both as an installable mobile/desktop PWA and a featherweight 28 KB native .NET WinForms desktop widget (~24 MB RAM, zero Electron).',
    highlights: [
      'Real-time 3D math projection rendered as colorful animated ASCII characters with sparkles',
      'Drag to spin/tilt, pinch/scroll to zoom, 4 color palettes, and 1080x1080 PNG card export',
      'Companion 28 KB native C#/.NET Windows Desktop Widget compiled directly with csc.exe',
      'Live hosted on GitHub Pages and installable on iOS Safari & Android Chrome',
    ],
    stack: ['JavaScript', 'HTML5 Canvas', 'PWA', 'C# WinForms', '3D Projection'],
    repoUrl: 'https://github.com/dani-danial/ascii-bouquet',
    liveUrl: 'https://dani-danial.github.io/ascii-bouquet/demo/',
    accent: 'fuchsia',
  },
  {
    id: 'secure-file-sharing',
    title: 'Secure File Sharing',
    repoName: 'secure-file-sharing',
    tagline: 'Modern Drag-and-Drop File Sharing Platform & Dashboard',
    category: 'Web & Creative',
    language: 'JavaScript / React',
    year: '2026',
    summary:
      'Responsive file-sharing web application built with React and Tailwind CSS, featuring drag-and-drop uploads, file previews, progress tracking, and shareable link management.',
    highlights: [
      'Clean drag-and-drop upload workflow with live upload progress indicators',
      'Built-in file preview support and centralized shareable link dashboard',
      'Mobile-responsive UI designed around signed/expiring link workflows',
    ],
    stack: ['React', 'JavaScript', 'Tailwind CSS', 'Responsive UI'],
    repoUrl: 'https://github.com/dani-danial/secure-file-sharing',
    accent: 'sky',
  },
  {
    id: 'vehicle-loan-app',
    title: 'Vehicle Loan Estimator',
    repoName: 'VehicleLoanApp',
    tagline: 'Native Kotlin Android Financial & Installment Calculator',
    category: 'Mobile & AI',
    language: 'Kotlin',
    year: '2025',
    summary:
      'Native Android utility developed in Kotlin that computes loan amount, total interest, total payable amount, and monthly vehicle installments with clean Material Navigation Drawer UX.',
    highlights: [
      'Instant breakdown of principal loan, total interest, total payment, and monthly installments',
      'Robust form validation and clean Navigation Drawer architecture',
      'Built with Android Studio, ConstraintLayout, and ScrollView',
    ],
    stack: ['Kotlin', 'Android Studio', 'ConstraintLayout', 'Navigation Drawer'],
    repoUrl: 'https://github.com/dani-danial/VehicleLoanApp',
    accent: 'indigo',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    label: 'Mobile & Cross-Platform',
    items: ['Flutter (Dart)', 'Kotlin (Android)', 'Java (Android)', 'Google ML Kit / MediaPipe', 'Firebase Auth & Firestore', 'OSMDroid GPS'],
  },
  {
    label: 'Web & Full-Stack',
    items: ['React', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Laravel / Blade', 'Three.js / WebGL', 'PWA'],
  },
  {
    label: 'Security, Forensics & Systems',
    items: ['Python', 'PyShark (DPI / PCAP)', 'SHA-256 / Chain of Custody', 'Network Traffic Analysis', 'C# (.NET WinForms)', 'Git & Cloudflare Pages'],
  },
];

export const TIMELINE: TimelineItem[] = [
  {
    period: '2023 — Present',
    title: 'B.Sc. (Hons.) Netcentric Computing (CDCS251)',
    org: 'Universiti Teknologi MARA (UiTM) Melaka, Kampus Jasin',
    type: 'Education',
    description:
      'Specializing in network-centric software architecture, mobile computing, web engineering, digital forensics, and applied AI systems.',
    tags: ['Netcentric Computing', 'Mobile Dev', 'Cybersecurity', 'Full-Stack'],
  },
  {
    period: '2026',
    title: 'Final Year Project — AI Running Tracker & Telegram SOS',
    org: 'UiTM Melaka Kampus Jasin',
    type: 'Milestone',
    description:
      'Architected and built a full-stack AI-assisted running and safety platform integrating conversational fitness leveling, live GPS activity metrics, personalized AI coaching, and emergency Telegram SOS automation.',
    tags: ['Laravel', 'AI Coach', 'GPS', 'Telegram Bot'],
  },
  {
    period: '2026',
    title: 'NetTrace — Automated Network Forensics & Threat Analysis',
    org: 'Digital Forensics Project',
    type: 'Milestone',
    description:
      'Engineered a Python forensic tool analyzing PCAP captures with dual-stage cryptographic hashing, C2/DDoS heuristic detection, and automated HTML/PDF reporting.',
    tags: ['Python', 'PyShark', 'Forensics', 'Threat Detection'],
  },
  {
    period: '2025 — 2026',
    title: 'Mobile & Creative Engineering Portfolio',
    org: 'Independent & Academic Projects',
    type: 'Focus',
    description:
      'Shipped computer-vision fitness tracking (PoseCount), university emergency reporting (SafeCampus), native Android tooling (VehicleLoanApp), React file sharing, and a 28 KB native Windows widget + PWA (ASCII Bouquet).',
    tags: ['Flutter', 'Kotlin', 'Java', 'React', 'C#'],
  },
];
