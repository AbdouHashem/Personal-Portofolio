export interface Philosophy {
  statement: string;
  emphasis: string;
  principles: { id: string; title: string; body: string }[];
}

export const philosophy: Philosophy = {
  statement: 'Design is not a job. It is a way of seeing, and a philosophy of life:',
  emphasis: 'the constant balance between function and beauty.',
  principles: [
    { id: 'p-1', title: 'I think beyond the interface', body: 'I start by understanding the problem, the people, and the business behind every product.' },
    { id: 'p-2', title: 'I collaborate to create impact', body: 'I work with stakeholders, teams, and users to align needs and shape meaningful solutions.' },
    { id: 'p-3', title: 'I build, iterate, and test', body: 'I turn ideas into prototypes, test them with users, and iterate based on what I learn.' },
  ],
};
