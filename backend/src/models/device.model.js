import mongoose from "mongoose";

const deviceSchema = new mongoose.Schema({
  farmId: { type: String, required: true, index: true },
  deviceId: { type: String, required: true, unique: true },
  source: { type: String, default: "simulator" },
  online: { type: Boolean, default: true },
  pumpOn: { type: Boolean, default: false },
  fanOn: { type: Boolean, default: false },
  pushTokens: { type: [String], default: [] },
  lastSeenAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
}, { timestamps: true });

export const Device = mongoose.models.Device || mongoose.model("Device", deviceSchema);
