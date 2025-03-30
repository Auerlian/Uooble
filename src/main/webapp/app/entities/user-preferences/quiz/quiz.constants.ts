export interface QuizQuestionMetadata {
  id: number;
  title: string;
  description: string;
}

export const QUIZ_QUESTIONS: QuizQuestionMetadata[] = [
  {
    id: 0,
    title: 'Social Club',
    description: 'What category of society are you looking to join?',
  },
  {
    id: 1,
    title: 'Events',
    description: 'What type of events would you enjoy attending?',
  },
  {
    id: 2,
    title: 'Interests',
    description: 'What are your main personal or academic interests?',
  },
  {
    id: 3,
    title: 'Meeting Type',
    description: 'Do you prefer to meet online or in person?',
  },
  {
    id: 4,
    title: 'Availability',
    description: 'Which days of the week are you typically available?',
  },
  {
    id: 5,
    title: 'Factors',
    description: 'What factors are most important when choosing a society?',
  },
];
