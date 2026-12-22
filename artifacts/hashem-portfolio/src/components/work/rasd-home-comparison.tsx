import { useSearchParams } from 'react-router-dom';
import { CompareSlider } from './compare-slider';
import * as Tabs from '@radix-ui/react-tabs';
import before from '@/assets/raseed/home-before.webp';
import after from '@/assets/raseed/home-after.webp';

const states = ['Check-in', 'Presence confirmation', 'Check-out', 'Workday completed'];
const panelClass = 'col-start-1 row-start-1 min-w-0 opacity-0 invisible transition-opacity duration-200 data-[state=active]:visible data-[state=active]:opacity-100 motion-reduce:transition-none';

const decision = [
  ['Problem', 'The home screen showed the same check-in and check-out actions throughout the day.'],
  ['Decision', 'Show the action that matches the employee’s current attendance state.'],
  ['Why', 'Employees can see what to do next and recognise when their workday is complete.'],
];

export function RasdHomeComparison() {
  const [searchParams] = useSearchParams();

  if (searchParams.get('home-comparison') === 'slider') {
    return (
      <div className="decision-card">
        <dl className="grid gap-6 md:grid-cols-3 md:gap-8">
          {decision.map(([label, description]) => (
            <div key={label}>
              <dt className="kicker">{label}</dt>
              <dd className="mt-1 text-[var(--soft)]">{description}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-8">
          <CompareSlider
            before={{ src: before, width: 1440, height: 1024, alt: 'Original Rasd home screen' }}
            after={{ src: after, width: 1440, height: 1024, alt: 'Four attendance states in the redesigned Rasd home screen' }}
            tone="surface"
          />
        </div>
      </div>
    );
  }

  return (
    <Tabs.Root defaultValue="after" dir="ltr" className="min-w-0">
      <Tabs.List aria-label="Rasd home screen comparison" className="mb-4 inline-flex gap-1 rounded-full border border-[var(--line)] bg-[var(--surface)] p-1">
        {['Before', 'After'].map((label) => (
          <Tabs.Trigger
            key={label}
            value={label.toLowerCase()}
            className="min-h-11 rounded-full px-5 text-sm font-semibold data-[state=active]:bg-[var(--accent-c)] data-[state=active]:text-[var(--bg)]"
          >
            {label}
          </Tabs.Trigger>
        ))}
      </Tabs.List>
      <div className="grid overflow-hidden rounded-[var(--radius)] border border-[var(--line)] bg-[#24272b] text-white">
        <Tabs.Content forceMount value="before" className={panelClass}>
          <div className="relative grid p-5 md:block md:p-0">
            <img src={before} alt="Original Rasd home screen with check-in and check-out buttons side by side" width={1440} height={1024} loading="lazy" className="hidden w-full md:block md:translate-x-[6%]" />
            <div className="mx-auto w-36 overflow-hidden md:hidden">
              <img src={before} alt="Original Rasd home screen with check-in and check-out buttons side by side" width={1440} height={1024} loading="lazy" className="-ml-7 -mt-16 mb-[-4rem] w-[610px] max-w-none" />
            </div>
            <div className="mt-5 grid content-center gap-3 md:absolute md:inset-y-0 md:start-[37%] md:end-[8%] md:mt-0">
              <h4 className="display text-xl sm:text-2xl">One screen, limited context</h4>
              <p className="max-w-[46ch] text-sm sm:text-base">The same home screen displayed check-in and check-out actions without adapting to different stages of the working day.</p>
              <ul className="list-disc space-y-1 ps-5 text-sm sm:text-base">
                <li>Static attendance actions</li>
                <li>No dedicated presence confirmation state</li>
                <li>No dedicated workday completion state</li>
              </ul>
            </div>
          </div>
        </Tabs.Content>
        <Tabs.Content forceMount value="after" className={panelClass}>
          <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Four redesigned home screen states">
            <figure className="relative min-w-[800px] md:min-w-0">
              <img src={after} alt="Four redesigned Rasd home screens showing the action changing during a shift" width={1440} height={1024} loading="lazy" className="w-full" />
              <ol className="absolute inset-x-[3%] top-[9%] grid grid-cols-4 text-center text-sm font-semibold sm:text-base">
                {states.map((state) => <li key={state}>{state}</li>)}
              </ol>
            </figure>
          </div>
        </Tabs.Content>
      </div>
    </Tabs.Root>
  );
}
