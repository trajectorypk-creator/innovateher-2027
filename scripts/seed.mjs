import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, '..', '.env.local') });
dotenv.config({ path: path.join(__dirname, '..', '.env') });

const { default: mongoose } = await import('mongoose');
const { default: bcrypt } = await import('bcryptjs');
const { default: Admin } = await import('../lib/models/Admin.js');
const { default: Settings } = await import('../lib/models/Settings.js');
const { DEFAULT_SETTINGS } = await import('../lib/constants.js');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/innovateher';
const email = (process.env.ADMIN_EMAIL || 'trajectory.pk@gmail.com').toLowerCase();
const password = process.env.ADMIN_PASSWORD || 'InnovateHER@2027';

async function main() {
  await mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 8000 });
  console.log('• Connected to', MONGODB_URI);

  const passwordHash = await bcrypt.hash(password, 10);
  await Admin.updateOne(
    { email },
    { $set: { email, passwordHash, name: 'Administrator', role: 'admin' } },
    { upsert: true }
  );
  console.log(`• Admin ready → ${email} / ${password}`);

  await Settings.updateOne(
    { key: 'global' },
    {
      $set: {
        bankDetails: DEFAULT_SETTINGS.bankDetails,
        competitions: DEFAULT_SETTINGS.competitions,
      },
      $setOnInsert: {
        key: 'global',
        venue: DEFAULT_SETTINGS.venue,
        registrationOpen: DEFAULT_SETTINGS.registrationOpen,
      },
    },
    { upsert: true }
  );
  console.log('• Settings initialised / payment details + competitions updated');

  await mongoose.disconnect();
  console.log('✔ Seed complete');
}

main().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
