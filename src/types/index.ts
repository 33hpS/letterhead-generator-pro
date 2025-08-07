export interface CompanyData {
  name: string;
  tagline: string;
  logo: string | null;
  address: string;
  phone: string;
  email: string;
  website: string;
  taxId: string;
  regNumber: string;
}

export interface LetterData {
  recipient: string;
  subject: string;
  greeting: string;
  content: string;
}

export interface DesignSettings {
  template: 'modern' | 'classic' | 'minimal';
  primaryColor: string;
  secondaryColor: string;
  paperColor: string;
  paddingVertical: number;
  paddingHorizontal: number;
}

export type Theme = 'light' | 'dark' | 'brutal';
export type Language = 'en' | 'ru' | 'kg';
