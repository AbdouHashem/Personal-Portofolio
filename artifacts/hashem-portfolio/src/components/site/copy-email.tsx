import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Check, Copy, Mail, AlertCircle } from 'lucide-react';
import { contact } from '@/data/contact';

async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch { /* fall through */ }
  try {
    const ta = document.createElement('textarea');
    ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch { return false; }
}

export function EmailActions() {
  const { t } = useTranslation();
  const [state, setState] = useState<'idle' | 'ok' | 'error'>('idle');
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const onCopy = async () => {
    const ok = await copyText(contact.email);
    setState(ok ? 'ok' : 'error');
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState('idle'), 3200);
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <a href={'mailto:' + contact.email} className="btn-primary" data-testid="link-email-me">
        <Mail size={18} aria-hidden /> {t('contact.emailMe')}
      </a>
      <button type="button" onClick={onCopy} className="chip !min-h-[3.25rem] !px-6" data-testid="button-copy-email">
        {state === 'ok' ? <Check size={17} aria-hidden /> : <Copy size={17} aria-hidden />}
        {state === 'ok' ? t('contact.copied') : t('contact.copy')}
      </button>
      <div role="status" aria-live="polite" className="copy-toast-slot">
        {state !== 'idle' && (
          <span className={'copy-toast ' + (state === 'error' ? 'is-error' : '')} data-testid="status-copy-email">
            {state === 'ok' ? <Check size={16} aria-hidden /> : <AlertCircle size={16} aria-hidden />}
            {state === 'ok' ? t('contact.copiedToast') : t('contact.copyError')}
          </span>
        )}
      </div>
    </div>
  );
}
