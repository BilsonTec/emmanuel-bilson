// src/types/database.types.ts

export interface Project {
  id: string;
  title: string;
  description: string;
  long_description?: string;
  tech_stack: string[];
  image_url?: string;
  github_url?: string;
  live_url?: string;
  created_at: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  issue_date: string;
  expiration_date?: string;
  credential_id?: string;
  credential_url?: string;
  badge_url?: string;
  created_at: string;
}

export interface Experience {
  id: string;
  role: string;
  company_or_org: string;
  location?: string;
  description: string;
  start_date: string;
  end_date?: string;
  current: boolean;
  created_at: string;
}