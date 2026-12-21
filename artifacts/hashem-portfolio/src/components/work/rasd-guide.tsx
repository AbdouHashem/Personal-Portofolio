import failed from '@/assets/raseed/guide/failed.webp';
import verified from '@/assets/raseed/guide/verified.webp';
import scan from '@/assets/raseed/guide/scan.webp';
import error from '@/assets/raseed/guide/error.webp';
import success from '@/assets/raseed/guide/success.webp';
import loading from '@/assets/raseed/guide/loading.webp';
import checkOut from '@/assets/raseed/guide/checkOut.webp';
import presence from '@/assets/raseed/guide/presence.webp';
import checkIn from '@/assets/raseed/guide/checkIn.webp';
import * as Tabs from '@radix-ui/react-tabs';
import { CalendarDays, CheckCircle2, CircleAlert, Maximize2, Plus } from 'lucide-react';
import './rasd.css';

const palettes = {
  'Primary · Blue': 'E8EFFB B7CCF1 94B4EB 6492E2 457DDC 175CD3 1554C0 104196 0D3374 0A2759',
  'Secondary · Green': 'E6F8F5 B3EAE1 8EE0D2 5AD1BE 3AC9B1 09BB9E 08AA90 068570 056757 044F42',
  Neutral: 'FCFCFD F9FAFB F3F4F6 E5E7EB D2D6DB 9DA4AE 6C737F 4D5761 384250 1F2A37 111927 0D121C',
  Error: 'FFFBFA FEF3F2 FEE4E2 FECDCA FDA29B F97066 F04438 D92D20 B42318 912018 7A271A 55160C',
  Warning: 'FFFCF5 FFFAE8 FEF0C7 FEDF89 FEC84B FDB022 F79009 DC6803 B54708 93370D 7A2E0E 4E1D09',
  Info: 'F5FAFF EFF8FF D1E9FF B2DDFF 84CAFF 53B1FD 2E90FA 1570EF 175CD3 1849A9 194185 102A56',
  Success: 'F6FEF9 ECFDF3 DCFCE7 ABEFC6 75E0A7 47CD89 17B26A 079455 067647 085D3A 074D31 053321',
};

function Colours({ brand }: { brand: boolean }) {
  return (
    <div className="grid gap-5">
      {Object.entries(palettes)
        .filter((_, i) => i < 2 === brand)
        .map(([name, values]) => {
          const colours = values.split(' ');
          return (
            <div key={name}>
              <h4 className="mb-2 font-semibold">{name}</h4>
              <div
                className={
                  brand
                    ? 'grid grid-cols-5 xl:grid-cols-10'
                    : 'grid grid-cols-4 md:grid-cols-6 xl:grid-cols-12'
                }
              >
                {colours.map((hex, i) => (
                  <div key={hex} className="min-w-0 pb-2 text-center font-mono text-[11px] lg:text-xs">
                    <div className={brand ? 'h-16' : 'h-9'} style={{ backgroundColor: '#' + hex }} />
                    <div className="mt-1 font-bold">
                      {
                        (brand
                          ? [50, 100, 200, 300, 400, 500, 600, 700, 800, 900]
                          : [25, 50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950])[i]
                      }
                    </div>
                    #{hex}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
    </div>
  );
}

function Typography() {
  return (
    <>
      <h4 className="mb-4 font-semibold">IBM Plex Sans Arabic</h4>
      {[
        [24, 32],
        [20, 30],
        [18, 28],
        [16, 24],
        [14, 20],
        [12, 18],
        [10, 14],
      ].map(([size, line]) => (
        <div
          key={size}
          className="grid items-center gap-2 border-t border-[var(--line)] py-3 sm:grid-cols-[7rem_1fr]"
        >
          <span className="font-mono text-xs">
            {size} / {line} px
          </span>
          <div
            lang="ar"
            dir="rtl"
            className="grid grid-cols-2 gap-2 md:grid-cols-4"
            style={{ fontSize: size, lineHeight: line + 'px' }}
          >
            {[400, 500, 600, 700].map((weight) => (
              <span key={weight} style={{ fontWeight: weight }}>
                سجل حضوري
              </span>
            ))}
          </div>
        </div>
      ))}
      <p className="mt-3 text-sm">Right to left · Regular, Medium, Semi Bold, Bold</p>
    </>
  );
}

const actions = ['#175CD3', '#00B4C5', '#FFFFFF', '#F04438', '#F79009', '#17B26A', '#9DA4AE', '#D2D6DB'];
function Buttons() {
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      {actions.map((bg, i) => (
        <div
          key={bg}
          className="flex flex-wrap items-center gap-2 rounded-xl border border-[var(--line)] p-3"
          lang="ar"
          dir="rtl"
        >
          {[0, 1, 2, 3].map((n) => (
            <span
              key={n}
              className="inline-flex items-center justify-center gap-1 rounded-lg border text-sm"
              style={{
                background: bg,
                color: i === 2 || i === 7 ? '#384250' : 'white',
                borderColor: i === 2 ? '#9da4ae' : bg,
                height: 48 - 4 * n,
                paddingInline: n === 3 ? 8 : 12,
              }}
            >
              {(n === 1 || n === 3) && <Plus size={18} />}
              {n !== 3 && 'نص الزر'}
              {n === 2 && <Plus size={18} />}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

function Inputs() {
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      {['en', 'ar'].map((lang) => {
        const ar = lang === 'ar';
        return (
          <div key={lang} lang={lang} dir={ar ? 'rtl' : 'ltr'} className="grid gap-5">
            {['#D2D6DB', '#175CD3', '#D92D20', '#D2D6DB'].map((borderColor, i) => (
              <div key={i} className="text-sm">
                {ar ? 'تاريخ الطلب' : 'Request date'}{' '}
                <span className="text-red-700 dark:text-red-400">*</span>
                <div className="my-2 flex items-center gap-2 rounded-lg border p-3" style={{ borderColor }}>
                  <CalendarDays size={18} />
                  {i === 3 ? '05/02/2025' : ar ? 'يوم/شهر/سنة' : 'DD/MM/YYYY'}
                  {i === 3 && (
                    <CheckCircle2 size={18} className="ms-auto text-green-700 dark:text-green-400" />
                  )}
                </div>
                {i === 2 && (
                  <span className="flex items-center gap-1 text-red-700 dark:text-red-400">
                    <CircleAlert size={15} />
                    {ar ? 'اختر تاريخًا' : 'Select a date'}
                  </span>
                )}
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
}

function Badges() {
  return (
    <div className="grid gap-4">
      {[
        ['#F3F4F6', '#384250'],
        ['#D1E9FF', '#175CD3'],
        ['#DCFAE6', '#067647'],
        ['#FEF0C7', '#B54708'],
        ['#FEE4E2', '#B42318'],
      ].map(([background, color]) => (
        <div
          key={color}
          className="flex items-center justify-around gap-1 border-b border-[var(--line)] pb-4"
        >
          {['Status', 'Status', 'حالة', 'حالة'].map((label, i) => (
            <span
              key={i}
              lang={i > 1 ? 'ar' : 'en'}
              className="rounded-full px-2 py-1 sm:px-5"
              style={{ background, color, fontSize: i % 2 ? 14 : 16 }}
            >
              {label}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

function Variants({ items }: { items: [string, string][] }) {
  return (
    <div className="grid gap-6 md:grid-cols-3 md:items-end">
      {items.map(([src, label]) => (
        <figure key={src} className="mx-auto w-full max-w-[340px]">
          <img src={src} alt={label + ' component in Arabic'} className="w-full" />
          <figcaption className="mt-3 text-center text-sm text-[var(--soft)]">{label}</figcaption>
        </figure>
      ))}
    </div>
  );
}

const panels = {
  Attendance: (
    <Variants
      items={[
        [checkIn, 'Check in'],
        [presence, 'Confirm presence'],
        [checkOut, 'Check out'],
      ]}
    />
  ),
  Feedback: (
    <Variants
      items={[
        [loading, 'In progress'],
        [success, 'Success'],
        [error, 'Error'],
      ]}
    />
  ),
  'Face scan': (
    <Variants
      items={[
        [scan, 'Scanning'],
        [verified, 'Face verified'],
        [failed, 'Verification failed'],
      ]}
    />
  ),
  Colours: <Colours brand />,
  'UI colours': <Colours brand={false} />,
  Typography: <Typography />,
  Buttons: <Buttons />,
  Inputs: <Inputs />,
  Badges: <Badges />,
};

export function RasdGuide({ onOpen }: { onOpen: () => void }) {
  return (
    <Tabs.Root defaultValue="Attendance" className="rasd-guide min-w-0">
      <Tabs.List aria-label="Rasd style guide" className="mb-4 grid grid-cols-3 gap-2 md:flex md:flex-wrap">
        {Object.keys(panels).map((name) => (
          <Tabs.Trigger
            key={name}
            value={name}
            className="rounded-full border border-[var(--line)] px-1 py-2 text-sm md:px-4 data-[state=active]:bg-[var(--accent-c)] data-[state=active]:text-[var(--bg)]"
          >
            {name}
          </Tabs.Trigger>
        ))}
      </Tabs.List>
      {Object.entries(panels).map(([name, panel]) => (
        <Tabs.Content
          key={name}
          value={name}
          className="rounded-[var(--radius)] border border-[var(--line)] bg-transparent p-3 text-inherit sm:p-8"
        >
          {panel}
        </Tabs.Content>
      ))}
      <button
        type="button"
        className="mt-4 flex items-center gap-2 text-sm text-[var(--accent-c)]"
        onClick={onOpen}
      >
        <Maximize2 size={16} />
        View full Figma board
      </button>
    </Tabs.Root>
  );
}
