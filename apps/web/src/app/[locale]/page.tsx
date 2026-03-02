import Link from 'next/link';
import { useTranslations } from 'next-intl';

export default function HomePage() {
  const t = useTranslations('hero');

  return (
    <main className="flex min-h-screen flex-col">
      {/* Hero Section */}
      <section className="from-brand-50 to-earth-50 relative flex flex-1 flex-col items-center justify-center bg-gradient-to-br via-white px-4 py-24 text-center">
        <h1 className="text-brand-900 mb-6 max-w-4xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
          {t('title')}
        </h1>
        <p className="mb-10 max-w-2xl text-lg text-gray-600 sm:text-xl">{t('subtitle')}</p>
        <div className="flex flex-col gap-4 sm:flex-row">
          <Link
            href="/products"
            className="bg-brand-600 hover:bg-brand-700 inline-flex items-center justify-center rounded-lg px-8 py-3 text-base font-medium text-white shadow-lg transition-colors"
          >
            {t('cta_products')}
          </Link>
          <Link
            href="/contact"
            className="border-brand-600 text-brand-600 hover:bg-brand-50 inline-flex items-center justify-center rounded-lg border bg-white px-8 py-3 text-base font-medium shadow-sm transition-colors"
          >
            {t('cta_contact')}
          </Link>
        </div>
      </section>
    </main>
  );
}
