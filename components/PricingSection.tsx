'use client';

import { useState } from 'react';
import UnlockModal, { ServiceType } from '@/components/UnlockModal';

type Props = {
  userId: string;
  companyId?: string; // 首页不传，默认为 HOME_PAGE
};

export default function PricingSection({ userId, companyId = 'HOME_PAGE' }: Props) {
  const [selectedService, setSelectedService] = useState<ServiceType | null>(null);

  return (
    <>
      <div className="mt-8 mb-6 w-full">
        <div className="text-center mb-8">
          <h2 className="font-serif text-2xl font-medium text-paper mb-2">Upgrade Your Due Diligence</h2>
          <p className="text-[13px] text-muted max-w-2xl mx-auto">
            Choose the level of verification you need. From basic registry checks to on-site physical inspections.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* 1. 基础尽调报告 ($9.9) */}
          <div className="bg-panel rounded-lg p-5 border border-line hover:border-jade/50 transition-colors flex flex-col">
            <div className="mb-4">
              <h3 className="text-base font-bold text-paper mb-1">Basic Due Diligence</h3>
              <p className="text-xs text-muted h-8">Deep background check based on public registry data.</p>
            </div>
            <div className="text-3xl font-extrabold text-paper mb-5">
              $9.9 <span className="text-xs font-normal text-muted">/ report</span>
            </div>
            <ul className="space-y-2.5 mb-6 flex-1 text-xs text-foreground">
              <li className="flex items-start"><span className="text-jade mr-2">✔</span> Company Identity & Legal Status</li>
              <li className="flex items-start"><span className="text-jade mr-2">✔</span> Tax Rating & Social Security Count</li>
              <li className="flex items-start"><span className="text-jade mr-2">✔</span> Risk Indicators (Dishonest, Penalties)</li>
              <li className="flex items-start"><span className="text-jade mr-2">✔</span> Historical Court Enforcement</li>
            </ul>
            <div className="mt-auto">
              <button 
                onClick={() => setSelectedService('basic')}
                className="w-full py-2.5 bg-[#2A2D31] hover:bg-[#32363B] text-paper text-sm font-semibold rounded transition-colors mb-3"
              >
                Unlock Report ($9.9)
              </button>
              <a 
                href="/sample_oracle.pdf" 
                target="_blank" 
                rel="noopener noreferrer"
                className="block text-center text-xs text-jade hover:underline"
              >
                View Sample PDF (Oracle)
              </a>
            </div>
          </div>

          {/* 2. 供应链轻验证 $500 */}
          <div className="bg-panel rounded-lg p-5 border border-blue-500/30 relative flex flex-col transform hover:-translate-y-1 transition-transform">
            <div className="absolute top-0 right-0 bg-blue-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-bl-lg rounded-tr-lg">
              POPULAR
            </div>
            <div className="mb-4">
              <h3 className="text-base font-bold text-paper mb-1">Supply Chain Light Verification</h3>
              <p className="text-xs text-muted h-8">On-site physical check to prove the supplier exists.</p>
            </div>
            <div className="text-3xl font-extrabold text-paper mb-5">
              $500 <span className="text-xs font-normal text-muted">/ visit</span>
            </div>
            <ul className="space-y-2.5 mb-6 flex-1 text-xs text-foreground">
              <li className="flex items-start"><span className="text-blue-400 mr-2">📍</span> <strong>GPS Geolocation</strong> & Street View Match</li>
              <li className="flex items-start"><span className="text-blue-400 mr-2">📸</span> <strong>Photos:</strong> Factory Gate, Workshop</li>
              <li className="flex items-start"><span className="text-blue-400 mr-2">🏢</span> Verify Business License on Wall</li>
              <li className="flex items-start"><span className="text-blue-400 mr-2">👥</span> Employee Headcount Estimation</li>
            </ul>
            <div className="mt-auto">
              <button 
                onClick={() => setSelectedService('site_visit')}
                className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold rounded transition-colors shadow-lg shadow-blue-500/20 mb-3"
              >
                Book Verification ($500)
              </button>
              <a 
                href="/sample_site_visit.pdf" 
                target="_blank" 
                rel="noopener noreferrer"
                className="block text-center text-xs text-blue-400 hover:underline"
              >
                View Sample PDF
              </a>
            </div>
          </div>

          {/* 3. 出货前检验 PSI $500 */}
          <div className="bg-panel rounded-lg p-5 border border-line hover:border-emerald-500/50 transition-colors flex flex-col">
            <div className="mb-4">
              <h3 className="text-base font-bold text-paper mb-1">Pre-Shipment Inspection</h3>
              <p className="text-xs text-muted h-8">Quality control before you pay the balance.</p>
            </div>
            <div className="text-3xl font-extrabold text-paper mb-5">
              $500 <span className="text-xs font-normal text-muted">/ batch</span>
            </div>
            <ul className="space-y-2.5 mb-6 flex-1 text-xs text-foreground">
              <li className="flex items-start"><span className="text-emerald-400 mr-2">🔢</span> Quantity Verification</li>
              <li className="flex items-start"><span className="text-emerald-400 mr-2">👁️</span> Visual Check (Appearance, Labels)</li>
              <li className="flex items-start"><span className="text-emerald-400 mr-2">🛠️</span> Function Test (AQL 2.5 Standard)</li>
              <li className="flex items-start"><span className="text-emerald-400 mr-2">📦</span> Packaging & Shipping Marks Check</li>
            </ul>
            <div className="mt-auto">
              <button 
                onClick={() => setSelectedService('psi')}
                className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold rounded transition-colors mb-3"
              >
                Book Inspection ($500)
              </button>
              <a 
                href="/sample_psi.pdf" 
                target="_blank" 
                rel="noopener noreferrer"
                className="block text-center text-xs text-emerald-400 hover:underline"
              >
                View Sample PDF
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* 支付弹窗 */}
      <UnlockModal
        open={!!selectedService}
        onClose={() => setSelectedService(null)}
        onConfirm={() => {
          setSelectedService(null);
          // 如果买的是 $9.9 的报告，跳转去让用户搜索
          if (selectedService === 'basic') {
            alert('Payment successful! Please search for a company to view its report.');
          } else {
            alert('Payment successful! We will contact you via email shortly.');
          }
        }}
        userId={userId}
        companyId={companyId}
        serviceType={selectedService || 'basic'}
      />
    </>
  );
}