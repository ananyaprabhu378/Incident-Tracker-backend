// backend/models/Incident.js
const mongoose = require("mongoose");

const IncidentSchema = new mongoose.Schema({
  // custom numeric id so frontend can still use "id"
  id: { type: Number, required: true, unique: true },

  title: { type: String, required: true },
  category: { type: String, default: "Other" },
  description: { type: String, default: "" },

  hostel: { type: String, default: "" },
  room: { type: String, default: "" },
  location: { type: String, default: "" },

  imageUrl: { type: String, default: "" },

  priority: { type: String, default: "Medium" },
  status: { type: String, default: "New" },

  reporterEmail: { type: String, default: "anonymous" },

  createdAt: { type: String }, // ISO string from frontend
  assignedTo: { type: String, default: null },
  assignedName: { type: String, default: null },
  assignedAt: { type: String, default: null },
  startedAt: { type: String, default: null },
  resolvedAt: { type: String, default: null },

  latitude: { type: Number, default: null },
  longitude: { type: Number, default: null },
});

// Mongo will automatically add _id too
module.exports = mongoose.model("Incident", IncidentSchema);
