export interface Level {
  id: string;
  title: string;
  summary: string;
  paragraphs: string[];
}

/**
 * Education levels offered by Penda High Schools, as confirmed in the project brief.
 * Edit this file to update the wording. Do not add subjects, programmes or
 * qualifications unless the school has confirmed them.
 */
export const levels: Level[] = [
  {
    id: 'day-care-nursery',
    title: 'Day care and nursery',
    summary: 'A caring early years setting for the youngest children, where play and guided learning begin.',
    paragraphs: [
      'Penda High Schools welcomes the youngest learners into day care and nursery. Children are cared for in a calm, friendly setting that helps them settle, make friends and enjoy learning for the first time.',
      'Early years learning at Penda focuses on the simple foundations: listening, speaking, sharing and curiosity about the world around them.',
    ],
  },
  {
    id: 'primary',
    title: 'Primary education',
    summary: 'Foundational schooling that builds reading, writing and numeracy, and the confidence to ask questions.',
    paragraphs: [
      'Our primary section gives children a strong start in the core skills of reading, writing and mathematics. Teachers guide each pupil step by step and encourage good habits of work and behaviour.',
      'The school fees structure lists primary classes as Nest (Grade 1–3), Grade 4–6 and Grade 7 (Std 8), with separate fees for day scholars and boarders. Primary education at Penda prepares pupils to move forward into secondary education with confidence.',
    ],
  },
  {
    id: 'secondary',
    title: 'Secondary education',
    summary: 'Secondary schooling that takes learners beyond the basics and prepares them for national examinations.',
    paragraphs: [
      'The secondary section at Penda High Schools continues each learner’s academic growth. Students follow a broad secondary education and are supported to prepare for national examinations.',
      'The fees structure lists separate fees for day scholars and boarders in the secondary section. Learners at this stage are encouraged to take more responsibility for their own study and to aim high in all they do.',
    ],
  },
  {
    id: 'forms-1-4',
    title: 'Form 1 to Form 4',
    summary: 'The full four-year secondary cycle, with school-reported results at Form 2 (JCE) and Form 4 (MSCE).',
    paragraphs: [
      'Secondary education at Penda runs from Form 1 to Form 4. Students join in Form 1 and progress through the four-year cycle.',
      'The school reports its Form 2 JCE pass rate and its MSCE pass rate at Form 4. See the Results page for the figures shared by the school.',
    ],
  },
];

/** Confirm details such as subjects, fees and requirements with the school office before publishing them. */
export const academicsNote =
  'Details of subjects, fees, uniform and admission requirements are available from the school office. Please contact the school to confirm current information.';
