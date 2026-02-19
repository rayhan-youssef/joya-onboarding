import mongoose, { Schema, Document, Model } from 'mongoose';

export type ActorType = 'client' | 'admin';

export interface IActivityLog extends Document {
  actorType: ActorType;
  actorId?: mongoose.Types.ObjectId;
  entityType: string;
  entityId: mongoose.Types.ObjectId;
  action: string;
  diff?: Record<string, unknown>;
  timestamp: Date;
}

const activityLogSchema = new Schema<IActivityLog>(
  {
    actorType: { type: String, required: true, enum: ['client', 'admin', 'system'] },
    actorId: { type: Schema.Types.ObjectId },
    entityType: { type: String, required: true },
    entityId: { type: Schema.Types.ObjectId, required: true },
    action: { type: String, required: true },
    diff: { type: Schema.Types.Mixed },
    timestamp: { type: Date, default: Date.now },
  },
  { timestamps: false }
);

activityLogSchema.index({ entityType: 1, entityId: 1 });
activityLogSchema.index({ actorId: 1, timestamp: -1 });
activityLogSchema.index({ timestamp: -1 });

export const ActivityLog: Model<IActivityLog> = mongoose.model<IActivityLog>('ActivityLog', activityLogSchema);
