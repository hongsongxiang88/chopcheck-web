'use client';

import { useState, useEffect } from 'react';
import { initializePaddle, Paddle } from '@paddle/paddle-js';

// 🔥 定义服务类型
export type ServiceType = 'basic' | 'site_visit' | 'psi';

type Props = {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  userId: string;
  companyId: string;
  serviceType?: ServiceType;
};

// 🔥 你的 Paddle 产品 Price ID 配置
const PADDLE_PRICE_IDS: Record<ServiceType, string> = {
  basic: 'pri_01m5mc78d9m2pmnkm442988eta', // 你的原 $9.9 产品
  site_visit: 'pri_01m9d72mtgyxw1zt30qepk9x2n', // Supply Chain Light Verification ($500)
  psi: 'pri_01m9d772ydxda6vdz13198b7ak', // Pre-Shipment Inspection ($500)
};

// 🔥 动态配置文案和价格
const SERVICE_CONFIG = {
  basic: {
    title: 'Unlock full report',
    price: '$9.9',
    desc: (
      <>
        Pay <strong className="text-foreground">$9.9</strong> to reveal shareholders,
        enforcement records, address classification and the bilingual AI risk narrative for
        this company. One-time charge, no account required.
      </>
    ),
    btnText: 'Pay $9.9'
  },
  site_visit: {
    title: 'Book Supply Chain Verification',
    price: '$500',
    desc: (
      <>
        Pay <strong className="text-foreground">$500</strong> to book an on-site physical inspection. 
        We will visit the factory, verify its existence, take GPS-stamped photos, and deliver a detailed PDF report.
      </>
    ),
    btnText: 'Pay $500'
  },
  psi: {
    title: 'Book Pre-Shipment Inspection',
    price: '$550',
    desc: (
      <>
        Pay <strong className="text-foreground">$500</strong> to book a PSI. Our inspectors will check quantity, 
        quality (AQL 2.5), packaging, and provide a final "Pass/Fail" report with detailed photos before you pay your supplier.
      </>
    ),
    btnText: 'Pay $550'
  }
};

export default function UnlockModal({ 
  open, 
  onClose, 
  onConfirm, 
  userId, 
  companyId, 
  serviceType = 'basic' 
}: Props) {
  const [paying, setPaying] = useState(false);
  const [paddle, setPaddle] = useState<Paddle | null>(null);

  useEffect(() => {
    if (!process.env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN) return;

    initializePaddle({
      token: process.env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN,
      eventCallback: (event) => {
        if (event.name === 'checkout.completed') {
          setPaying(false);
          try {
            const bc = new BroadcastChannel('paddle_checkout');
            bc.postMessage({ type: 'PAYMENT_SUCCESS', companyId });
            bc.close();
          } catch (e) {
            console.error('BroadcastChannel error:', e);
          }
          onConfirm(); 
        } else if (event.name === 'checkout.closed') {
          setPaying(false);
          onClose(); 
        }
      },
    }).then((p) => {
      if (p) setPaddle(p);
    });
  }, [onConfirm, onClose, companyId]);

  if (!open) return null;

  const handlePay = () => {
    if (!paddle) {
      alert('Payment component loading, please wait...');
      return;
    }

    setPaying(true);

    try {
      paddle.Checkout.open({
        items: [{ priceId: PADDLE_PRICE_IDS[serviceType], quantity: 1 }], 
        // 🔥 在 customData 里把 serviceType 也传给后端，方便 Webhook 区分是哪个服务
        customData: { userId, companyId, serviceType }, 
        settings: {
          displayMode: 'overlay',
          variant: 'one-page',
        },
      });
    } catch (error) {
      console.error('Paddle Checkout Error:', error);
      setPaying(false);
      alert('Failed to open payment page, please try again.');
    }
  };

  const currentConfig = SERVICE_CONFIG[serviceType];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/80 p-5">
      <div className="w-full max-w-sm border border-line bg-panel p-8">
        <h4 className="font-serif text-lg font-medium text-paper">{currentConfig.title}</h4>
        <p className="mt-3 text-[13px] leading-relaxed text-muted">
          {currentConfig.desc}
        </p>

        <div className="mt-5 flex items-baseline gap-2 border-y border-line py-4">
          <span className="font-mono text-[28px] text-paper">{currentConfig.price}</span>
          <span className="text-xs text-muted">one-time</span>
        </div>

        <div className="mt-5 flex gap-2.5">
          <button
            onClick={onClose}
            disabled={paying}
            className="flex-1 border border-line py-3 text-sm font-semibold text-muted transition-colors hover:text-foreground disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            onClick={handlePay}
            disabled={paying || !paddle}
            className="flex-1 bg-chop py-3 text-sm font-semibold text-paper transition-colors hover:bg-[#D1442E] disabled:opacity-60"
          >
            {paying ? 'Processing…' : currentConfig.btnText}
          </button>
        </div>
      </div>
    </div>
  );
}