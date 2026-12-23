export interface HeroConfig { eyebrow: string; name: string; headline: string; introduction: string; education: string; achievement: string; links: Record<string, string> }
export interface Project { name: string; subtitle?: string; category: string; description: string; technologies: string[]; image?: string; github?: string; demo?: string }
export interface Experience { organization: string; position: string; type: string; description: string; details: string[] }
