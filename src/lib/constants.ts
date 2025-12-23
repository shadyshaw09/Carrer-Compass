import {
  Compass,
  FileText,
  FilePlus2,
  Mail,
  Linkedin,
  Video,
  KanbanSquare,
  LayoutDashboard,
  type LucideIcon,
} from 'lucide-react';

export type NavItem = {
  title: string;
  href: string;
  icon: LucideIcon;
  label: string;
};

export const navItems: NavItem[] = [
  {
    title: 'Dashboard',
    href: '/dashboard',
    icon: LayoutDashboard,
    label: 'Dashboard',
  },
  {
    title: 'Resume Analysis',
    href: '/dashboard/resume-analysis',
    icon: FileText,
    label: 'Resume Analysis',
  },
  {
    title: 'Resume Builder',
    href: '/dashboard/resume-builder',
    icon: FilePlus2,
    label: 'Resume Builder',
  },
  {
    title: 'Cover Letter Generator',
    href: '/dashboard/cover-letter',
    icon: Mail,
    label: 'Cover Letter',
  },
  {
    title: 'LinkedIn Optimizer',
    href: '/dashboard/linkedin-optimizer',
    icon: Linkedin,
    label: 'LinkedIn Optimizer',
  },
  {
    title: 'Mock Interview',
    href: '/dashboard/mock-interview',
    icon: Video,
    label: 'Mock Interview',
  },
  {
    title: 'Application Tracker',
    href: '/dashboard/application-tracker',
    icon: KanbanSquare,
    label: 'Tracker',
  },
];
