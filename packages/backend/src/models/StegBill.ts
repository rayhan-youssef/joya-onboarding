import mongoose, { Schema, Document, Model } from 'mongoose';

/**
 * One parsed STEG invoice.
 */
export interface IStegBill extends Document {
  applicationId: mongoose.Types.ObjectId;   // identifiant de la demande
  fileId: mongoose.Types.ObjectId;          // identifiant du fichier source
  billingPeriodStart: Date;                 // début période facturation
  billingPeriodEnd: Date;                   // fin période facturation
  consumptionKwh: number;                   // consommation (kWh)
  amountTnd: number;                        // montant total (TND)
  contractedPowerKva: number;               // puissance souscrite (kVA)
  tariff: string;                           // type tarif (BT / MT / HT)
  meterNumber: string;                      // numéro de compteur
  reference: string;                        // référence facture
  extractionConfidence: number;             // confiance extraction
  extractedAt: Date;                        // date d'extraction
  createdAt: Date;
}

const stegBillSchema = new Schema<IStegBill>(
  {
    applicationId: { type: Schema.Types.ObjectId, ref: 'Onboarding', required: true },
    fileId: { type: Schema.Types.ObjectId, ref: 'File', required: true },
    billingPeriodStart: { type: Date, required: true },
    billingPeriodEnd: { type: Date, required: true },
    consumptionKwh: { type: Number, required: true },
    amountTnd: { type: Number, required: true },
    contractedPowerKva: { type: Number, required: true },
    tariff: { type: String, required: true },
    meterNumber: { type: String, required: true },
    reference: { type: String, required: true },
    extractionConfidence: { type: Number, required: true },
    extractedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

stegBillSchema.index({ applicationId: 1 });

export const StegBill: Model<IStegBill> = mongoose.model<IStegBill>('StegBill', stegBillSchema);
