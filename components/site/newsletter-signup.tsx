import { newsletterSignupConfig } from '@/lib/newsletter/config';
import type { AppLocale } from '@/lib/i18n/config';
import { CollectionNewsletterInvitation, NewsletterInvitation, type NewsletterInvitationCopy } from './newsletter-invitation';
import { NewsletterForm } from './newsletter-form';
import type { MagnetId } from '@/lib/newsletter/magnets';
import { deliveryConfigured } from '@/lib/newsletter/delivery-runtime';

export async function NewsletterSignup({
  locale,
  autoPrompt = false,
  invitationCopy,
  magnetId,
  placement = 'landing',
}: {
  locale: AppLocale;
  autoPrompt?: boolean;
  invitationCopy?: NewsletterInvitationCopy;
  magnetId?: MagnetId;
  placement?: import('@/lib/newsletter/single-opt-in').SubscriptionPlacement | 'collection';
}) {
  let bindings: Record<string, unknown>;
  try {
    const workers = await import('cloudflare:workers');
    bindings = workers.env as Record<string, unknown>;
  } catch {
    bindings = typeof process !== 'undefined' ? process.env : {};
  }
  const signup = newsletterSignupConfig(bindings, locale);
  if (placement === 'collection')
    return signup ? <CollectionNewsletterInvitation locale={locale} signup={signup} /> : null;
  // An inert development preview never contacts Brevo or claims delivery.
  const localPreview =
    process.env.NODE_ENV === 'development' && !deliveryConfigured(bindings);
  if (magnetId)
    return signup &&
      (deliveryConfigured(bindings) || localPreview) ? (
      <NewsletterForm
        locale={locale}
        preview={localPreview}
        placement={placement}
        signup={signup}
        magnetId={magnetId}
        recipeSiteKey={bindings.TURNSTILE_SITE_KEY as string}
      />
    ) : (
      <output>{locale === 'es' ? 'La suscripción no está disponible ahora. Inténtalo más tarde.' : locale === 'en' ? 'Subscriptions are temporarily unavailable. Please try again later.' : 'Підписка зараз недоступна. Спробуй, будь ласка, пізніше.'}</output>
    );
  return signup ? (
    <NewsletterInvitation
      locale={locale}
      signup={signup}
      autoPrompt={autoPrompt}
      invitationCopy={invitationCopy}
    />
  ) : null;
}
