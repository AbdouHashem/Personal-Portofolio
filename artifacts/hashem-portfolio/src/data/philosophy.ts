export interface Philosophy {
  statement: string;
  emphasis: string;
  principles: { id: string; title: string; body: string }[];
  closing: string;
}

export const philosophy: Philosophy = {
  statement: 'Design is not a job. It is a way of seeing, and a philosophy of life:',
  emphasis: 'the constant balance between function and beauty.',
  principles: [
    { id: 'p-1', title: 'Simplify the life, not just the screen', body: 'Every product should leave someone with less to think about. [ADD: confirm wording]' },
    { id: 'p-2', title: 'Hold both sides', body: 'What people need and what the business must achieve are weighed together, never one after the other. [ADD: confirm wording]' },
    { id: 'p-3', title: 'Keep learning in the open', body: 'New skills get applied, tested and taught, so the craft keeps moving. [ADD: confirm wording]' },
  ],
  closing: 'I try to design everything in my life.',
};
