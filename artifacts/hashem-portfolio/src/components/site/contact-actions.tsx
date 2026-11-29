import { useTranslation } from 'react-i18next';
import { Mail } from 'lucide-react';
import { SiWhatsapp } from 'react-icons/si';
import { contact } from '@/data/contact';

export function ContactActions() {
  const { t } = useTranslation();

  return (
    <div className="flex flex-wrap items-center gap-3">
      <a href={'mailto:' + contact.email} className="btn-primary" data-testid="link-email-me">
        <Mail size={18} aria-hidden /> {t('contact.emailMe')}
      </a>
      <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer"
        className="chip !min-h-[3.25rem] !px-6" data-testid="link-contact-whatsapp">
        <SiWhatsapp size={18} aria-hidden /> {t('footer.whatsapp')}
      </a>
    </div>
  );
}
