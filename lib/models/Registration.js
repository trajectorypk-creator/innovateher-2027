import mongoose from 'mongoose';

const MemberSchema = new mongoose.Schema(
  {
    name: { type: String, trim: true, default: '' },
    email: { type: String, trim: true, lowercase: true, default: '' },
    phone: { type: String, trim: true, default: '' },
    educationLevel: { type: String, trim: true, default: '' },
    institution: { type: String, trim: true, default: '' },
    degreeClass: { type: String, trim: true, default: '' },
  },
  { _id: false }
);

const RegistrationSchema = new mongoose.Schema(
  {
    regId: { type: String, required: true, unique: true, index: true },
    category: { type: String, enum: ['junior', 'senior'], required: true },
    competition: { type: String, required: true, index: true },
    competitionName: { type: String, required: true },
    teamType: { type: String, enum: ['individual', 'team'], default: 'individual' },
    teamSize: { type: Number, default: 1, min: 1 },
    lead: {
      fullName: { type: String, required: true, trim: true },
      phone: { type: String, required: true, trim: true },
      email: { type: String, required: true, trim: true, lowercase: true },
      cnic: { type: String, default: '', trim: true },
      institution: { type: String, required: true, trim: true },
      educationLevel: { type: String, required: true, trim: true },
    },
    members: { type: [MemberSchema], default: [] },
    feePerParticipant: { type: Number, required: true, min: 0 },
    totalFee: { type: Number, required: true, min: 0 },
    payment: {
      screenshot: { type: String, default: '' },
      transactionId: { type: String, trim: true, default: '' },
      referralCode: { type: String, trim: true, default: '' },
    },
    paymentStatus: {
      type: String,
      enum: ['pending', 'verified', 'rejected'],
      default: 'pending',
      index: true,
    },
    notes: { type: String, default: '' },
    approvalEmailSent: { type: Boolean, default: false },
    approvalEmailSentAt: { type: Date, default: null },
  },
  { timestamps: true }
);

RegistrationSchema.index({ 'lead.fullName': 'text', 'lead.email': 'text', 'lead.institution': 'text', regId: 'text' });

export default mongoose.models.Registration ||
  mongoose.model('Registration', RegistrationSchema);
