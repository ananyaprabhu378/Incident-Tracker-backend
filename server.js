// backend/server.js
const express = require("express");
const cors = require("cors");
require("dotenv").config();
const connectDB = require("./db");
const Incident = require("./models/Incident");

const app = express();
app.use(cors());
app.use(express.json());

// ---------------- ROUTES ----------------

// GET all incidents
app.get("/api/incidents", async (req, res) => {
  try {
    // newest first
    const all = await Incident.find().sort({ createdAt: -1 }).lean();
    res.json(all);
  } catch (err) {
    console.error("GET /incidents error:", err);
    res.status(500).json({ message: "Failed to fetch incidents" });
  }
});

// CREATE incident
app.post("/api/incidents", async (req, res) => {
  try {
    const body = req.body || {};

    const id = body.id || Date.now();

    const incident = await Incident.create({
      id,
      title: body.title || "",
      category: body.category || "Other",
      description: body.description || "",
      hostel: body.hostel || "",
      room: body.room || "",
      location: body.location || "",
      imageUrl: body.imageUrl || "",
      priority: body.priority || "Medium",
      status: body.status || "New",
      reporterEmail: body.reporterEmail || "anonymous",
      createdAt: body.createdAt || new Date().toISOString(),
      assignedTo: body.assignedTo || null,
      assignedName: body.assignedName || null,
      assignedAt: body.assignedAt || null,
      startedAt: body.startedAt || null,
      resolvedAt: body.resolvedAt || null,
      latitude: body.latitude ?? null,
      longitude: body.longitude ?? null,
    });

    res.status(201).json(incident);
  } catch (err) {
    console.error("POST /incidents error:", err);
    res.status(500).json({ message: "Failed to create incident" });
  }
});

// UPDATE incident (partial) by our custom id
app.patch("/api/incidents/:id", async (req, res) => {
  try {
    const idParam = req.params.id;
    const idNum = Number(idParam);

    const updated = await Incident.findOneAndUpdate(
      { id: isNaN(idNum) ? idParam : idNum },
      { $set: req.body },
      { new: true }
    ).lean();

    if (!updated) {
      return res.status(404).json({ message: "Incident not found" });
    }

    res.json(updated);
  } catch (err) {
    console.error("PATCH /incidents error:", err);
    res.status(500).json({ message: "Failed to update incident" });
  }
});

// --------------- START SERVER ---------------

const PORT = process.env.PORT || 4000;

async function start() {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`✅ Backend listening on port ${PORT}`);
  });
}

start().catch((err) => {
  console.error("Failed to start server:", err);
});
