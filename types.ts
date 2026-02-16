
export type ViewState = 'theory' | 'trainer';

export interface Question {
  id: string;
  type: 'input' | 'comparison' | 'multiple-input' | 'visual';
  prompt: string;
  correctAnswer: any;
  placeholder?: string;
  hint?: string;
  visualData?: {
    whole: number;
    numerator: number;
    denominator: number;
  };
}

export interface FractionProps {
  numerator: number | string;
  denominator: number | string;
  whole?: number | string;
  size?: 'sm' | 'md' | 'lg';
}
