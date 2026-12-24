/* ═══════════════════════════════════════════════════════════════════════
   ALFA SSC — FIREBASE CLOUD CONFIGURATION
   -----------------------------------------------------------------------
   Paste your Firebase Web App credentials from:
   Firebase Console → Project Settings → General → Your apps → Web app
   See FIREBASE_SETUP.md for a 5-minute step-by-step setup guide.
═══════════════════════════════════════════════════════════════════════ */
(function (global) {
    'use strict';

    global.ALFA_FIREBASE_CONFIG = {
        apiKey: 'YOUR_FIREBASE_API_KEY',
        authDomain: 'YOUR_PROJECT_ID.firebaseapp.com',
        projectId: 'YOUR_PROJECT_ID',
        storageBucket: 'YOUR_PROJECT_ID.firebasestorage.app',
        messagingSenderId: '482941778795',
        appId: 'YOUR_FIREBASE_APP_ID'
    };

    // Authorized Admin emails allowed to sign into admin.html
    // Make sure the same email(s) are also allowed in firestore.rules
    global.ALFA_ADMIN_EMAILS = [
        'alfassc.official@gmail.com'
    ];

    global.isAlfaFirebaseConfigured = function () {
        const c = global.ALFA_FIREBASE_CONFIG || {};
        return Boolean(
            c.apiKey &&
            c.projectId &&
            !String(c.apiKey).startsWith('YOUR_') &&
            !String(c.projectId).startsWith('YOUR_')
        );
    };
})(window);
