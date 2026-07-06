import mongoose, { Schema, Document, Model } from "mongoose";

export interface IDataRecord extends Document {
  end_year: string | number;
  intensity: number;
  sector: string;
  topic: string;
  insight: string;
  url: string;
  region: string;
  start_year: string | number;
  impact: string;
  added: string;
  published: string;
  country: string;
  relevance: number;
  pestle: string;
  source: string;
  title: string;
  likelihood: number;
  city: string;
}

const DataRecordSchema: Schema<IDataRecord> = new Schema(
  {
    end_year: { type: Schema.Types.Mixed, default: "" },
    intensity: { type: Number, default: 0 },
    sector: { type: String, default: "" },
    topic: { type: String, default: "" },
    insight: { type: String, default: "" },
    url: { type: String, default: "" },
    region: { type: String, default: "" },
    start_year: { type: Schema.Types.Mixed, default: "" },
    impact: { type: String, default: "" },
    added: { type: String, default: "" },
    published: { type: String, default: "" },
    country: { type: String, default: "" },
    relevance: { type: Number, default: 0 },
    pestle: { type: String, default: "" },
    source: { type: String, default: "" },
    title: { type: String, default: "" },
    likelihood: { type: Number, default: 0 },
    city: { type: String, default: "" },
  },
  {
    timestamps: true,
  }
);

DataRecordSchema.index({
  title: "text",
  insight: "text",
  topic: "text",
  country: "text",
  sector: "text",
  region: "text",
  source: "text",

  city: "text"
});

DataRecordSchema.index({ topic: 1 });
DataRecordSchema.index({ sector: 1 });
DataRecordSchema.index({ region: 1 });
DataRecordSchema.index({ country: 1 });
DataRecordSchema.index({ pestle: 1 });
DataRecordSchema.index({ source: 1 });

const DataRecord: Model<IDataRecord> =
  mongoose.models.DataRecord || mongoose.model<IDataRecord>("DataRecord", DataRecordSchema);

export default DataRecord;
