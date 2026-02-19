import mongoose, { Schema, Document, Model } from 'mongoose';

/**
 * File = metadata only. The actual file is stored in MongoDB (GridFS).
 * We keep: kind, size, storage key (GridFS file id), hash for integrity.
 */
export type FileKind =
  | 'RNE'                    // RNE
  | 'TRADE_REGISTER'        // registre de commerce
  | 'ID_CARD_FRONT'         // CIN recto
  | 'ID_CARD_BACK'          // CIN verso
  | 'STEG_BILL'             // facture STEG
  | 'ROOF_USAGE_PROOF'      // preuve propriété / droit d'usage toiture
  | 'ROOF_PHOTO'            // photo toiture
  | 'METER_PHOTO'           // photo compteur / tableau électrique
  | 'BALANCE_SHEET'         // bilan
  | 'TAX_DECLARATION'       // déclaration fiscale
  | 'BANK_STATEMENT'         // extrait bancaire
  | 'RIB';                  // RIB

export interface IFile extends Document {
  applicationId: mongoose.Types.ObjectId;
  kind: FileKind;
  originalName: string;
  mimeType: string;
  size: number;
  storage: {
    provider: 'gridfs';
    key: string; // GridFS file _id (as string)
  };
  createdAt: Date;
}

const fileSchema = new Schema<IFile>(
  {
    applicationId: { type: Schema.Types.ObjectId, ref: 'Onboarding', required: true },
    kind: { type: String, required: true },
    originalName: { type: String, required: true },
    mimeType: { type: String, required: true },
    size: { type: Number, required: true },
    storage: {
      provider: { type: String, enum: ['gridfs'], default: 'gridfs' },
      key: { type: String, required: true },
    },
  },
  { timestamps: true }
);

fileSchema.index({ applicationId: 1 });

export const File: Model<IFile> = mongoose.model<IFile>('File', fileSchema);
