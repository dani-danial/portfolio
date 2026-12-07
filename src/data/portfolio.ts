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
  level: string;
  items: string[];
}

export interface TimelineItem {
  period: string;
  title: string;
  org: string;
  type: 'Education' | 'Achievement' | 'Leadership' | 'Certification';
  metric?: string;
  description: string;
  tags: string[];
}

export interface WorkInitiative {
  name: string;
  summary: string;
  bullets: string[];
  stack: string[];
}

export interface WorkExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  badge: string;
  overview: string;
  metrics: { value: string; label: string }[];
  initiatives: WorkInitiative[];
}

export const PROFILE = {
  fullName: 'Muhammad Danial Danny Bin Mazlan',
  shortName: 'Danial Danny',
  handle: 'dani-danial',
  role: 'Software Support Intern · Full-Stack & Mobile Developer',
  tagline:
    'Building secure full-stack systems, AI-powered mobile apps, digital forensics tools, and interactive 3D web experiences.',
  university: 'UiTM Melaka Kampus Jasin',
  program: 'B.Sc. (Hons.) Netcentric Computing (CDCS251)',
  cgpa: '3.40',
  honors: "Dean's List Award (Sem 5 & 6)",
  location: 'Kuala Terengganu, Malaysia',
  availability: 'Open to Software Engineering & Backend Internships / Roles',
  email: 'danialdanny1413@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/muhammad-danial-danny-mazlan/',
  linkedinHandle: 'in/muhammad-danial-danny-mazlan',
  avatarUrl: 'https://avatars.githubusercontent.com/u/173137692?v=4',
  githubUrl: 'https://github.com/dani-danial',
  resumeUrl: '/resume.pdf',
  liveBouquetUrl: 'https://dani-danial.github.io/ascii-bouquet/demo/',
  osVersion: 'DanialOS v2.6',
  biosVersion: 'DANIAL-BIOS v2.6 (CDCS251)',
  languages: [
    { name: 'Bahasa Melayu', level: 'Native' },
    { name: 'English', level: 'Fluent' },
    { name: 'Arabic', level: 'Introductory' },
  ],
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
      'Context-aware AI Coach generating tailored running schedules and dietary plans from physical stats',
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
      'Dual-stage Ingress/Egress SHA-256 & MD5 hashing to mathematically prove non-destructive analysis',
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
      'Mobile campus safety ecosystem tailored for UiTM Melaka Kampus Jasin, connecting students and staff with campus security through GPS/map incident reporting and a live Web Admin Dashboard.',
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
      'Customizable shareable demo hosted live on GitHub Pages and installable as a PWA',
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
    label: 'Backend & Full-Stack',
    level: 'Production',
    items: ['Laravel / Blade', 'Node.js', 'React', 'TypeScript', 'Tailwind CSS', 'Supabase / PostgreSQL', 'Vercel', 'Three.js'],
  },
  {
    label: 'Mobile & Computer Vision',
    level: 'Intermediate',
    items: ['Flutter (Dart)', 'Kotlin (Android)', 'Java (Android)', 'Google ML Kit / MediaPipe', 'Firebase Auth & Firestore', 'OSMDroid GPS'],
  },
  {
    label: 'Security, Forensics & Networking',
    level: 'Intermediate',
    items: ['Python Forensics', 'PyShark (PCAP / DPI)', 'Cisco CCNA', 'SHA-256 Chain of Custody', 'Network Traffic Analysis'],
  },
  {
    label: 'Cloud AI & Data Pipelines',
    level: 'Intermediate',
    items: ['Google Cloud (GCP)', 'Vertex AI & Gemini', 'Gmail API Automation', 'Apache Airflow', 'BigQuery', 'Cloudflare Workers'],
  },
];

export const WORK_EXPERIENCE: WorkExperienceItem[] = [
  {
    role: 'Software Support Intern',
    company: 'Utopia Accelerator Sdn Bhd',
    location: 'Sunway Putra Tower, Kuala Lumpur',
    period: 'Sep 2026 — Present',
    badge: 'Current Role',
    overview:
      'Supporting and shipping full-stack features, database optimizations, cloud deployments, and operational bug fixes across live enterprise platforms spanning sales, warehouse inventory, driver logistics, and automated tender pipelines.',
    metrics: [
      { value: '57%', label: 'Page Payload Cut (1,193 → 510 KB)' },
      { value: '3', label: 'Production Systems Shipped' },
      { value: '590+', label: 'Locked Stock Units Reconciled' },
    ],
    initiatives: [
      {
        name: 'Kak Kenduri Enterprise Ops & Inventory Platform',
        summary: 'Production sales, warehouse stocktaking, accounting & driver delivery web/mobile suite',
        bullets: [
          'Reduced Coconut sales page data transfer by ~57% (1,193 KB to 510 KB) via server-side report totals, query pagination, and incremental Google Sheets row syncing to cut Supabase egress costs.',
          'Migrated legacy Coconut sales data into the primary Supabase database, reconciled ReplyBox & AutoCount sales/accounting totals, and fixed out-of-sequence trip stock locks (releasing 590 chairs).',
          'Built inventory item profiles, fuzzy phone-number order search with data backfill, tiered automated pricing, Delivery Order/invoice checklists, FOC lines, and two-step driver cash bank-in verification.',
          'Shipped Ops driver app and portal improvements across Kak Kenduri and Scaffolding units including claim trips, job completion reversal, event PIC actions, and live stock sync.',
        ],
        stack: ['Supabase', 'PostgreSQL', 'React / TypeScript', 'Google Sheets Sync', 'AutoCount', 'Ops Driver App'],
      },
      {
        name: 'Tender Automation Platform',
        summary: 'Automated Gmail tender ingestion, RBAC, finance tracking & cloud hosting',
        bullets: [
          'Configured Supabase + Google Cloud Project (GCP) infrastructure and built automated Gmail API email monitoring and scraping pipelines for incoming tender notifications.',
          'Implemented Role-Based Access Control (RBAC), integrated a Finance tracking module for project fee estimates and billing metadata, and resolved MIME/encoding PDF streaming defects.',
          'Provisioned a Virtual Machine (VM) for background automation workers and finalized production web deployment on Vercel with custom domain routing and Supabase Auth.',
        ],
        stack: ['GCP', 'Gmail API', 'Supabase', 'Vercel', 'RBAC', 'Linux VM'],
      },
      {
        name: 'OE Command Centre — 3D Island Visualisation',
        summary: 'Real-time 3D operational command centre built in Roblox client/server scripting',
        bullets: [
          'Refined 3D structural modelling for Twin Towers, Menara KL, and six operational buildings including interior/exterior details and clean geometry surfaces.',
          'Tuned crew-following camera framing and implemented autonomous NPC building interactions and mood-based expressions across client and server scripts.',
        ],
        stack: ['Roblox Studio', 'Lua Client/Server', '3D Modelling', 'Camera Rigging'],
      },
    ],
  },
];

export const TIMELINE: TimelineItem[] = [
  {
    period: 'Sep 2023 — Present',
    title: 'B.Sc. (Hons.) Netcentric Computing (CDCS251)',
    org: 'Universiti Teknologi MARA (UiTM) Melaka, Kampus Jasin',
    type: 'Education',
    metric: 'CGPA 3.40 · Dean’s List (Sem 5 & 6)',
    description:
      'Completed Semester 6 with a 3.40 final CGPA and back-to-back Dean’s List honors in Semesters 5 and 6. Focused on distributed systems, full-stack web engineering, mobile apps, and digital forensics.',
    tags: ['CGPA 3.40', "Dean's List", 'Netcentric Computing', 'Distributed Systems'],
  },
  {
    period: '2023 — 2026',
    title: 'Regiment Officer Training Unit (ROTU / PALAPES)',
    org: 'UiTM Reserve Officer Training Corps',
    type: 'Leadership',
    metric: '3-Year Program Completed',
    description:
      'Completed a rigorous 3-year military leadership program developing strategic planning, tactical operations, team coordination, and discipline under high-pressure environments.',
    tags: ['Leadership', 'Strategic Planning', 'Team Coordination', 'Discipline'],
  },
  {
    period: '2025 — 2026',
    title: 'GCP Boleh Season 7 — Google Cloud Training Program',
    org: 'Google Cloud Skills Boost',
    type: 'Certification',
    metric: 'Vertex AI & Gemini Badges',
    description:
      'Completed hands-on cloud engineering labs earning Google Cloud Skills Boost badges in Vertex AI, Gemini generative AI workflows, and Multimodal Data Analysis.',
    tags: ['Vertex AI', 'Gemini', 'Google Cloud', 'Multimodal Data'],
  },
  {
    period: '2025',
    title: 'Career Talk Program — Event Handler',
    org: 'UiTM Melaka Kampus Jasin',
    type: 'Achievement',
    description:
      'Coordinated event logistics, schedule execution, and industry guest relations for a large-scale university career talk and professional networking program.',
    tags: ['Event Operations', 'Guest Relations', 'Networking'],
  },
  {
    period: 'Jul 2021 — May 2023',
    title: 'Matriculation in Physical Sciences',
    org: 'Kolej Matrikulasi Selangor (KMS), Banting',
    type: 'Education',
    metric: 'CGPA 3.33',
    description:
      'Built strong analytical foundations across Computer Science, Mathematics, Physics, and Chemistry.',
    tags: ['CGPA 3.33', 'Computer Science', 'Mathematics'],
  },
];
