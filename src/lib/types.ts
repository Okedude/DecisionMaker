export interface Decision {
  id: string;
  title: string;
  description: string;
  category: string;
  deadline?: string;
  createdAt: string;
  options: Option[];
  criteria: Criterion[];
  shareCode?: string;
  isFavorite?: boolean;
  status: "active" | "completed";
}

export interface Option {
  id: string;
  name: string;
  description: string;
  price?: string;
  pros: string[];
  cons: string[];
  ratings: Record<string, number>;
}

export interface Criterion {
  id: string;
  name: string;
  weight: number;
}

export interface Vote {
  optionId: string;
  voter: string;
  comment: string;
  rank: number;
}

export const CATEGORIES = [
  { value: 'tech', label: 'Tech', emoji: '💻' },
  { value: 'life', label: 'Life', emoji: '🌱' },
  { value: 'travel', label: 'Travel', emoji: '✈️' },
  { value: 'study', label: 'Study', emoji: '📚' },
  { value: 'food', label: 'Food', emoji: '🍜' },
  { value: 'career', label: 'Career', emoji: '💼' },
  { value: 'finance', label: 'Finance', emoji: '💰' },
  { value: 'other', label: 'Other', emoji: '🔮' },
];
