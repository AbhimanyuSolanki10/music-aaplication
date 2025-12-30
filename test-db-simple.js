// Simple MongoDB Connection Test
const mongoose = require('mongoose');

const MONGODB_URI = 'mongodb://127.0.0.1:27017/music-app';

console.log('\n🔍 Testing MongoDB Connection...');
console.log('Connecting to:', MONGODB_URI);

mongoose.connect(MONGODB_URI)
  .then(() => {
    console.log('\n✅ MongoDB Connected Successfully!\n');
    console.log('Database:', mongoose.connection.name);
    console.log('Host:', mongoose.connection.host);
    console.log('\n🎉 Your MongoDB is working! Now restart your Next.js app.\n');
    mongoose.connection.close();
    process.exit(0);
  })
  .catch((err) => {
    console.log('\n❌ MongoDB Connection Failed!\n');
    console.error('Error:', err.message);
    process.exit(1);
  });
