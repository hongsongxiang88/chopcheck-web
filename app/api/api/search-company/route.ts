import { NextRequest, NextResponse } from 'next/server';

const FC_SEARCH_URL =
  process.env.FC_SEARCH_URL ||
  'https://duedilicesearch-vhrxmciukl.cn-hangzhou.fcapp.run/api/v1/search-company';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const company_keyword = String(body?.company_keyword ?? '').trim();
    const lang = body?.lang === 'de' ? 'de' : 'en';

    if (!company_keyword) {
      return NextResponse.json({ error: 'Keyword is required' }, { status: 400 });
    }

    const fcRes = await fetch(FC_SEARCH_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ company_keyword, lang }),
      cache: 'no-store',
    });

    const data = await fcRes.json().catch(() => ({}));
    return NextResponse.json(data, { status: fcRes.status });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Proxy request failed' },
      { status: 502 }
    );
  }
}