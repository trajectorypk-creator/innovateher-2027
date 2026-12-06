import mongoose from 'mongoose';
import { DEFAULT_SETTINGS } from '../constants.js';

const CompetitionFeeSchema = new mongoose.Schema(
  {
    id: String,
    name: String,
    fee: Number,
    minTeam: Number,
    maxTeam: Number,
  },
  { _id: false }
);

const SettingsSchema = new mongoose.Schema(
  {
    key: { type: String, default: 'global', unique: true },
    venue: { type: String, default: DEFAULT_SETTINGS.venue },
    registrationOpen: { type: Boolean, default: true },
    bankDetails: {
      bankName: { type: String, default: DEFAULT_SETTINGS.bankDetails.bankName },
      accountTitle: { type: String, default: DEFAULT_SETTINGS.bankDetails.accountTitle },
      accountNumber: { type: String, default: DEFAULT_SETTINGS.bankDetails.accountNumber },
      iban: { type: String, default: DEFAULT_SETTINGS.bankDetails.iban },
      easypaisaName: { type: String, default: DEFAULT_SETTINGS.bankDetails.easypaisaName },
      easypaisa: { type: String, default: DEFAULT_SETTINGS.bankDetails.easypaisa },
    },
    competitions: { type: [CompetitionFeeSchema], default: DEFAULT_SETTINGS.competitions },
  },
  { timestamps: true }
);

export default mongoose.models.Settings || mongoose.model('Settings', SettingsSchema);
