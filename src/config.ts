export interface NavLinkItem {
  label: string;
  href: string;
}

export interface HeroStat {
  value: string;
  label: string;
}

export type SimulatorScenarioId = 'agent' | 'rls' | 'infra';

export interface SimulatorScenario {
  id: SimulatorScenarioId;
  label: string;
}

export type CapabilityIconId =
  | 'bot'
  | 'workflow'
  | 'cpu'
  | 'database'
  | 'creditCard'
  | 'code'
  | 'plug'
  | 'zap';

export interface CapabilityItem {
  label: string;
  icon: CapabilityIconId;
}

export type DiagnosticVisualId =
  | 'pipeline'
  | 'backend'
  | 'billing'
  | 'rls'
  | 'keys'
  | 'regressions';

export interface DiagnosticCardItem {
  id: DiagnosticVisualId;
  title: string;
  caption: string;
}

export interface PipelineNode {
  index: string;
  title: string;
  caption: string;
}

export interface SiteConfig {
  brand: {
    name: string;
    copyright: string;
    tagline: string;
  };
  contact: {
    email: string;
    defaultSubject: string;
    defaultBody: string;
    githubUrl: string;
    linkedinUrl: string;
  };
  nav: {
    links: readonly NavLinkItem[];
    ctaLabel: string;
    ctaHref: string;
  };
  hero: {
    eyebrow: string;
    lineOne: string;
    lineTwoPrefix: string;
    lineTwoHighlight: string;
    subtitle: string;
    primaryCta: { label: string; href: string };
    stats: readonly HeroStat[];
    simulatorScenarios: readonly SimulatorScenario[];
    simulatorHint: string;
  };
  marquee: readonly CapabilityItem[];
  diagnostics: {
    id: string;
    eyebrow: string;
    heading: string;
    items: readonly DiagnosticCardItem[];
  };
  workflow: {
    id: string;
    eyebrow: string;
    heading: string;
    nodes: readonly PipelineNode[];
  };
  footer: {
    id: string;
    headline: string;
    subline: string;
    emailCtaLabel: string;
    copyEmailLabel: string;
    copiedLabel: string;
  };
}

export const siteConfig: SiteConfig = {
  brand: {
    name: 'KIRTAN SHAH',
    copyright: '© 2026 Kirtan Shah',
    tagline: 'Production systems engineering.',
  },
  contact: {
    email: 'YOUR_EMAIL',
    defaultSubject: 'System Build / Hardening Inquiry',
    defaultBody:
      'Goal (0 -> 1 custom system or blocker removal):\n\nStack (React / FastAPI / Supabase / Stripe / AI):\n\nProject spec, repo summary, or error log:',
    githubUrl: 'YOUR_GITHUB_URL',
    linkedinUrl: 'https://www.linkedin.com/in/kirtan-shah-b77792272',
  },
  nav: {
    links: [
      { label: 'Capabilities', href: '#capabilities' },
      { label: 'Process', href: '#process' },
    ],
    ctaLabel: 'Scope a System',
    ctaHref: '#contact',
  },
  hero: {
    eyebrow: 'AI & FULL-STACK SYSTEMS ENGINEERING',
    lineOne: 'Custom AI systems.',
    lineTwoPrefix: '',
    lineTwoHighlight: 'Built from zero. Blockers removed.',
    subtitle:
      'End-to-end agent pipelines, backend architecture, and production hardening in React, FastAPI, Supabase & Stripe.',
    primaryCta: {
      label: 'Scope a System',
      href: '#contact',
    },
    stats: [
      { value: '0 → 1', label: 'Custom system builds' },
      { value: '48h', label: 'Rapid unblock sprints' },
      { value: '100%', label: 'Private repo ownership' },
      { value: '24h', label: 'Architecture & audit triage' },
    ],
    simulatorScenarios: [
      { id: 'agent', label: 'Agent Pipeline' },
      { id: 'rls', label: 'Auth & RLS' },
      { id: 'infra', label: 'Billing & Keys' },
    ],
    simulatorHint: 'Toggle switch to inspect production architecture',
  },
  marquee: [
    { label: 'CUSTOM AI PIPELINES', icon: 'bot' },
    { label: 'MULTI-AGENT ORCHESTRATION', icon: 'workflow' },
    { label: 'FASTAPI & PYTHON', icon: 'cpu' },
    { label: 'SUPABASE & POSTGRES', icon: 'database' },
    { label: 'STRIPE BILLING CORES', icon: 'creditCard' },
    { label: 'REACT & TYPESCRIPT', icon: 'code' },
    { label: 'MCP & TOOL INTEGRATIONS', icon: 'plug' },
    { label: 'VERCEL & DOCKER DEPLOYS', icon: 'zap' },
  ],
  diagnostics: {
    id: 'capabilities',
    eyebrow: '01 / CAPABILITIES',
    heading: 'Built from scratch. Hardened for scale.',
    items: [
      {
        id: 'pipeline',
        title: 'Custom AI Pipelines',
        caption: 'Multi-step agents, RAG & tool orchestration',
      },
      {
        id: 'backend',
        title: 'Full-Stack Backends',
        caption: 'End-to-end systems engineered from zero',
      },
      {
        id: 'billing',
        title: 'Billing & Auth Cores',
        caption: 'Stripe webhooks, permissions & user state',
      },
      {
        id: 'rls',
        title: 'Open Supabase RLS',
        caption: 'Public tables locked to verified users',
      },
      {
        id: 'keys',
        title: 'Exposed API Keys',
        caption: 'Client secrets moved behind server routes',
      },
      {
        id: 'regressions',
        title: 'Prompt-Loop Regressions',
        caption: 'Fragile AI prototypes hardened for production',
      },
    ],
  },
  workflow: {
    id: 'process',
    eyebrow: '02 / WORKFLOW',
    heading: 'How we ship.',
    nodes: [
      {
        index: '01',
        title: 'Scope & Architecture',
        caption: 'Map system spec or root cause',
      },
      {
        index: '02',
        title: 'Isolated Build',
        caption: 'Clean repo or preview branch',
      },
      {
        index: '03',
        title: 'Live Verification',
        caption: 'Test flows on staging URL',
      },
      {
        index: '04',
        title: 'Clean Handover',
        caption: 'Full ownership & system docs',
      },
    ],
  },
  footer: {
    id: 'contact',
    headline: 'Building from zero, or need blockers removed?',
    subline:
      'Send your project spec, repo summary, or error log — reply within hours.',
    emailCtaLabel: 'Send Spec or Log',
    copyEmailLabel: 'Copy Email',
    copiedLabel: 'Copied',
  },
};

export function buildMailtoHref(subject: string, body?: string): string {
  const params = new URLSearchParams();
  params.set('subject', subject);
  if (body) {
    params.set('body', body);
  }
  return `mailto:${siteConfig.contact.email}?${params.toString().replace(/\+/g, '%20')}`;
}
