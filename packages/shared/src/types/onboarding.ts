// Shared types for onboarding (frontend + backend)

export type Governorate =
  | 'Tunis' | 'Ariana' | 'Ben Arous' | 'Manouba' | 'Bizerte' | 'Béja'
  | 'Jendouba' | 'Kairouan' | 'Kasserine' | 'Médenine' | 'Monastir' | 'Nabeul'
  | 'Sfax' | 'Sousse' | 'Tataouine' | 'Tozeur' | 'Zaghouan' | 'Siliana'
  | 'Le Kef' | 'Mahdia' | 'Sidi Bouzid' | 'Gabès' | 'Gafsa';

export type BusinessSector = 'Industriel' | 'Agroalimentaire' | 'Hôtellerie' | 'Commerce' | 'Santé' | 'Autre';
export type SiteStatus = 'Owner' | 'LongTermTenant' | 'ShortTermTenant';
export type SiteType = 'Usine' | 'Dépôt' | 'Magasin' | 'Hôtel' | 'Clinique' | 'Autre';
export type RoofUsable = 'Yes' | 'No' | 'Unknown';
export type RoofSurface = 'Under300' | '300To800' | 'Over800' | 'Unknown';
export type AnnualRevenue = 'Under1M' | '1To5M' | '5To20M' | 'Over20M' | 'Unknown';
export type StegPaymentHistory = 'AlwaysOnTime' | 'SometimesLate';
export type CompanySeniority = 'Under2Years' | '2To5Years' | 'Over5Years';
export type ContactRole = 'CEO' | 'CFO' | 'SiteManager';
export type ManagerRole = 'Manager' | 'President' | 'Partner' | 'Other';

export interface Step1Data {
  legalName: string;
  taxId: string;
  installationSiteAddress: string;
  governorate: Governorate;
  businessSector: BusinessSector;
  sectorOtherLabel?: string;
}

export interface Step2Data {
  managerFullName: string;
  nationalIdNumber: string;
  dateOfBirth: string;
  personalAddress: string;
  personalPhone: string;
  email: string;
  role?: ManagerRole;
  roleOtherLabel?: string;
  ownershipPct?: number;
  certifiesLegalRepresentative: boolean;
  certifiesInfoAccurate: boolean;
}

export interface Step3Data {
  subscribedPowerKva?: number;
}

export interface Step4Data {
  siteStatus: SiteStatus;
  siteType: SiteType;
  siteTypeOtherLabel?: string;
  roofUsable: RoofUsable;
  roofSurfaceApprox: RoofSurface;
}

export interface Step5Data {
  annualRevenue: AnnualRevenue;
  hasCurrentCredits: boolean;
  totalMonthlyPaymentsTnd?: number;
  stegPaymentHistory: StegPaymentHistory;
  companySeniority: CompanySeniority;
}

export interface Step6Data {
  contactFullName: string;
  contactRole: ContactRole;
  phone: string;
  businessEmail: string;
  authorizesAnalysis: boolean;
}

export interface OnboardingFormData {
  step1?: Step1Data;
  step2?: Step2Data;
  step3?: Step3Data;
  step4?: Step4Data;
  step5?: Step5Data;
  step6?: Step6Data;
}
