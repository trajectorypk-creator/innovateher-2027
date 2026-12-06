import mongoose from 'mongoose';

const VolunteerSchema = new mongoose.Schema(
  {
    volId: { type: String, required: true, unique: true, index: true },
    fullName: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String, required: true, trim: true },
    cnic: { type: String, trim: true, default: '' },
    institution: { type: String, trim: true, default: '' },
    educationLevel: { type: String, trim: true, default: '' },
    city: { type: String, trim: true, default: '' },
    role: { type: String, enum: ['volunteer', 'ambassador'], default: 'volunteer' },
    motivation: { type: String, trim: true, default: '' },
    status: {
      type: String,
      enum: ['pending', 'approved', 'rejected'],
      default: 'pending',
      index: true,
    },
  },
  { timestamps: true }
);

export default mongoose.models.Volunteer || mongoose.model('Volunteer', VolunteerSchema);
