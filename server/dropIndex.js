import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

const run = async () => {
  console.log('🔗 MONGO_URL =', process.env.MONGO_URL);

  try {
    await mongoose.connect(process.env.MONGO_URL);
    await mongoose.connection.db.collection('users').dropIndex('userName_1');
    console.log('✅ Index dropped!');
    process.exit();
  } catch (err) {
    console.error('❌ Error:', err.message);
    process.exit(1);
  }
};

run();
