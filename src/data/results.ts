export interface ResultItem {
  id: string;
  label: string;
  value: string;
  detail: string;
  /** Academic year for this figure, for example "2025". Leave null until the school confirms it. */
  year: string | null;
}

/**
 * School-reported results. Edit the values here to update the website.
 * Only add figures that the school has reported. Never add years, rankings
 * or student names that the school has not confirmed.
 */
export const results: ResultItem[] = [
  {
    id: 'jce',
    label: 'Form 2 JCE',
    value: '88%',
    detail: 'Pass rate reported by the school',
    year: null,
  },
  {
    id: 'msce',
    label: 'MSCE',
    value: '76%',
    detail: 'Pass rate reported by the school',
    year: null,
  },
];

export const resultsNote =
  'These pass rates are reported by Penda High Schools. They are not independently verified.';

export const resultsYearNote =
  'The school has not yet supplied the academic year for each figure.';
