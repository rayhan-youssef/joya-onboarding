'use client';

import { useState } from 'react';
import { Header } from '@/components/Header';
import { Step1Company } from '@/components/onboarding/Step1Company';

const defaultStep1 = {
  legalName: '',
  taxId: '',
  installationSiteAddress: '',
  governorate: '',
  businessSector: '',
  sectorOtherLabel: '',
};

export default function OnboardingPage() {
  const [step1, setStep1] = useState(defaultStep1);
  const [rneFile, setRneFile] = useState<File | null>(null);
  const [tradeRegisterFile, setTradeRegisterFile] = useState<File | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleFileChange = (kind: string, file: File | null) => {
    if (kind === 'rne') setRneFile(file);
    else if (kind === 'trade_register') setTradeRegisterFile(file);
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      const payload = { step1, files: { rneFile: !!rneFile, tradeRegisterFile: !!tradeRegisterFile } };
      console.log('Submit payload:', payload);
      alert('Formulaire prêt à être envoyé. L\'API sera connectée ultérieurement.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="p-6 max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold text-joya-dark mb-1">Onboarding Client</h1>
        <p className="text-gray-500 mb-6">Complétez les informations pour démarrer votre projet ESCO</p>

        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <Step1Company
            data={step1}
            onChange={(d) => setStep1({ ...step1, ...d })}
            rneFile={rneFile}
            tradeRegisterFile={tradeRegisterFile}
            onFileChange={handleFileChange}
          />
        </div>

        <div className="flex justify-end">
          <button
            onClick={handleSubmit}
            disabled={submitting}
            className="px-6 py-2 rounded-lg bg-joya-orange text-white hover:bg-joya-orangeHover disabled:opacity-70"
          >
            {submitting ? 'Envoi...' : 'Suivant'}
          </button>
        </div>
      </div>
    </div>
  );
}
