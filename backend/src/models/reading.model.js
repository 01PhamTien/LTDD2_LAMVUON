import mongoose from "mongoose";

const readingSchema = new mongoose.Schema({
  farmId: { type: String, required: true, index: true },
  deviceId: { type: String, required: true, index: true },
  source: { type: String, default: "simulator" },
  schemaVersion: { type: Number, default: 1 },
  temperature: Number,
  humidity: Number,
  soilMoisture: Number,
  gasLevel: Number,
  flameDetected: Boolean,
  motionDetected: Boolean,
  pumpOn: Boolean,
  fanOn: Boolean,
  recordedAt: { type: Date, default: Date.now, index: true },
  receivedAt: { type: Date, default: Date.now }
}, { timestamps: true });

readingSchema.index({ farmId: 1, recordedAt: -1 });
export const Reading = mongoose.models.Reading || mongoose.model("Reading", readingSchema);
