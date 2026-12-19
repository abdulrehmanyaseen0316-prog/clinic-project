// Use: node makeAdmin.js user@email.com
const admin = require("firebase-admin");
admin.initializeApp({ credential: admin.credential.cert(require("./serviceAccountKey.json")) });
(async () => {
  const u = await admin.auth().getUserByEmail(process.argv[2]);
  await admin.auth().setCustomUserClaims(u.uid, { admin: true });
  await admin.firestore().doc(`users/${u.uid}`).set({ role: "admin" }, { merge: true });
  console.log("Administrator privileges granted to:", u.email); process.exit();
})();
