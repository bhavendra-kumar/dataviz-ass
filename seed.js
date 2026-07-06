/* eslint-disable */
const mongoose = require('mongoose');
const fs = require('fs');

async function seed() {
  require('dotenv').config({ path: '.env.local' });
  const MONGODB_URI = process.env.MONGODB_URI;
  if (!MONGODB_URI) {
    console.error('No MONGODB_URI found in .env.local');
    process.exit(1);
  }

  await mongoose.connect(MONGODB_URI);
  console.log('Connected to MongoDB');

  const data = JSON.parse(fs.readFileSync('jsondata.json', 'utf-8'));
  

  const collection = mongoose.connection.collection('datarecords');
  try {
    await collection.deleteMany({});
    console.log('Cleared existing data');
  } catch (e) {
    console.log('Collection might not exist yet, skipping delete');
  }

  await collection.insertMany(data);
  console.log(`Successfully seeded ${data.length} records!`);

  await mongoose.disconnect();
}

seed().catch(console.error);
