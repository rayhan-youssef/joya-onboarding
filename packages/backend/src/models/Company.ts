import mongoose, { Schema, Document, Model } from 'mongoose';

export interface ICompany extends Document {
  legalName: string;
  taxId: string;
  businessSector: string;
  headquartersAddress?: string;
  governorate?: string;
  createdAt: Date;
  updatedAt: Date;
}

const companySchema = new Schema<ICompany>(
  {
    legalName: { type: String, required: true },
    taxId: { type: String, required: true, unique: true },
    businessSector: { type: String, required: true },
    headquartersAddress: { type: String },
    governorate: { type: String },
  },
  { timestamps: true }
);

export const Company: Model<ICompany> = mongoose.model<ICompany>('Company', companySchema);
