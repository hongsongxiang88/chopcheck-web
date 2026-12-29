// lib/api.ts
import type { Company, SearchLocale, SearchResponse } from '@/lib/types';

export type CheckLimitResult = {
  canView: boolean;
  isPaidView: boolean;
  remainingFree: number | null;
  needPay?: boolean;
  message?: string;
};

/** 检查本周是否还能查看 */
export async function checkViewLimit(userId: string, companyId: string): Promise<CheckLimitResult> {
  const res = await fetch('/api/check-limit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ userId, companyId }),
  });

  // 402 也返回 JSON，不能直接 throw
  const data = await res.json();
  return data as CheckLimitResult;
}

/**
 * 搜索企业列表（通过 Next.js API 代理转发到阿里云 FC）
 * - lang='de' 时后端仅支持统一社会信用代码/注册号或中文关键词
 */
export async function searchCompanies(
  keyword: string,
  lang: SearchLocale = 'en'
): Promise<SearchResponse> {
  const trimmed = keyword.trim();
  if (!trimmed) {
    throw new Error(
      lang === 'de'
        ? 'Bitte geben Sie eine USCI-Nummer oder einen chinesischen Firmennamen ein.'
        : 'Please enter a company keyword or credit code.'
    );
  }

  const res = await fetch('/api/search-company', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      company_keyword: trimmed,
      lang,
    }),
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(
      errorData.detail || errorData.error || `Search failed: ${res.statusText}`
    );
  }

  return (await res.json()) as SearchResponse;
}

/**
 * 根据统一社会信用代码获取尽调报告数据
 * 注意：这里请求的是 Next.js 自己的 API 代理路由，而不是直接请求阿里云 FC
 */
export async function fetchDueDiligenceReport(
  creditCode: string,
  lang: SearchLocale = 'en'
) {
  if (!creditCode) {
    throw new Error('Credit code is required');
  }

  const normalizedLang = lang === 'de' ? 'de' : 'en';
  const response = await fetch(
    `/api/due-diligence?credit_code=${encodeURIComponent(creditCode)}&lang=${normalizedLang}`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      cache: 'no-store',
    }
  );

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || `Failed to fetch report: ${response.statusText}`);
  }

  return await response.json();
}

export type { Company };