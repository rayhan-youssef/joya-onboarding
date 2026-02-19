import mongoose, { Schema, Document, Model } from 'mongoose';

// ----- Step 1: Company information (Informations entreprise) -----
const step1Schema = new Schema(
  {
    legalName: { type: String, required: true },
    taxId: { type: String, required: true },
    installationSiteAddress: { type: String, required: true },
    governorate: { type: String, required: true },
    businessSector: { type: String, required: true },
    sectorOtherLabel: { type: String },
    rneDocumentFileId: { type: Schema.Types.ObjectId, ref: 'File' },
    tradeRegisterDocumentFileId: { type: Schema.Types.ObjectId, ref: 'File' },
  },
  { _id: false }
);

// ----- Step 2: Manager (KYC) -----
const step2Schema = new Schema(
  {
    managerFullName: { type: String, required: true },
    nationalIdNumber: { type: String, required: true },
    dateOfBirth: { type: Date, required: true },
    personalAddress: { type: String, required: true },
    personalPhone: { type: String, required: true },
    email: { type: String, required: true },
    role: { type: String },
    roleOtherLabel: { type: String },
    ownershipPct: { type: Number },
    certifiesLegalRepresentative: { type: Boolean, required: true, default: false },
    certifiesInfoAccurate: { type: Boolean, required: true, default: false },
    idCardFrontFileId: { type: Schema.Types.ObjectId, ref: 'File' },
    idCardBackFileId: { type: Schema.Types.ObjectId, ref: 'File' },
  },
  { _id: false }
);

// ----- Step 3: Energy data -----
const step3Schema = new Schema(
  {
    subscribedPowerKva: { type: Number },
    stegBillFileIds: [{ type: Schema.Types.ObjectId, ref: 'File' }],
  },
  { _id: false }
);

// ----- Step 4: Site & roof -----
const step4Schema = new Schema(
  {
    siteStatus: { type: String, required: true },
    siteType: { type: String, required: true },
    siteTypeOtherLabel: { type: String },
    roofUsable: { type: String, required: true },
    roofSurfaceApprox: { type: String, required: true },
    roofOwnershipProofFileId: { type: Schema.Types.ObjectId, ref: 'File' },
    roofPhotoFileIds: [{ type: Schema.Types.ObjectId, ref: 'File' }],
    meterPhotoFileId: { type: Schema.Types.ObjectId, ref: 'File' },
  },
  { _id: false }
);

// ----- Step 5: Financial situation -----
const step5Schema = new Schema(
  {
    annualRevenue: { type: String, required: true },
    hasCurrentCredits: { type: Boolean, required: true },
    totalMonthlyPaymentsTnd: { type: Number },
    stegPaymentHistory: { type: String, required: true },
    companySeniority: { type: String, required: true },
    balanceSheetFileIds: [{ type: Schema.Types.ObjectId, ref: 'File' }],
    taxDeclarationFileIds: [{ type: Schema.Types.ObjectId, ref: 'File' }],
    bankStatementFileIds: [{ type: Schema.Types.ObjectId, ref: 'File' }],
    ribFileId: { type: Schema.Types.ObjectId, ref: 'File' },
  },
  { _id: false }
);

// ----- Step 6: Contact & validation -----
const step6Schema = new Schema(
  {
    contactFullName: { type: String, required: true },
    contactRole: { type: String, required: true },
    phone: { type: String, required: true },
    businessEmail: { type: String, required: true },
    authorizesAnalysis: { type: Boolean, required: true, default: false },
  },
  { _id: false }
);

const reviewSchema = new Schema(
  {
    notesInternal: { type: String },
    decision: { status: { type: String }, reason: { type: String }, decidedAt: { type: Date } },
  },
  { _id: false }
);

export interface IOnboarding extends Document {
  companyId: mongoose.Types.ObjectId;
  accountId?: mongoose.Types.ObjectId;
  status: 'submitted' | 'approved' | 'rejected';
  steps: {
    step1?: Record<string, unknown>;
    step2?: Record<string, unknown>;
    step3?: Record<string, unknown>;
    step4?: Record<string, unknown>;
    step5?: Record<string, unknown>;
    step6?: Record<string, unknown>;
  };
  review?: Record<string, unknown>;
  createdAt: Date;
  updatedAt: Date;
}

const onboardingSchema = new Schema<IOnboarding>(
  {
    companyId: { type: Schema.Types.ObjectId, ref: 'Company', required: true },
    accountId: { type: Schema.Types.ObjectId },
    status: { type: String, default: 'submitted' },
    steps: {
      step1: step1Schema,
      step2: step2Schema,
      step3: step3Schema,
      step4: step4Schema,
      step5: step5Schema,
      step6: step6Schema,
    },
    review: reviewSchema,
  },
  { timestamps: true }
);

onboardingSchema.index({ companyId: 1 });
onboardingSchema.index({ status: 1 });
onboardingSchema.index({ createdAt: -1 });

export const Onboarding: Model<IOnboarding> = mongoose.model<IOnboarding>('Onboarding', onboardingSchema);
