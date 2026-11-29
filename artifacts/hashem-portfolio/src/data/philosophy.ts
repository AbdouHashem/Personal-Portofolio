export interface Philosophy {
  statement: string;
  emphasis: string;
  principles: { id: string; title: string; body: string }[];
}

export const philosophy: Philosophy = {
  statement: 'Design is not a job. It is a way of seeing, and a philosophy of life:',
  emphasis: 'the constant balance between function and beauty.',
  principles: [
    { id: 'p-1', title: 'Think beyond the interface', body: 'Understand the problem, the people, and the business behind every product.' },
    { id: 'p-2', title: 'Collaborate to create impact', body: 'Bring stakeholders, teams, and users together around meaningful solutions.' },
    { id: 'p-3', title: 'Explore and experiment', body: 'Embrace new tools and technologies to turn ideas into better products.' },
  ],
};
