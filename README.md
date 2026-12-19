# Clinic Appointment Booking (React + Node + Firebase)

## 1. Firebase Console
- Authentication -> Sign-in method -> Email/Password ON
- Firestore Database banayein, phir Rules mein `firestore.rules` paste karke Publish karein
- Project settings -> Service accounts -> "Generate new private key" -> file ko `server/serviceAccountKey.json` naam se rakhein

## 2. Server
```
cd server
npm install
cp .env.example .env
npm start            # http://localhost:5000
```

## 3. Client
```
cd client
npm install
cp .env.example .env   # apni Firebase values bharein
npm run dev            # http://localhost:5173
```

## Deploying to Vercel
Create two Vercel projects from this repository:

1. **Backend:** Set the Root Directory to `server`. Add `FIREBASE_SERVICE_ACCOUNT` as an environment variable containing the complete service-account JSON, and set `CLIENT_URL` to the deployed frontend URL.
2. **Frontend:** Set the Root Directory to `client`. Add the Firebase web configuration variables from `client/.env.example`, and set `VITE_API_URL` to the deployed backend URL.
3. Add the deployed frontend domain to Firebase Authentication's authorized domains.

Do not commit the service-account JSON or paste it into source files. Add it directly to the backend project's Vercel environment variables.

## 4. Admin banana
1. Website par normal signup karein
2. `cd server && node makeAdmin.js apna@email.com`
3. Logout/login karein -> Navbar mein "Admin" link aa jayega
4. Admin -> Doctors -> "Sample doctors add karein" dabayein

## Security
`.env` aur `serviceAccountKey.json` kabhi GitHub par push na karein (.gitignore mein hain).
