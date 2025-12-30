// Test MongoDB Connection
const mongoose = require('mongoose');
require('dotenv').config({ path: '.env.local' });

const MONGODB_URI = process.env.MONGODB_URI;

console.log('\n🔍 Testing MongoDB Connection...\n');
console.log('Connection String:', MONGODB_URI?.replace(/\/\/.*:.*@/, '//<credentials>@') || 'NOT SET');

mongoose.connect(MONGODB_URI)
  .then(() => {
    console.log('\n✅ MongoDB Connected Successfully!\n');
    console.log('Database:', mongoose.connection.name);
    console.log('Host:', mongoose.connection.host);
    mongoose.connection.close();
    process.exit(0);
  })
  .catch((err) => {
    console.log('\n❌ MongoDB Connection Failed!\n');
    console.error('Error:', err.message);
    console.log('\n💡 Solutions:');
    console.log('  1. Make sure MongoDB is running (if local)');
    console.log('  2. Check your connection string in .env.local');
    console.log('  3. If using Atlas, check username/password');
    console.log('  4. If using Atlas, whitelist your IP address\n');
    process.exit(1);
  });
