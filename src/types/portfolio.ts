export interface Experience {
  title: string
  organisation: string
  period: string
  location?: string
  context?: string
  responsibilities: string[]
}

export interface Project {
  title: string
  description: string
  problem?: string
  solution?: string
  role?: string[]
  tools: string[]
  features?: string[]
  outcome: string
  image: string
  imageAlt: string
  liveUrl?: string
  repositoryUrl?: string
  featured?: boolean
}

export interface SkillGroup {
  title: string
  skills: string[]
}

export interface Education {
  qualification: string
  institution: string
  period: string
  detail?: string
}

export interface Certification {
  name: string
  provider?: string
  period?: string
  learningAreas: string[]
}

export interface ContactLink {
  label: string
  value: string
  href: string
  kind: 'email' | 'linkedin' | 'github' | 'location' | 'resume'
}
