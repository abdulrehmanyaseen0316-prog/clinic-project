require("dotenv").config();
const fs = require("fs"), path = require("path");
const express = require("express"), cors = require("cors"), admin = require("firebase-admin");
const serviceAccountPath = path.join(__dirname, "serviceAccountKey.json");
const serviceAccount = process.env.FIREBASE_SERVICE_ACCOUNT
  ? JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT)
  : fs.existsSync(serviceAccountPath) ? require(serviceAccountPath) : null;
if (serviceAccount) admin.initializeApp({ credential: admin.credential.cert(serviceAccount) });
const app = express();
app.use(cors({ origin: process.env.CLIENT_URL || "*" }));
app.use(express.json());

const auth = async (req, res, next) => {
  if (!admin.apps.length) return res.status(503).json({ error: "Firebase Admin credentials are not configured." });
  try {
    const token = (req.headers.authorization || "").replace("Bearer ", "");
    req.user = await admin.auth().verifyIdToken(token);
    next();
  } catch { res.status(401).json({ error: "Authentication required." }); }
};

app.get("/api/health", (req, res) => res.json({ status: "ok", firebaseConfigured: !!admin.apps.length }));

// Return booked slots for a doctor on a specific date.
app.get("/api/slots", async (req, res) => {
  if (!admin.apps.length) return res.status(503).json({ error: "Firebase Admin credentials are not configured." });
  const db = admin.firestore();
  const { doctorId, date } = req.query;
  const s = await db.collection("appointments").where("doctorId", "==", doctorId).where("date", "==", date).get();
  res.json(s.docs.map(d => d.data()).filter(a => !["rejected", "cancelled"].includes(a.status)).map(a => a.time));
});

// Create an appointment without allowing double-booking.
app.post("/api/book", auth, async (req, res) => {
  const { doctorId, date, time, reason } = req.body;
  if (!doctorId || !date || !time) return res.status(400).json({ error: "Required booking information is missing." });
  try {
    const db = admin.firestore();
    const doc = await db.doc(`doctors/${doctorId}`).get();
    if (!doc.exists) return res.status(404).json({ error: "Doctor not found." });
    const u = await db.doc(`users/${req.user.uid}`).get();
    const ref = db.collection("appointments").doc();
    await db.runTransaction(async t => {
      const q = await t.get(db.collection("appointments").where("doctorId", "==", doctorId).where("date", "==", date));
      if (q.docs.some(d => d.data().time === time && !["rejected", "cancelled"].includes(d.data().status)))
        throw new Error("This time slot is already booked.");
      t.set(ref, {
        patientId: req.user.uid, patientName: u.exists ? u.data().name : req.user.email,
        patientPhone: u.exists ? u.data().phone || "" : "",
        doctorId, doctorName: doc.data().name, specialty: doc.data().specialty,
        date, time, reason: reason || "", status: "pending",
        createdAt: admin.firestore.FieldValue.serverTimestamp(),
      });
    });
    res.json({ id: ref.id });
  } catch (e) { res.status(409).json({ error: e.message }); }
});

if (require.main === module) app.listen(process.env.PORT || 5000, () => console.log("Server is running."));

module.exports = app;
