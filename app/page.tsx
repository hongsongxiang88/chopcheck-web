'use client';

import { useRef, useState, useEffect, Suspense, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import SearchBar from '@/components/SearchBar';
import CompanyList from '@/components/CompanyList';
import UnlockModal from '@/components/UnlockModal';
import Toast from '@/components/Toast';
import PricingSection from '@/components/PricingSection';
import type { SearchResponse } from '@/lib/types';
import Link from 'next/link';
import { posts, type Post } from '@/lib/posts';
import { postsDe } from '@/lib/posts.de';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import { copy, type Locale } from '@/lib/i18n';

type LocalizedPost = Post & {
  locale?: 'en' | 'de';
  lang?: 'en' | 'de';
};

const CORE_CATEGORY_ORDER = [
  'practical-guide',
  'investigation-method',
  'industry-analysis',
] as const;

function formatCategoryLabel(
  key: string,
  categoriesMap: Record<string, string> | undefined
) {
  if (categoriesMap && categoriesMap[key]) return categoriesMap[key];
  return key
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

function HomeContent({ locale = 'en' }: { locale?: Locale }) {
  const t = copy[locale];
  const searchParams = useSearchParams();

  const [keyword, setKeyword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<SearchResponse | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const [unlockedIndex, setUnlockedIndex] = useState<number | null>(null);
  const [verifyingIndex, setVerifyingIndex] = useState<number | null>(null);
  const [pendingIndex, setPendingIndex] = useState<number | null>(null);

  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [userId, setUserId] = useState('');
  const resultsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let uid = localStorage.getItem('chopcheck_uid');
    if (!uid) {
      uid =
        typeof crypto !== 'undefined' && crypto.randomUUID
          ? crypto.randomUUID()
          : Math.random().toString(36).substring(2) + Date.now().toString(36);
      localStorage.setItem('chopcheck_uid', uid);
    }
    setUserId(uid);
  }, []);

  useEffect(() => {
    const q = searchParams.get('q');
    if (q) {
      setKeyword(q);
      setTimeout(() => {
        performSearch(q);
        window.history.replaceState(null, '', t.homePath);
      }, 100);
    }
  }, [searchParams, t.homePath]);

  useEffect(() => {
    if (result && resultsRef.current) {
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }, 100);
    }
  }, [result]);

  useEffect(() => {
    if (pendingIndex === null && verifyingIndex === null) return;
    if (!userId) return;

    const targetCompanyId =
      pendingIndex !== null && result?.companies[pendingIndex]
        ? result.companies[pendingIndex].credit_code
        : verifyingIndex !== null && result?.companies[verifyingIndex]
        ? result.companies[verifyingIndex].credit_code
        : null;

    if (!targetCompanyId) return;

    const interval = setInterval(async () => {
      try {
        const res = await fetch('/api/check-limit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ userId, companyId: targetCompanyId }),
        });
        const data = await res.json();

        if (data.isPaidView === true) {
          clearInterval(interval);
          if (pendingIndex !== null) setPendingIndex(null);
          const targetIndex =
            pendingIndex !== null ? pendingIndex : verifyingIndex;
          if (targetIndex !== null) handleVerifiedSuccess(targetIndex);
        }
      } catch (err) {
        console.error('Polling error', err);
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [pendingIndex, verifyingIndex, userId, result]);

  function showToast(message: string) {
    setToast(message);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2400);
  }

  async function performSearch(searchKeyword: string) {
    if (!searchKeyword || loading) return;

    setLoading(true);
    setError(null);
    setResult(null);
    setSelectedIndex(null);
    setUnlockedIndex(null);
    setVerifyingIndex(null);
    setPendingIndex(null);

    setTimeout(() => {
      resultsRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }, 100);

    try {
      const res = await fetch('/api/search-company', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          company_keyword: searchKeyword,
          lang: locale,
        }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data?.error || t.errSearch);
        return;
      }

      setResult(data as SearchResponse);
    } catch {
      setError(t.errNetwork);
    } finally {
      setLoading(false);
    }
  }

  function runSearch() {
    performSearch(keyword.trim());
  }

  function selectCompany(index: number) {
    setSelectedIndex((prev) => (prev === index ? null : index));
    if (unlockedIndex !== index) setUnlockedIndex(null);
  }

  function requestUnlock(index: number) {
    if (unlockedIndex === index || verifyingIndex === index) {
      showToast(t.toastAlready);
      return;
    }
    setPendingIndex(index);
  }

  function handlePaymentSuccess() {
    if (pendingIndex === null) return;
    const unlockedCompany = result?.companies[pendingIndex];
    setVerifyingIndex(pendingIndex);
    setPendingIndex(null);
    showToast(t.toastPaymentOk);
    setTimeout(() => {
      if (unlockedCompany) {
        const el = document.getElementById(
          `company-row-${unlockedCompany.credit_code}`
        );
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 100);
  }

  function handleVerifiedSuccess(index: number) {
    setUnlockedIndex(index);
    setVerifyingIndex(null);
    showToast(t.toastUnlocked);
  }

  function handlePaymentCancel() {
    setPendingIndex(null);
    setVerifyingIndex(null);
  }

  const pendingCompanyId =
    pendingIndex !== null && result?.companies[pendingIndex]
      ? result.companies[pendingIndex].credit_code
      : '';

  const blogBasePath = locale === 'de' ? '/de/blog' : '/blog';

  const categorySections = useMemo(() => {
    const sourcePosts = locale === 'de' ? postsDe : posts;

    const allPosts = (sourcePosts as LocalizedPost[]).map((post, idx) => ({
      post,
      idx,
      ts: Date.parse(`${post.date}T00:00:00Z`) || 0,
    }));

    allPosts.sort((a, b) => b.ts - a.ts || a.idx - b.idx);

    const grouped = new Map<string, LocalizedPost[]>();
    for (const item of allPosts) {
      const cat = item.post.category || 'uncategorized';
      const arr = grouped.get(cat) ?? [];
      arr.push(item.post);
      grouped.set(cat, arr);
    }

    const orderedKeys = [
      ...CORE_CATEGORY_ORDER.filter((k) => grouped.has(k)),
      ...Array.from(grouped.keys()).filter(
        (k) => !(CORE_CATEGORY_ORDER as readonly string[]).includes(k)
      ),
    ];

    return orderedKeys.map((key) => {
      const list = (grouped.get(key) ?? []).slice(0, 10);

      return {
        key,
        label: formatCategoryLabel(
          key,
          t.categories as Record<string, string> | undefined
        ),
        posts: list,
      };
    });
  }, [locale, t.categories]);

  return (
    <main className="flex min-h-screen flex-col">
      <header className="border-b border-line print:hidden">
        <div className="mx-auto flex max-w-3xl items-baseline justify-between px-6 py-5 sm:px-7">
          <div>
            <div className="font-serif text-xl font-semibold sm:text-[22px]">
              Chop<span className="text-chop">Check</span>
            </div>
            <div className="mt-0.5 text-xs text-muted sm:text-[13px]">
              {t.tagline}
            </div>
          </div>
          <div className="flex items-center gap-3 text-sm text-muted">
            <LanguageSwitcher />
            <Link
              href={blogBasePath}
              className="px-4 py-1.5 rounded-md border border-line text-chop font-medium hover:bg-chop/10 hover:border-chop/30 transition-all"
            >
              {t.blog}
            </Link>
          </div>
        </div>
      </header>

      <div className="mx-auto w-full max-w-3xl flex-1 px-6 sm:px-7">
        <section className="pb-8 pt-12 sm:pt-16 print:hidden">
          <h1 className="max-w-lg font-serif text-[28px] font-medium leading-tight text-paper sm:text-4xl">
            {t.heroTitle}
          </h1>

          <div className="mt-4 max-w-xl text-sm text-muted sm:text-[15px] leading-relaxed">
            <p className="mb-3">{t.heroIntro}</p>
            <ul className="space-y-1.5 ml-1">
              <li>
                🏢 <strong className="text-paper font-semibold">{t.f1Title}</strong>{' '}
                — {t.f1Desc}
              </li>
              <li>
                ⚠️ <strong className="text-paper font-semibold">{t.f2Title}</strong>{' '}
                — {t.f2Desc}
              </li>
              <li>
                📊{' '}
                <strong className="text-paper font-semibold">{t.f3Title}</strong>{' '}
                — {t.f3Desc}
              </li>
            </ul>
          </div>

          <div className="mt-8">
            <SearchBar
              value={keyword}
              onChange={setKeyword}
              onSubmit={runSearch}
              loading={loading}
              locale={locale}
            />
          </div>

          <div className="mt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm text-muted sm:text-[13px]">
            <div>
              <p className="mb-1">{t.searchHint1}</p>
              <p>
                {t.searchHint2Prefix}
                <span className="text-paper">&quot;{t.sampleKeyword}&quot;</span>
                {t.searchHint2Mid}
                <strong className="text-paper font-semibold">
                  {t.freeQuota}
                </strong>
                {t.searchHint2Suffix}
              </p>
            </div>
          </div>

          <div className="mt-10">
            <PricingSection userId={userId} />
          </div>

          {/* 按分类自动展示最新 10 篇博客文章（随语言自动切换） */}
          <section className="mt-16 border-t border-line pt-10 print:hidden">
            <h2 className="font-serif text-2xl font-medium text-paper">
              {t.guidesTitle}
            </h2>
            <p className="mt-2 text-sm text-muted">{t.guidesSubtitle}</p>

            <div className="mt-8 grid gap-8 sm:grid-cols-3">
              {categorySections.map((section) => (
                <div
                  key={section.key}
                  className="rounded-xl border border-line bg-ink/40 p-5"
                >
                  <h3 className="font-serif text-lg font-semibold text-paper">
                    {section.label}
                  </h3>

                  {section.posts.length > 0 ? (
                    <ul className="mt-4 space-y-3">
                      {section.posts.map((post) => (
                        <li key={post.slug} className="text-sm leading-snug">
                          <Link
                            href={`${blogBasePath}/${post.slug}`}
                            className="text-muted hover:text-chop transition-colors"
                          >
                            {post.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-4 text-sm text-muted">{t.noPosts}</p>
                  )}
                </div>
              ))}
            </div>
          </section>

          {error && (
            <p className="mt-3 border border-chop-dim bg-chop/[0.06] px-4 py-3 text-sm text-chop">
              {error}
            </p>
          )}
        </section>

        <div ref={resultsRef}>
          {loading && (
            <div className="mt-4 flex flex-col items-center justify-center border-t border-line pt-12 pb-16 print:hidden">
              <div className="relative flex h-16 w-16 items-center justify-center">
                <div className="absolute h-full w-full animate-ping rounded-full bg-chop/20"></div>
                <div className="h-8 w-8 animate-spin rounded-full border-4 border-line border-t-chop"></div>
              </div>
              <h3 className="mt-6 text-lg font-medium text-paper">
                {t.searchingTitle}
              </h3>
              <p className="mt-2 text-sm text-muted animate-pulse text-center max-w-sm">
                {t.searchingDesc}
              </p>
            </div>
          )}

          {!loading && result && (
            <CompanyList
              companies={result.companies}
              translatedKeyword={result.translated_keyword}
              originalKeyword={result.original_keyword}
              selectedIndex={selectedIndex}
              onSelect={selectCompany}
              unlockedIndex={unlockedIndex}
              verifyingIndex={verifyingIndex}
              onUnlock={requestUnlock}
              onVerifiedSuccess={handleVerifiedSuccess}
              userId={userId}
              locale={locale}
            />
          )}
        </div>
      </div>

      <footer className="mt-20 border-t border-line bg-ink py-10 text-xs text-muted print:hidden">
        <div className="mx-auto max-w-3xl px-6 sm:px-7">
          <div className="flex flex-col justify-between gap-8 sm:flex-row">
            <div>
              <div className="font-serif text-lg font-semibold text-paper">
                Chop<span className="text-chop">Check</span>
              </div>
              <p className="mt-2 max-w-xs leading-relaxed">{t.footerDesc}</p>
            </div>
            <div className="flex gap-12">
              <div className="flex flex-col gap-2.5">
                <span className="font-semibold text-paper">{t.legal}</span>
                <Link href="/privacy" className="hover:text-foreground">
                  {t.privacy}
                </Link>
                <Link href="/terms" className="hover:text-foreground">
                  {t.terms}
                </Link>
                <Link href="/refund" className="hover:text-foreground">
                  {t.refund}
                </Link>
              </div>
              <div className="flex flex-col gap-2.5">
                <span className="font-semibold text-paper">{t.support}</span>
                <Link href="/contact" className="hover:text-foreground">
                  {t.contact}
                </Link>
                <a
                  href="mailto:support@chopcheck.com"
                  className="hover:text-foreground"
                >
                  {t.emailSupport}
                </a>
              </div>
            </div>
          </div>
          <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-line pt-6 text-[11px] sm:flex-row">
            <p>© {new Date().getFullYear()} ChopCheck. {t.rights}</p>
            <p>
              {t.paymentsBy}{' '}
              <a
                href="https://paddle.com"
                target="_blank"
                rel="noreferrer"
                className="underline hover:text-foreground"
              >
                Paddle.com
              </a>
              .
            </p>
          </div>
        </div>
      </footer>

      <UnlockModal
        open={pendingIndex !== null}
        onClose={handlePaymentCancel}
        onConfirm={handlePaymentSuccess}
        userId={userId}
        companyId={pendingCompanyId}
      />

      <Toast message={toast} />
    </main>
  );
}

export function HomeView({ locale = 'en' }: { locale?: Locale }) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-ink"></div>}>
      <HomeContent locale={locale} />
    </Suspense>
  );
}

export default function Home() {
  return <HomeView locale="en" />;
}