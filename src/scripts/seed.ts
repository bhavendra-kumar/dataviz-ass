import mongoose from "mongoose";
import * as fs from "fs";
import * as path from "path";
import dotenv from "dotenv";
import DataRecord from "../models/DataRecord";

dotenv.config({ path: path.resolve(process.cwd(), ".env.local") });

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error("Please define the MONGODB_URI environment variable inside .env.local");
  process.exit(1);
}

const seedDatabase = async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("Connected to MongoDB for seeding.");

    const dataPath = path.resolve(process.cwd(), "jsondata.json");
    if (!fs.existsSync(dataPath)) {
      console.error(`Data file not found at ${dataPath}. Please ensure it exists.`);
      process.exit(1);
    }

    const fileContent = fs.readFileSync(dataPath, "utf-8");
    if (!fileContent.trim()) {
       console.error("jsondata.json is empty. Please populate it with an array of objects.");
       process.exit(1);
    }

    const jsonData = JSON.parse(fileContent);

    if (!Array.isArray(jsonData)) {
      console.error("The JSON data should be an array of objects.");
      process.exit(1);
    }

    console.log(`Read ${jsonData.length} records from jsondata.json.`);

    const uniqueRecordsMap = new Map();
    for (const record of jsonData) {

      const uniqueKey = JSON.stringify({
         title: record.title,
         insight: record.insight,
         topic: record.topic,
         sector: record.sector,
         region: record.region,
         country: record.country,
         added: record.added,
         published: record.published
      });
      uniqueRecordsMap.set(uniqueKey, record);
    }

    const uniqueRecords = Array.from(uniqueRecordsMap.values());
    console.log(`Found ${uniqueRecords.length} unique records after deduplication.`);

    await DataRecord.deleteMany({});
    console.log("Cleared existing records from the database.");

    await DataRecord.insertMany(uniqueRecords);
    console.log("Database seeded successfully!");

    process.exit(0);
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
};

seedDatabase();
