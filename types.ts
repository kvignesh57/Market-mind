
export interface SalesData {
  period: string;
  revenue: number;
  forecast: number;
  leads: number;
  conversions: number;
}

export interface CustomerSegment {
  name: string;
  size: number;
  demographics: string;
  behavior: string;
  value: 'High' | 'Medium' | 'Low';
}

export interface Lead {
  id: string;
  name: string;
  company: string;
  industry: string;
  interactions: number;
  score?: number;
  reasoning?: string;
}

export interface MarketingCampaign {
  id: string;
  channel: 'Email' | 'SMS' | 'Push';
  targetSegment: string;
  subject?: string;
  content: string;
}

export interface SWOTAnalysis {
  strengths: string[];
  weaknesses: string[];
  opportunities: string[];
  threats: string[];
  recommendation: string;
}
