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

## 4. Admin banana
1. Website par normal signup karein
2. `cd server && node makeAdmin.js apna@email.com`
3. Logout/login karein -> Navbar mein "Admin" link aa jayega
4. Admin -> Doctors -> "Sample doctors add karein" dabayein

## Security
`.env` aur `serviceAccountKey.json` kabhi GitHub par push na karein (.gitignore mein hain).
