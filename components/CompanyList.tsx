'use client';

import type { Company } from '@/lib/types';
import ReportPanel from './ReportPanel';
import { useState, useEffect } from 'react';

function statusStyle(status: string) {
  const s = status.toLowerCase();
  if (
    status.includes('存续') ||
    status.includes('在业') ||
    s.includes('active') ||
    s.includes('operational') ||
    s.includes('aktiv')
  ) {
    return 'border-jade-dim text-jade';
  }
  if (
    status.includes('异常') ||
    status.includes('警示') ||
    s.includes('warning') ||
    s.includes('abnormal') ||
    s.includes('auffällig')
  ) {
    return 'border-amber text-amber';
  }
  if (
    status.includes('吊销') ||
    status.includes('注销') ||
    s.includes('revoked') ||
    s.includes('deregistered') ||
    s.includes('dissolved') ||
    s.includes('gelöscht') ||
    s.includes('widerrufen')
  ) {
    return 'border-chop-dim text-chop';
  }
  return 'border-line text-muted';
}

type Props = {
  companies: Company[];
  translatedKeyword: string;
  originalKeyword: string;
  selectedIndex: number | null;
  onSelect: (index: number) => void;
  unlockedIndex: number | null;
  verifyingIndex: number | null;
  onUnlock: (index: number) => void;
  onVerifiedSuccess: (index: number) => void;
  userId: string;
  locale?: 'en' | 'de';
};

export default function CompanyList({
  companies,
  translatedKeyword,
  originalKeyword,
  selectedIndex,
  onSelect,
  unlockedIndex,
  verifyingIndex,
  onUnlock,
  onVerifiedSuccess,
  userId,
  locale = 'en',
}: Props) {
  const isDe = locale === 'de';
  const [loadingReportIndex, setLoadingReportIndex] = useState<number | null>(null);

  useEffect(() => {
    if (selectedIndex !== null) {
      setLoadingReportIndex(selectedIndex);
      const timer = setTimeout(() => {
        setLoadingReportIndex(null);
      }, 500);
      return () => clearTimeout(timer);
    } else {
      setLoadingReportIndex(null);
    }
  }, [selectedIndex]);

  if (companies.length === 0) {
    return (
      <section className="mt-9 border-t border-line pt-6 text-sm text-muted">
        {isDe ? (
          <>
            Keine passenden Unternehmen für &quot;{originalKeyword}&quot; gefunden. Bitte prüfen Sie
            die USCI-Nummer oder versuchen Sie einen chinesischen Firmennamen.
          </>
        ) : (
          <>
            No matching companies found for &quot;{originalKeyword}&quot;. Try a broader keyword —
            e.g. a brand name instead of a full company name.
          </>
        )}
      </section>
    );
  }

  return (
    <section className="mt-9">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-line pb-2.5 text-[11px] uppercase tracking-wide text-muted">
        <span className="flex items-center gap-2">
          {isDe
            ? `${companies.length} Unternehmen gefunden`
            : `${companies.length} companies matched`}
          <span className="hidden sm:inline-block h-3 w-3 animate-spin rounded-full border border-line border-t-chop"></span>
        </span>
        <span className="normal-case text-muted">
          &quot;{originalKeyword}&quot; → <span className="text-foreground">{translatedKeyword}</span>
        </span>
      </div>

      <div role="list">
        {companies.map((company, i) => {
          const selected = selectedIndex === i;
          const rowId = `company-row-${company.credit_code || i}`;
          const primaryName = isDe
            ? company.name_de || company.name || '-'
            : company.name_en || company.name || '-';
          const legalLatin = isDe
            ? company.legal_person_de || '-'
            : company.legal_person_en || '-';
          const displayStatus = isDe
            ? company.status_de || company.status
            : company.status;

          return (
            <div
              id={rowId}
              key={`${company.credit_code}-${i}`}
              role="listitem"
              className="scroll-mt-10"
            >
              <div
                onClick={() => onSelect(i)}
                aria-expanded={selected}
                className={`flex cursor-pointer flex-col gap-2 border-b border-line px-1 py-4 text-left transition-colors hover:bg-white/[0.03] ${
                  selected ? 'bg-chop/[0.08]' : ''
                }`}
              >
                {/* 🔥 德语/英文大字，中文小字 */}
                <div className="text-[15px] font-medium leading-snug text-foreground">
                  {primaryName}
                </div>
                <div className="text-[13px] text-muted mt-0.5">
                  {company.name || '-'}
                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
                  <span className="text-muted">
                    {isDe ? 'Geschäftsführer (Lat.):' : 'Legal Person (EN):'}{' '}
                    <span className="text-foreground">{legalLatin}</span>
                  </span>

                  <span
                    className={`w-fit whitespace-nowrap border px-2 py-0.5 text-[11px] ${statusStyle(displayStatus)}`}
                  >
                    {displayStatus}
                  </span>

                  <span className="font-mono text-muted">
                    {isDe ? 'Gegründet:' : 'Established:'} {company.establish_date || '-'}
                  </span>

                  <span className="font-mono text-muted">
                    Code: {company.credit_code || '-'}
                  </span>
                </div>

                {/* 🔥 移除了重复的中文名称，只保留法人 */}
                <div className="flex flex-wrap items-center gap-x-4 text-xs text-muted/80">
                  <span>
                    {isDe ? 'Gesetzlicher Vertreter:' : '法人:'} {company.legal_person || '-'}
                  </span>
                </div>
              </div>

              {selected && (
                <div className="border-b border-line bg-ink/40 px-4 pb-8 pt-2 relative min-h-[120px]">
                  {loadingReportIndex === i ? (
                    <div className="flex flex-col items-center justify-center py-12">
                      <div className="h-6 w-6 animate-spin rounded-full border-2 border-line border-t-chop"></div>
                      <p className="mt-4 text-xs text-muted animate-pulse">
                        {isDe
                          ? 'Unternehmensdaten werden analysiert und Bericht erstellt...'
                          : 'Analyzing company data & generating report...'}
                      </p>
                    </div>
                  ) : (
                    <ReportPanel
                      company={company}
                      userId={userId}
                      locale={locale}
                      unlocked={unlockedIndex === i}
                      verifying={verifyingIndex === i}
                      onUnlock={() => onUnlock(i)}
                      onVerifiedSuccess={() => onVerifiedSuccess(i)}
                    />
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}