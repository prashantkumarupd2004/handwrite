// Seeder script to create admin and demo accounts
// Run: node scripts/seed.js

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config({ path: '.env.local' });

const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/handywrite';

const UserSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  role: String,
  phone: String,
}, { timestamps: true });

const User = mongoose.models.User || mongoose.model('User', UserSchema);

const seed = [
  { name: 'HandyWrite Admin', email: 'admin@handywrite.com', password: 'admin@123', role: 'admin', phone: '+91 9999999999' },
  { name: 'Ravi (Writer)', email: 'ravi@handywrite.com', password: 'worker@123', role: 'worker', phone: '+91 8888888888' },
  { name: 'Priya Student', email: 'priya@student.com', password: 'student@123', role: 'student', phone: '+91 7777777777' },
];

async function run() {
  await mongoose.connect(uri);
  console.log('✅ Connected to MongoDB');

  for (const s of seed) {
    const existing = await User.findOne({ email: s.email });
    if (existing) {
      console.log(`⏭️  Skipping ${s.email} (already exists)`);
      continue;
    }
    const hashed = await bcrypt.hash(s.password, 12);
    await User.create({ ...s, password: hashed });
    console.log(`✅ Created ${s.role}: ${s.email} / ${s.password}`);
  }

  await mongoose.disconnect();
  console.log('\n🎉 Seeding complete! You can now login at http://localhost:3000/login');
}

run().catch(console.error);
