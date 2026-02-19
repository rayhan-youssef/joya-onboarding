'use client';

import { FileUpload } from '../FileUpload';

const GOVERNORATES = [
  'Tunis', 'Ariana', 'Ben Arous', 'Manouba', 'Bizerte', 'Béja', 'Jendouba',
  'Kairouan', 'Kasserine', 'Médenine', 'Monastir', 'Nabeul', 'Sfax', 'Sousse',
  'Tataouine', 'Tozeur', 'Zaghouan', 'Siliana', 'Le Kef', 'Mahdia', 'Sidi Bouzid', 'Gabès', 'Gafsa',
];

const SECTORS = ['Industriel', 'Agroalimentaire', 'Hôtellerie', 'Commerce', 'Santé', 'Autre'];

interface Step1Props {
  data: {
    legalName: string;
    taxId: string;
    installationSiteAddress: string;
    governorate: string;
    businessSector: string;
    sectorOtherLabel?: string;
  };
  onChange: (data: Record<string, unknown>) => void;
  rneFile?: File | null;
  tradeRegisterFile?: File | null;
  onFileChange?: (kind: string, file: File | null) => void;
}

export function Step1Company({ data, onChange, rneFile, tradeRegisterFile, onFileChange }: Step1Props) {
  return (
    <div>
      <h2 className="text-xl font-semibold text-joya-dark mb-1">Informations entreprise</h2>
      <p className="text-gray-500 text-sm mb-6">Renseignez les informations légales de votre société</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Raison sociale *</label>
          <input
            value={data.legalName}
            onChange={(e) => onChange({ ...data, legalName: e.target.value })}
            placeholder="Ex: Société Textile SA"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Matricule fiscal *</label>
          <input
            value={data.taxId}
            onChange={(e) => onChange({ ...data, taxId: e.target.value })}
            placeholder="Ex: 1234567ABC"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg"
          />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">Adresse du site d'installation *</label>
          <input
            value={data.installationSiteAddress}
            onChange={(e) => onChange({ ...data, installationSiteAddress: e.target.value })}
            placeholder="Adresse complète"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Gouvernorat *</label>
          <select
            value={data.governorate}
            onChange={(e) => onChange({ ...data, governorate: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg"
          >
            <option value="">Sélectionnez un gouvernorat</option>
            {GOVERNORATES.map((g) => (
              <option key={g} value={g}>{g}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Secteur d'activité *</label>
          <select
            value={data.businessSector}
            onChange={(e) => onChange({ ...data, businessSector: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg"
          >
            <option value="">Sélectionnez un secteur</option>
            {SECTORS.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
        {data.businessSector === 'Autre' && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Précisez le secteur</label>
            <input
              value={data.sectorOtherLabel || ''}
              onChange={(e) => onChange({ ...data, sectorOtherLabel: e.target.value })}
              placeholder="Secteur"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg"
            />
          </div>
        )}
      </div>
      <div className="mt-6">
        <p className="text-sm font-medium text-gray-700 mb-3">Documents légaux (KYC)</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FileUpload label="Extrait RNE" value={rneFile} onChange={(f) => onFileChange?.('rne', f)} />
          <FileUpload label="Registre de commerce" value={tradeRegisterFile} onChange={(f) => onFileChange?.('trade_register', f)} />
        </div>
      </div>
    </div>
  );
}
