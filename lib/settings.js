import { connectDB } from './mongodb.js';
import Settings from './models/Settings.js';
import { DEFAULT_SETTINGS } from './constants.js';

/** Fetch (or lazily create) the singleton settings document. */
export async function getSettings() {
  await connectDB();
  let doc = await Settings.findOne({ key: 'global' }).lean();
  if (!doc) {
    const created = await Settings.create({ key: 'global', ...DEFAULT_SETTINGS });
    doc = created.toObject();
  }
  return doc;
}
