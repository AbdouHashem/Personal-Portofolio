export interface Philosophy {
  statement: string;
  emphasis: string;
  principles: { id: string; title: string; body: string }[];
}

export const philosophy: Philosophy = {
  statement: 'Design is not a job. It is a way of seeing, and a philosophy of life:',
  emphasis: 'the constant balance between aesthetics and functionality.',
  principles: [
    { id: 'p-1', title: 'Look beyond the screen', body: 'My process starts with understanding the people, the problem, and the business before exploring solutions.' },
    { id: 'p-2', title: 'Find direction together', body: 'Working with stakeholders, teams, and users turns different perspectives into a shared direction.' },
    { id: 'p-3', title: 'Build, test, and iterate', body: 'I turn ideas into prototypes, learn from user feedback, and refine the solution with each round.' },
  ],
};
