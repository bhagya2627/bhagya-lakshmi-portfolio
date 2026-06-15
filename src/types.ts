export interface Skill {
  name: string;
  category: 'programming' | 'development' | 'tools';
  level: number; // 0 to 100
  iconName: string; // Lucide icon name mapping
  description: string;
}

export interface Education {
  institution: string;
  qualification: string;
  duration: string;
  description: string;
  grade?: string;
  achievements?: string[];
}

export interface Project {
  title: string;
  description: string;
  longDescription?: string;
  image: string;
  tags: string[];
  links: {
    github?: string;
    demo?: string;
  };
  features?: string[];
}

export interface Certification {
  name: string;
  category: string;
  issuer: string;
  achievement?: string;
  description?: string;
  iconType: 'database' | 'software' | 'web' | 'ai' | 'idea';
}

