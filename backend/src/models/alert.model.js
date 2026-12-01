import mongoose from "mongoose";

const alertSchema = new mongoose.Schema({
  farmId: { type: String, required: true, index: true },
  deviceId: { type: String, required: true, index: true },
  type: { type: String, required: true, index: true },
  severity: { type: String, enum: ["info", "warning", "critical"], default: "warning" },
  title: { type: String, required: true },
  message: { type: String, required: true },
  status: { type: String, enum: ["open", "acknowledged"], default: "open", index: true },
  createdAt: { type: Date, default: Date.now, index: true },
  acknowledgedAt: Date
}, { timestamps: true });

alertSchema.index({ farmId: 1, status: 1, createdAt: -1 });
export const Alert = mongoose.models.Alert || mongoose.model("Alert", alertSchema);
