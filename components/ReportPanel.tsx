'use client';

import { useEffect, useState } from 'react';
import type { Company, SearchLocale } from '@/lib/types';
import { fetchDueDiligenceReport, checkViewLimit } from '@/lib/api';
import UnlockModal, { ServiceType } from '@/components/UnlockModal';

function statusStyle(status: string) {
  const s = status.toLowerCase();
  if (
    status.includes('存续') ||
    status.includes('在业') ||
    s.includes('active') ||
    s.includes('operational') ||
    s.includes('aktiv')
  ) {
    return 'text-jade';
  }
  if (
    status.includes('异常') ||
    status.includes('警示') ||
    s.includes('warning') ||
    s.includes('abnormal') ||
    s.includes('auffällig')
  ) {
    return 'text-amber';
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
    return 'text-chop';
  }
  return 'text-muted';
}

export type DueDiligenceReport = {
  company_name?: string;
  company_name_en: string;
  company_name_de?: string;
  legal_person?: string;
  legal_person_en: string;
  legal_person_de?: string;
  operating_status?: string;
  operating_status_en: string;
  operating_status_de?: string;
  reg_address?: string;
  reg_address_en: string;
  reg_address_de?: string;
  address_type?: string;
  address_type_en: string;
  address_type_de?: string;
  website_age?: string;
  website_age_en: string;
  website_age_de?: string;
  reg_capital?: string;
  reg_capital_en: string;
  reg_capital_de?: string;
  paid_in_capital?: string;
  paid_in_capital_en: string;
  paid_in_capital_de?: string;
  social_security_count?: string;
  social_security_count_en: string;
  social_security_count_de?: string;
  top3_shareholders_desc?: string;
  top3_shareholders_desc_en: string;
  top3_shareholders_desc_de?: string;
  dishonest_records_desc?: string;
  dishonest_records_desc_en: string;
  dishonest_records_desc_de?: string;
  execution_records_desc?: string;
  execution_records_desc_en: string;
  execution_records_desc_de?: string;
  taxpayerno_level?: string;
  taxpayerno_level_en: string;
  taxpayerno_level_de?: string;
  changes_desc?: string;
  changes_desc_en: string;
  changes_desc_de?: string;
  exceptions_desc?: string;
  exceptions_desc_en: string;
  exceptions_desc_de?: string;
  penalties_desc?: string;
  penalties_desc_en: string;
  penalties_desc_de?: string;
  pledges_desc?: string;
  pledges_desc_en: string;
  pledges_desc_de?: string;
  risk_level_en: string;
  risk_level_cn: string;
  risk_level_de?: string;
  highlights_en: string[];
  highlights_cn: string[];
  highlights_de?: string[];
  risk_points_en: string[];
  risk_points_cn: string[];
  risk_points_de?: string[];
  evaluation_en: string;
  evaluation_cn: string;
  evaluation_de?: string;
};

type FieldDef = {
  enKey: keyof DueDiligenceReport;
  deKey: keyof DueDiligenceReport;
  cnKey: keyof DueDiligenceReport;
  labelEn: string;
  labelDe: string;
  sensitive?: boolean;
};

const BASIC_FIELDS: FieldDef[] = [
  {
    enKey: 'company_name_en',
    deKey: 'company_name_de',
    cnKey: 'company_name',
    labelEn: 'Company name (EN)',
    labelDe: 'Firmenname (DE)',
  },
  {
    enKey: 'legal_person_en',
    deKey: 'legal_person_de',
    cnKey: 'legal_person',
    labelEn: 'Legal representative (EN)',
    labelDe: 'Geschäftsführer (Lat.)',
  },
  {
    enKey: 'operating_status_en',
    deKey: 'operating_status_de',
    cnKey: 'operating_status',
    labelEn: 'Operating status',
    labelDe: 'Betriebsstatus',
  },
  {
    enKey: 'reg_address_en',
    deKey: 'reg_address_de',
    cnKey: 'reg_address',
    labelEn: 'Registered address (EN)',
    labelDe: 'Eingetragene Adresse (DE)',
  },
  {
    enKey: 'address_type_en',
    deKey: 'address_type_de',
    cnKey: 'address_type',
    labelEn: 'Address type',
    labelDe: 'Adresstyp',
    sensitive: true,
  },
];

const CAPITAL_FIELDS: FieldDef[] = [
  {
    enKey: 'reg_capital_en',
    deKey: 'reg_capital_de',
    cnKey: 'reg_capital',
    labelEn: 'Registered capital',
    labelDe: 'Stammkapital',
  },
  {
    enKey: 'paid_in_capital_en',
    deKey: 'paid_in_capital_de',
    cnKey: 'paid_in_capital',
    labelEn: 'Paid-in capital',
    labelDe: 'Eingezahltes Kapital',
    sensitive: true,
  },
  {
    enKey: 'social_security_count_en',
    deKey: 'social_security_count_de',
    cnKey: 'social_security_count',
    labelEn: 'Social security contributions',
    labelDe: 'Sozialversicherungspflichtige',
    sensitive: true,
  },
  {
    enKey: 'taxpayerno_level_en',
    deKey: 'taxpayerno_level_de',
    cnKey: 'taxpayerno_level',
    labelEn: 'Tax rating level',
    labelDe: 'Steuerliche Bonität',
    sensitive: true,
  },
  {
    enKey: 'website_age_en',
    deKey: 'website_age_de',
    cnKey: 'website_age',
    labelEn: 'Website age',
    labelDe: 'Domain-Alter',
  },
];

const COMPLIANCE_FIELDS: FieldDef[] = [
  {
    enKey: 'top3_shareholders_desc_en',
    deKey: 'top3_shareholders_desc_de',
    cnKey: 'top3_shareholders_desc',
    labelEn: 'Top 3 shareholders',
    labelDe: 'Top-3-Gesellschafter',
    sensitive: true,
  },
  {
    enKey: 'changes_desc_en',
    deKey: 'changes_desc_de',
    cnKey: 'changes_desc',
    labelEn: 'Corporate history changes',
    labelDe: 'Historische Änderungen',
    sensitive: true,
  },
  {
    enKey: 'exceptions_desc_en',
    deKey: 'exceptions_desc_de',
    cnKey: 'exceptions_desc',
    labelEn: 'Operational abnormalities',
    labelDe: 'Betriebliche Auffälligkeiten',
    sensitive: true,
  },
  {
    enKey: 'penalties_desc_en',
    deKey: 'penalties_desc_de',
    cnKey: 'penalties_desc',
    labelEn: 'Administrative penalties',
    labelDe: 'Verwaltungsstrafen',
    sensitive: true,
  },
  {
    enKey: 'pledges_desc_en',
    deKey: 'pledges_desc_de',
    cnKey: 'pledges_desc',
    labelEn: 'Equity / asset pledges',
    labelDe: 'Anteils- / Vermögensverpfändungen',
    sensitive: true,
  },
  {
    enKey: 'dishonest_records_desc_en',
    deKey: 'dishonest_records_desc_de',
    cnKey: 'dishonest_records_desc',
    labelEn: 'Dishonest / blacklisted records',
    labelDe: 'Einträge als säumiger Schuldner',
    sensitive: true,
  },
  {
    enKey: 'execution_records_desc_en',
    deKey: 'execution_records_desc_de',
    cnKey: 'execution_records_desc',
    labelEn: 'Court enforcement records',
    labelDe: 'Zwangsvollstreckungseinträge',
    sensitive: true,
  },
];

type Props = {
  company: Company;
  userId: string;
  locale?: SearchLocale;
  unlocked: boolean;
  verifying: boolean;
  onUnlock: () => void;
  onVerifiedSuccess: () => void;
};

export default function ReportPanel({
  company,
  userId,
  locale = 'en',
  unlocked,
  verifying,
  onUnlock,
  onVerifiedSuccess,
}: Props) {
  const isDe = locale === 'de';
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [report, setReport] = useState<DueDiligenceReport | null>(null);
  const [needPay, setNeedPay] = useState(false);
  const [remainingFree, setRemainingFree] = useState<number | null>(null);

  const [selectedService, setSelectedService] = useState<ServiceType | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setErrorMsg(null);

      if (unlocked) {
        setNeedPay(false);
      }

      try {
        if (!unlocked) {
          const limit = await checkViewLimit(userId, company.credit_code);
          if (!cancelled) {
            if (!limit.canView) {
              setNeedPay(true);
              setLoading(false);
              return;
            }
            setRemainingFree(limit.remainingFree);
          }
        }

        const data = await fetchDueDiligenceReport(company.credit_code, locale);
        if (!cancelled) {
          setReport(data as DueDiligenceReport);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          console.error('Fetch error:', err);
          const message = err instanceof Error ? err.message : undefined;
          setErrorMsg(
            message ||
              (isDe
                ? 'Bericht konnte nicht geladen werden. Bitte versuchen Sie es erneut.'
                : 'Failed to fetch report. Please try again.')
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    if (!verifying) {
      load();
    }

    return () => {
      cancelled = true;
    };
  }, [company.credit_code, userId, locale, unlocked, verifying, isDe]);

  useEffect(() => {
    if (!verifying) return;

    const interval = setInterval(async () => {
      try {
        const limit = await checkViewLimit(userId, company.credit_code);
        if (limit.isPaidView) {
          clearInterval(interval);
          onVerifiedSuccess();
        }
      } catch (err) {
        console.error('Verification poll error:', err);
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [verifying, userId, company.credit_code, onVerifiedSuccess]);

  const handleExportPDF = () => {
    if (!unlocked) {
      alert(
        isDe
          ? 'Bitte schalten Sie den Bericht vor dem Export frei.'
          : 'Please unlock the report before exporting.'
      );
      return;
    }

    const element = document.getElementById(`report-print-area-${company.credit_code}`);
    if (!element) {
      alert(isDe ? 'Druckbereich nicht gefunden.' : 'Print area not found!');
      return;
    }

    const originalBody = document.body.innerHTML;
    const printContent = `<div style="background: white; color: black; padding: 40px; font-family: sans-serif;">${element.innerHTML}</div>`;
    document.body.innerHTML = printContent;
    window.print();

    setTimeout(() => {
      document.body.innerHTML = originalBody;
      window.location.reload();
    }, 500);
  };

  const handleOpenPayment = (service: ServiceType) => {
    if (service === 'basic') {
      onUnlock();
    } else {
      setSelectedService(service);
    }
  };

  const headerTitle = isDe
    ? company.name_de || report?.company_name_de || company.name_en || company.name
    : company.name_en || report?.company_name_en || company.name;

  const headerStatus = isDe
    ? company.status_de || report?.operating_status_de || company.status
    : report?.operating_status_en || company.status;

  const riskLevelPrimary = isDe
    ? report?.risk_level_de || report?.risk_level_en || ''
    : report?.risk_level_en || '';

  const riskLevelSecondary = isDe ? report?.risk_level_en || '' : report?.risk_level_cn || '';

  const riskToneSource = (report?.risk_level_en || riskLevelPrimary || '').toLowerCase();
  const riskTone =
    riskToneSource.includes('high') || riskToneSource.includes('hoch')
      ? 'text-chop border-chop-dim'
      : riskToneSource.includes('medium') || riskToneSource.includes('mittel')
        ? 'text-amber border-amber'
        : 'text-jade border-jade-dim';

  const highlightsPrimary = isDe
    ? report?.highlights_de && report.highlights_de.length > 0
      ? report.highlights_de
      : report?.highlights_en || []
    : report?.highlights_en || [];

  const highlightsSecondary = isDe
    ? (report?.highlights_en || []).join(' · ')
    : (report?.highlights_cn || []).join(' · ');

  const riskPointsPrimary = isDe
    ? report?.risk_points_de && report.risk_points_de.length > 0
      ? report.risk_points_de
      : report?.risk_points_en || []
    : report?.risk_points_en || [];

  const riskPointsSecondary = isDe
    ? (report?.risk_points_en || []).join(' · ')
    : (report?.risk_points_cn || []).join(' · ');

  const evaluationPrimary = isDe
    ? report?.evaluation_de || report?.evaluation_en || ''
    : report?.evaluation_en || '';

  const evaluationSecondary = isDe
    ? report?.evaluation_en || ''
    : report?.evaluation_cn || '';

  const renderRow = (field: FieldDef) => {
    const primaryKey = isDe ? field.deKey : field.enKey;
    const raw = report
      ? report[primaryKey] ?? report[field.enKey] ?? report[field.cnKey]
      : undefined;

    const value =
      raw == null || raw === ''
        ? '-'
        : Array.isArray(raw)
          ? raw.join(' · ')
          : String(raw);

    const masked = !unlocked && field.sensitive;
    const isLegalPerson = field.enKey === 'legal_person_en';

    return (
      <div key={field.enKey} className="flex flex-col gap-1 px-5 py-3.5 sm:flex-row sm:gap-6">
        <span className="text-[11px] uppercase tracking-wide text-muted sm:w-56 sm:shrink-0">
          {isDe ? field.labelDe : field.labelEn}
        </span>
        <span className="text-sm text-foreground">
          {loading && !report ? (
            <span className="text-muted animate-pulse">
              {isDe ? 'Wird geladen…' : 'Loading…'}
            </span>
          ) : masked ? (
            <span className="text-chop font-semibold text-xs border border-chop/30 bg-chop/10 px-2 py-0.5 rounded">
              {isDe ? '🔒 Zum Anzeigen freischalten' : '🔒 Unlock to view'}
            </span>
          ) : (
            <>
              {value}
              {isLegalPerson && company.legal_person ? (
                <span className="ml-2 text-muted">/ {company.legal_person}</span>
              ) : null}
            </>
          )}
        </span>
      </div>
    );
  };

  return (
    <section className="mt-4">
      <div id={`report-print-area-${company.credit_code}`}>
        <div className="flex flex-col gap-3 border-b border-line pb-5 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h2 className="font-serif text-lg font-medium text-paper sm:text-xl">
              {headerTitle}
            </h2>
            <div className="text-sm text-muted mt-1">{company.name}</div>
            <div className="mt-2 font-mono text-xs text-muted">
              {isDe ? 'Einheitliche Kreditnummer:' : 'Unified credit code:'}{' '}
              <span className="text-foreground">{company.credit_code}</span>
            </div>
            <div className="mt-1.5 font-mono text-xs text-muted">
              {isDe ? 'GEGRÜNDET' : 'EST.'} {company.establish_date} ·{' '}
              {isDe ? 'STATUS:' : 'STATUS:'}{' '}
              <span className={statusStyle(headerStatus)}>{headerStatus}</span>
            </div>
          </div>
        </div>

        {errorMsg && (
          <div className="mt-4 border border-chop-dim bg-chop/10 p-3 text-xs text-chop">
            {errorMsg}
          </div>
        )}

        {loading && !report && !verifying && (
          <div className="mt-6 flex flex-col items-center justify-center py-16 border border-line bg-panel/30 rounded-sm">
            <div className="relative flex h-12 w-12 items-center justify-center mb-4">
              <div className="absolute h-full w-full animate-ping rounded-full bg-jade/20"></div>
              <div className="h-6 w-6 animate-spin rounded-full border-2 border-line border-t-jade"></div>
            </div>
            <h3 className="text-base font-medium text-paper">
              {isDe ? 'Ausführlicher Bericht wird erstellt...' : 'Generating Deep Report...'}
            </h3>
            <p className="mt-2 text-xs text-muted text-center max-w-xs leading-relaxed animate-pulse">
              {isDe
                ? 'Registerdaten werden analysiert und KI-Risikokennzahlen erstellt. Dies dauert ca. 30–60 Sekunden.'
                : 'We are analyzing registry data and compiling AI risk metrics. This takes about 30-60 seconds.'}
            </p>
          </div>
        )}

        {verifying && (
          <div className="mt-8 flex flex-col items-center justify-center py-12 border border-line bg-panel/50">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-line border-t-chop mb-4"></div>
            <p className="text-sm text-foreground font-medium animate-pulse">
              {isDe ? 'Zahlung wird überprüft...' : 'Verifying your payment...'}
            </p>
            <p className="mt-2 text-xs text-muted">
              {isDe
                ? 'Dies kann bis zu einer Minute dauern. Bitte warten Sie und schließen Sie diese Seite nicht.'
                : 'This may take a minute (especially for WeChat Pay). Please wait and do not close this page.'}
            </p>
          </div>
        )}

        {needPay && !unlocked && !verifying && (
          <div className="mt-5 flex flex-col items-start gap-4 border border-chop-dim bg-gradient-to-b from-chop/[0.08] to-chop/[0.02] px-6 py-8 sm:py-10">
            <p className="text-sm leading-relaxed text-foreground">
              {isDe
                ? 'Sie haben alle 3 kostenlosen Abrufe dieser Woche genutzt. Bezahlen Sie, um den vollständigen Bericht freizuschalten.'
                : 'You have used all 3 free lookups this week. Pay to unlock the full report.'}
            </p>
            <button
              onClick={onUnlock}
              disabled={loading}
              className="w-full whitespace-nowrap bg-chop px-6 py-3.5 text-sm font-semibold text-paper transition-colors hover:bg-[#D1442E] disabled:opacity-50 sm:w-auto"
            >
              {loading
                ? isDe
                  ? 'Wird geladen...'
                  : 'Loading...'
                : isDe
                  ? 'Vollständigen Bericht freischalten — 9,9 $'
                  : 'Unlock full report — $9.9'}
            </button>
          </div>
        )}

        {(!needPay || unlocked) && !verifying && report && (
          <>
            {remainingFree !== null && !unlocked && (
              <div className="mt-4 text-xs font-mono text-muted">
                {isDe
                  ? `Verbleibende kostenlose Abrufe diese Woche: ${remainingFree}`
                  : `Free lookups remaining this week: ${remainingFree}`}
              </div>
            )}

            <div className="mt-5 flex flex-col gap-4 border border-line bg-panel p-5">
              <div className="flex flex-wrap items-center gap-3">
                <span className={`border px-2.5 py-1 text-xs font-semibold ${riskTone}`}>
                  {riskLevelPrimary}
                </span>
                {riskLevelSecondary && (
                  <span className="text-xs text-muted">{riskLevelSecondary}</span>
                )}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <div className="text-[11px] uppercase tracking-wide text-jade">
                    {isDe ? 'Stärken' : 'Highlights'}
                  </div>
                  <ul className="mt-2 space-y-1 text-sm text-foreground">
                    {highlightsPrimary.map((h, i) => (
                      <li key={i}>· {h}</li>
                    ))}
                  </ul>
                  {highlightsSecondary && (
                    <div className="mt-1.5 text-xs text-muted">{highlightsSecondary}</div>
                  )}
                </div>

                <div>
                  <div className="text-[11px] uppercase tracking-wide text-chop">
                    {isDe ? 'Risikopunkte' : 'Risk points'}
                  </div>
                  <ul className="mt-2 space-y-1 text-sm text-foreground">
                    {riskPointsPrimary.map((r, i) => (
                      <li key={i}>· {r}</li>
                    ))}
                  </ul>
                  {riskPointsSecondary && (
                    <div className="mt-1.5 text-xs text-muted">{riskPointsSecondary}</div>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-4 border border-line bg-panel2 p-5">
              <div className="text-[11px] uppercase tracking-wide text-muted">
                {isDe ? 'Gesamtbewertung' : 'Comprehensive evaluation'}
              </div>
              <p className="mt-3 text-sm leading-relaxed text-foreground">{evaluationPrimary}</p>
              {evaluationSecondary && (
                <p className="mt-3 border-t border-line pt-3 text-[13px] leading-relaxed text-muted">
                  {evaluationSecondary}
                </p>
              )}
            </div>

            <div className="mt-4 divide-y divide-line border border-line">
              {BASIC_FIELDS.map(renderRow)}
              {CAPITAL_FIELDS.map(renderRow)}
              {COMPLIANCE_FIELDS.map(renderRow)}
            </div>

            {/* 🔥 三张服务卡片 */}
            <div className="mt-12 mb-6">
              <div className="text-center mb-8">
                <h2 className="font-serif text-2xl font-medium text-paper mb-2">
                  {isDe ? 'Due Diligence erweitern' : 'Upgrade Your Due Diligence'}
                </h2>
                <p className="text-[13px] text-muted max-w-2xl mx-auto">
                  {isDe
                    ? 'Wählen Sie den passenden Prüfungsgrad – von Registerabfragen bis zur Vor-Ort-Inspektion.'
                    : 'Choose the level of verification you need. From basic registry checks to on-site physical inspections.'}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {/* 1. 基础尽调报告 */}
                <div className="bg-panel rounded-lg p-5 border border-line hover:border-jade/50 transition-colors flex flex-col">
                  <div className="mb-4">
                    <h3 className="text-base font-bold text-paper mb-1">
                      {isDe ? 'Basis-Due-Diligence' : 'Basic Due Diligence'}
                    </h3>
                    <p className="text-xs text-muted h-8">
                      {isDe
                        ? 'Tiefgehende Hintergrundprüfung auf Basis öffentlicher Registerdaten.'
                        : 'Deep background check based on public registry data.'}
                    </p>
                  </div>
                  <div className="text-3xl font-extrabold text-paper mb-5">
                    $9.9{' '}
                    <span className="text-xs font-normal text-muted">
                      {isDe ? '/ Bericht' : '/ report'}
                    </span>
                  </div>
                  <ul className="space-y-2.5 mb-6 flex-1 text-xs text-foreground">
                    <li className="flex items-start">
                      <span className="text-jade mr-2">✔</span>
                      {isDe ? 'Unternehmensidentität & Rechtsstatus' : 'Company Identity & Legal Status'}
                    </li>
                    <li className="flex items-start">
                      <span className="text-jade mr-2">✔</span>
                      {isDe ? 'Steuerbonität & Sozialversicherung' : 'Tax Rating & Social Security Count'}
                    </li>
                    <li className="flex items-start">
                      <span className="text-jade mr-2">✔</span>
                      {isDe ? 'Risikoindikatoren (Schuldner, Strafen)' : 'Risk Indicators (Dishonest, Penalties)'}
                    </li>
                    <li className="flex items-start">
                      <span className="text-jade mr-2">✔</span>
                      {isDe ? 'Historische Zwangsvollstreckungen' : 'Historical Court Enforcement'}
                    </li>
                  </ul>
                  <div className="mt-auto">
                    <button
                      onClick={() => handleOpenPayment('basic')}
                      className="w-full py-2.5 bg-[#2A2D31] hover:bg-[#32363B] text-paper text-sm font-semibold rounded transition-colors mb-3"
                    >
                      {unlocked
                        ? isDe
                          ? 'Bericht freigeschaltet'
                          : 'Report Unlocked'
                        : isDe
                          ? 'Bericht freischalten (9,9 $)'
                          : 'Unlock Report ($9.9)'}
                    </button>
                    <a
                      href="/sample_oracle.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-center text-xs text-jade hover:underline"
                    >
                      {isDe ? 'Muster-PDF ansehen (Oracle)' : 'View Sample PDF (Oracle)'}
                    </a>
                  </div>
                </div>

                {/* 2. 供应链轻验证 */}
                <div className="bg-panel rounded-lg p-5 border border-blue-500/30 relative flex flex-col transform hover:-translate-y-1 transition-transform">
                  <div className="absolute top-0 right-0 bg-blue-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-bl-lg rounded-tr-lg">
                    {isDe ? 'BELIEBT' : 'POPULAR'}
                  </div>
                  <div className="mb-4">
                    <h3 className="text-base font-bold text-paper mb-1">
                      {isDe ? 'Lieferketten-Kurzprüfung' : 'Supply Chain Light Verification'}
                    </h3>
                    <p className="text-xs text-muted h-8">
                      {isDe
                        ? 'Physische Vor-Ort-Prüfung zur Bestätigung des Lieferanten.'
                        : 'On-site physical check to prove the supplier exists.'}
                    </p>
                  </div>
                  <div className="text-3xl font-extrabold text-paper mb-5">
                    $500{' '}
                    <span className="text-xs font-normal text-muted">
                      {isDe ? '/ Besuch' : '/ visit'}
                    </span>
                  </div>
                  <ul className="space-y-2.5 mb-6 flex-1 text-xs text-foreground">
                    <li className="flex items-start">
                      <span className="text-blue-400 mr-2">📍</span>
                      <span>
                        <strong>{isDe ? 'GPS-Standort' : 'GPS Geolocation'}</strong>{' '}
                        {isDe ? '& Street-View-Abgleich' : '& Street View Match'}
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-400 mr-2">📸</span>
                      <span>
                        <strong>{isDe ? 'Fotos:' : 'Photos:'}</strong>{' '}
                        {isDe ? 'Werkstor, Halle' : 'Factory Gate, Workshop'}
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-400 mr-2">🏢</span>
                      {isDe ? 'Gewerbeschein vor Ort prüfen' : 'Verify Business License on Wall'}
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-400 mr-2">👥</span>
                      {isDe ? 'Schätzung der Mitarbeiterzahl' : 'Employee Headcount Estimation'}
                    </li>
                  </ul>
                  <div className="mt-auto">
                    <button
                      onClick={() => handleOpenPayment('site_visit')}
                      className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold rounded transition-colors shadow-lg shadow-blue-500/20 mb-3"
                    >
                      {isDe ? 'Prüfung buchen (500 $)' : 'Book Verification ($500)'}
                    </button>
                    <a
                      href="/sample_site_visit.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-center text-xs text-blue-400 hover:underline"
                    >
                      {isDe ? 'Muster-PDF ansehen' : 'View Sample PDF'}
                    </a>
                  </div>
                </div>

                {/* 3. 出货前检验 PSI */}
                <div className="bg-panel rounded-lg p-5 border border-line hover:border-emerald-500/50 transition-colors flex flex-col">
                  <div className="mb-4">
                    <h3 className="text-base font-bold text-paper mb-1">
                      {isDe ? 'Wareneingangs- / Versandprüfung' : 'Pre-Shipment Inspection'}
                    </h3>
                    <p className="text-xs text-muted h-8">
                      {isDe
                        ? 'Qualitätskontrolle vor Zahlung der Restsumme.'
                        : 'Quality control before you pay the balance.'}
                    </p>
                  </div>
                  <div className="text-3xl font-extrabold text-paper mb-5">
                    $500{' '}
                    <span className="text-xs font-normal text-muted">
                      {isDe ? '/ Charge' : '/ batch'}
                    </span>
                  </div>
                  <ul className="space-y-2.5 mb-6 flex-1 text-xs text-foreground">
                    <li className="flex items-start">
                      <span className="text-emerald-400 mr-2">🔢</span>
                      {isDe ? 'Mengenprüfung' : 'Quantity Verification'}
                    </li>
                    <li className="flex items-start">
                      <span className="text-emerald-400 mr-2">👁️</span>
                      {isDe ? 'Sichtprüfung (Optik, Etiketten)' : 'Visual Check (Appearance, Labels)'}
                    </li>
                    <li className="flex items-start">
                      <span className="text-emerald-400 mr-2">🛠️</span>
                      {isDe ? 'Funktionstest (AQL 2.5)' : 'Function Test (AQL 2.5 Standard)'}
                    </li>
                    <li className="flex items-start">
                      <span className="text-emerald-400 mr-2">📦</span>
                      {isDe ? 'Verpackung & Versandmarken' : 'Packaging & Shipping Marks Check'}
                    </li>
                  </ul>
                  <div className="mt-auto">
                    <button
                      onClick={() => handleOpenPayment('psi')}
                      className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold rounded transition-colors mb-3"
                    >
                      {isDe ? 'Inspektion buchen (500 $)' : 'Book Inspection ($500)'}
                    </button>
                    <a
                      href="/sample_psi.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-center text-xs text-emerald-400 hover:underline"
                    >
                      {isDe ? 'Muster-PDF ansehen' : 'View Sample PDF'}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      {/* 底部操作栏 */}
      {!needPay && !verifying && report && (
        !unlocked ? (
          <div className="mt-4 flex flex-col items-start gap-4 border border-chop-dim bg-gradient-to-b from-chop/[0.08] to-chop/[0.02] px-6 py-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-sm text-[13px] leading-relaxed text-muted">
              <strong className="font-semibold text-foreground">
                {isDe ? 'Vollständiger Bericht — 9,9 $.' : 'Full report — $9.9.'}
              </strong>{' '}
              {isDe
                ? 'Schaltet Gesellschafter, Vollstreckungsdetails, Adresstyp und eine KI-Risikoanalyse frei.'
                : 'Unlocks shareholders, enforcement detail, address classification, and a bilingual AI risk narrative.'}
            </p>
            <button
              onClick={onUnlock}
              disabled={loading}
              className="w-full whitespace-nowrap bg-chop px-6 py-3.5 text-sm font-semibold text-paper transition-colors hover:bg-[#D1442E] disabled:opacity-50 sm:w-auto"
            >
              {loading
                ? isDe
                  ? 'Wird geladen...'
                  : 'Loading...'
                : isDe
                  ? 'Vollständigen Bericht freischalten — 9,9 $'
                  : 'Unlock full report — $9.9'}
            </button>
          </div>
        ) : (
          <div className="mt-4 flex flex-col items-start gap-4 border border-jade-dim bg-jade/[0.08] px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[13px] text-jade">
              {isDe
                ? 'Bericht freigeschaltet · im Suchverlauf gespeichert'
                : 'Report unlocked · saved to your query history'}
            </p>
            <button
              onClick={handleExportPDF}
              className="w-full whitespace-nowrap border border-jade px-5 py-3 text-sm font-semibold text-jade transition-colors hover:bg-jade/[0.12] sm:w-auto"
            >
              {isDe ? 'Als PDF exportieren' : 'Export as PDF'}
            </button>
          </div>
        )
      )}

      <UnlockModal
        open={!!selectedService}
        onClose={() => setSelectedService(null)}
        onConfirm={() => {
          setSelectedService(null);
          if (selectedService === 'basic') window.location.reload();
        }}
        userId={userId}
        companyId={company.credit_code}
        serviceType={selectedService || 'basic'}
      />
    </section>
  );
}