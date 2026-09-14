import type { LucideIcon } from 'lucide-react'
import {
  Bot,
  Braces,
  Code2,
  Database,
  FileCode2,
  GitBranch,
  Layout,
  Monitor,
  Server,
  Sparkles,
  SquareCode,
  Terminal,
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
      { name: 'Vue', icon: Monitor },
      { name: 'Angular', icon: SquareCode },
    ],
  },
  {
    id: 'programming',
    title: 'Programming',
    skills: [
      { name: 'Java', icon: Code2 },
      { name: 'C++', icon: Terminal },
      { name: 'PHP', icon: Server },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    skills: [
      { name: 'Git', icon: GitBranch },
      { name: 'GitHub', icon: GitHubIcon },
      { name: 'Cursor AI', icon: Sparkles },
      { name: 'Claude Code', icon: Bot },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    skills: [{ name: 'MySQL', icon: Database }],
  },
]
