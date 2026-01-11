
export type UserAnswers = Record<string, string>;

export interface Option {
  id: string;
  label: string;
  value: string;
  icon?: string;
}

export interface Question {
  id: string;
  text: string;
  description?: string;
  options?: Option[]; // Agora opcional para permitir inputs de texto
  type?: 'text' | 'email' | 'number' | 'select'; // Define o tipo de input
  placeholder?: string;
}

export interface CityDetail {
  name: string;
  icon: string;
}

export interface Recommendation {
  country: string;
  visto: string;
  vistoExplanation: string;
  cidades: CityDetail[];
  custoMedio: string;
  custoExplanation: string;
  summary: string;
  flag: string;
}
