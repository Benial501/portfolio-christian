import type { LucideIcon } from 'lucide-react'
import {
  Atom,
  Bot,
  Braces,
  Code2,
  Database,
  FileCode2,
  FileType,
  GitBranch,
  Layout,
  Monitor,
  Route,
  Server,
  ServerCog,
  Sparkles,
  Triangle,
} from 'lucide-react'
import type { ComponentType } from 'react'
import { GitHubIcon } from '@/components/icons'

export interface Skill {
  name: string
  icon: LucideIcon | ComponentType<{ className?: string }>
}

export interface SkillCategory {
  id: string
  title: string
  skills: Skill[]
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    skills: [
      { name: 'HTML', icon: FileCode2 },
      { name: 'CSS', icon: Layout },
      { name: 'JavaScript', icon: Braces },
      { name: 'TypeScript', icon: FileType },
      { name: 'Vue.js', icon: Monitor },
      { name: 'React', icon: Atom },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    skills: [
      { name: 'Node.js', icon: ServerCog },
      { name: 'Express', icon: Route },
      { name: 'PHP', icon: Server },
      { name: 'Java', icon: Code2 },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    skills: [
      { name: 'PostgreSQL', icon: Database },
      { name: 'MySQL', icon: Database },
    ],
  },
  {
    id: 'tools',
    title: 'Strumenti',
    skills: [
      { name: 'Git', icon: GitBranch },
      { name: 'GitHub', icon: GitHubIcon },
      { name: 'Vercel', icon: Triangle },
      { name: 'Claude Code', icon: Bot },
      { name: 'Cursor', icon: Sparkles },
    ],
  },
]
