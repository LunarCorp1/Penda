export interface FeeRow {
  label: string;
  amount: string;
  /** Main school fee rows (day scholar and boarder) get extra emphasis on the page. */
  highlight?: boolean;
}

export interface FeeGroup {
  id: string;
  title: string;
  rows: FeeRow[];
}

/**
 * Fee structure as supplied by Penda High Schools ("New Fees Structure").
 * Edit the amounts here to update the website. Amounts are in Malawi Kwacha (K).
 * Keep the wording as the school supplies it.
 */
export const feeGroups: FeeGroup[] = [
  {
    id: 'day-care-nursery-reception',
    title: 'Day care, nursery and reception',
    rows: [
      { label: 'Registration', amount: 'K5,000' },
      { label: 'Fees', amount: 'K75,000 per term', highlight: true },
      { label: 'Uniform', amount: 'K90,000' },
      { label: 'Logo', amount: 'K5,000' },
    ],
  },
  {
    id: 'nest-grade-1-3',
    title: 'Nest, Grade 1–3',
    rows: [
      { label: 'Registration', amount: 'K5,000' },
      { label: 'Fees for day scholar', amount: 'K85,000', highlight: true },
      { label: 'Fees for boarder', amount: 'K485,000', highlight: true },
      { label: 'Uniform', amount: 'K110,000' },
      { label: 'Logo', amount: 'K5,000' },
    ],
  },
  {
    id: 'grade-4-6',
    title: 'Grade 4–6',
    rows: [
      { label: 'Registration', amount: 'K5,000' },
      { label: 'Fees for day scholar', amount: 'K95,000', highlight: true },
      { label: 'Fees for boarder', amount: 'K495,000', highlight: true },
      { label: 'Uniform', amount: 'K110,000' },
      { label: 'Logo', amount: 'K5,000' },
    ],
  },
  {
    id: 'grade-7',
    title: 'Grade 7 (Std 8)',
    rows: [
      { label: 'Registration', amount: 'K5,000' },
      { label: 'Fees for day scholar', amount: 'K115,000', highlight: true },
      { label: 'Fees for boarder', amount: 'K515,000', highlight: true },
      { label: 'Uniform', amount: 'K110,000' },
      { label: 'Logo', amount: 'K5,000' },
    ],
  },
  {
    id: 'secondary',
    title: 'Secondary',
    rows: [
      { label: 'Registration', amount: 'K10,000' },
      { label: 'Fees for day scholar', amount: 'K120,000', highlight: true },
      { label: 'Fees for boarder', amount: 'K520,000', highlight: true },
      { label: 'Uniform', amount: 'K125,000' },
      { label: 'Logo', amount: 'K5,000' },
    ],
  },
];

export const feesNote =
  'These amounts come from the fees structure shared by the school. Amounts are in Malawi Kwacha (K). Contact the school office to confirm the current amounts and what each fee covers.';
