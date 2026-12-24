# Alfa SSC — Firebase Cloud Admin Setup Guide (5 Minutes)

Aapka **Cloud Admin Panel (`admin.html`)** aur saare student pages (`index.html`, `tests.html`, `test1.html`, `generator.html`, `partner.html`) Firebase ke liye ready hain.

Abhi bina keys paste kiye bhi aap `admin.html` ko **Local Preview Mode** me kholkar test kar sakte hain. Live cloud sync on karne ke liye neeche diye 5 steps follow karein:

---

## Step 1: Firebase Project Banayein
1. https://console.firebase.google.com/ par jaayein aur apni Google ID se sign in karein.
2. **Add project** click karein → naam dein `alfa-ssc` → Create Project.

## Step 2: Web App Register Karein & Keys Copy Karein
1. Project overview me **Web (`</>`)** icon par click karein → App nickname: `Alfa SSC Web` → Register app.
2. Wahan aapko `firebaseConfig` milega (`apiKey`, `authDomain`, `projectId`, `storageBucket`, `messagingSenderId`, `appId`).
3. Project folder me **`firebase-config.js`** open karein aur `ALFA_FIREBASE_CONFIG` me wahi values paste kar dein.
4. `ALFA_ADMIN_EMAILS` array me apni **Admin Email ID** daal dein (e.g. `['yourname@gmail.com']`).

## Step 3: Authentication On Karein
1. Firebase Console → **Build → Authentication → Get Started**.
2. **Sign-in method** tab me:
   - **Email/Password** enable karein.
   - **Google** enable karein (Support email select karein → Save).
3. **Users** tab me → **Add user** click karke apna Admin Email & Password create kar lein (ya Google Sign-In use karein).
4. **Settings → Authorized domains** me apna live domain add kar dein (e.g. `your-site.netlify.app` ya `localhost`).

## Step 4: Firestore Database & Security Rules Lagayein
1. Firebase Console → **Build → Firestore Database → Create database**.
2. Location select karein: **`asia-south1` (Mumbai)** (India ke students ke liye sabse fast!).
3. **Start in production mode** choose karein → Create.
4. Ab **Rules** tab open karein:
   - Project folder me **`firestore.rules`** file open karein.
   - Line 8 par `'alfassc.official@gmail.com'` ki jagah apni **Admin Email ID** likh dein.
   - Pura rules code copy karke Firebase Console ke Rules editor me paste karein aur **Publish** daba dein.

## Step 5: First-Time Seed & Go Live!
1. Browser me **`admin.html`** open karein aur apni Admin Email/Google se login karein.
2. Topbar me green badge dikhega: **● Live Firebase Cloud**.
3. **Overview** tab me dono buttons ek baar click karein:
   - **Seed 80 Default Questions** (saare 80 bilingual questions Firestore me upload ho jayenge)
   - **Seed 16 Default Mock Tests** (saare 16 SSC mocks live ho jayenge)

Bas! Ab aap `admin.html` se jo bhi naya question, bulk CSV/JSON, mock test, announcement, ya PRO Pass update karenge, wo **turant sabhi students ke app/browser me live ho jayega**.
