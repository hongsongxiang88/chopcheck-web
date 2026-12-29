// app/api/due-diligence/route.ts
import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const creditCode = searchParams.get('credit_code')?.trim();
  const lang = searchParams.get('lang') === 'de' ? 'de' : 'en';

  if (!creditCode) {
    return NextResponse.json({ error: 'Credit code is required' }, { status: 400 });
  }

  const ALIYUN_FC_URL =
    process.env.ALIYUN_FC_URL || 'https://duediligence-txpgirqcbm.cn-hangzhou.fcapp.run';

  try {
    const upstreamUrl = `${ALIYUN_FC_URL}/api/v1/enterprise/info?credit_code=${encodeURIComponent(
      creditCode
    )}&lang=${lang}`;

    // 由 Next.js 服务端去请求 FC，不受浏览器 CORS 限制
    const response = await fetch(upstreamUrl, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      cache: 'no-store',
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: `FC error: ${response.statusText}` },
        { status: response.status }
      );
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}