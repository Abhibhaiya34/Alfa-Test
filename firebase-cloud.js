/* ═══════════════════════════════════════════════════════════════════════
   ALFA SSC — FIREBASE CLOUD & OFFLINE CACHE LAYER (ALFA_CLOUD)
   -----------------------------------------------------------------------
   Bridges Firebase Auth + Firestore with localStorage offline caching.
   - When firebase-config.js has real keys & browser is online: Live Cloud
   - When keys aren't set yet or browser is offline: Seamless Local Cache
═══════════════════════════════════════════════════════════════════════ */
(function (global) {
    'use strict';

    const CACHE_KEYS = {
        QUESTIONS: 'alfa_cloud_questions_cache',
        TESTS: 'alfa_cloud_tests_cache',
        ANNOUNCEMENTS: 'alfa_cloud_announcements_cache',
        REPORTS: 'alfa_reported_questions',
        PARTNERS: 'alfa_partner_applications',
        USERS: 'alfa_cloud_users_cache'
    };

    const DEFAULT_MOCK_TESTS = [
        { id: 'ssc_cgl_t1_fresh_full_1', folder: 'exams', cat: 'cgl', exam: 'SSC CGL', title: 'SSC CGL Tier-1 Full Mock Test 1', qsLabel: '40 Qs', timeMinutes: 30, posMarks: 2.0, negMarks: 0.5, isMtsPattern: false, sections: ['Reasoning', 'General Awareness', 'Quantitative Aptitude', 'English'], perSectionCount: 10, difficulty: 'TCS Exam Balanced', source: 'PYQ + Fresh Mixed', fixedQuestionIds: [], status: 'published', order: 1 },
        { id: 'ssc_cgl_t1_fresh_full_2', folder: 'exams', cat: 'cgl', exam: 'SSC CGL', title: 'SSC CGL Tier-1 Fresh Test 2 (Full Mock)', qsLabel: '40 Qs', timeMinutes: 30, posMarks: 2.0, negMarks: 0.5, isMtsPattern: false, sections: ['Reasoning', 'General Awareness', 'Quantitative Aptitude', 'English'], perSectionCount: 10, difficulty: 'TCS Exam Balanced', source: 'PYQ + Fresh Mixed', fixedQuestionIds: [], status: 'published', order: 2 },
        { id: 'ssc_chsl_t1_fresh_full_1', folder: 'exams', cat: 'chsl', exam: 'SSC CHSL', title: 'SSC CHSL Tier-1 Full Mock Test 1', qsLabel: '40 Qs', timeMinutes: 30, posMarks: 2.0, negMarks: 0.5, isMtsPattern: false, sections: ['Reasoning', 'General Awareness', 'Quantitative Aptitude', 'English'], perSectionCount: 10, difficulty: 'TCS Exam Balanced', source: 'PYQ + Fresh Mixed', fixedQuestionIds: [], status: 'published', order: 3 },
        { id: 'ssc_chsl_t1_fresh_full_2', folder: 'exams', cat: 'chsl', exam: 'SSC CHSL', title: 'SSC CHSL Tier-1 Fresh Test 2 (Full Mock)', qsLabel: '40 Qs', timeMinutes: 30, posMarks: 2.0, negMarks: 0.5, isMtsPattern: false, sections: ['Reasoning', 'General Awareness', 'Quantitative Aptitude', 'English'], perSectionCount: 10, difficulty: 'TCS Exam Balanced', source: 'PYQ + Fresh Mixed', fixedQuestionIds: [], status: 'published', order: 4 },
        { id: 'ssc_cpo_t1_fresh_full_1', folder: 'exams', cat: 'cpo', exam: 'SSC CPO', title: 'SSC CPO Tier-1 Full Mock Test 1', qsLabel: '60 Qs', timeMinutes: 45, posMarks: 1.0, negMarks: 0.25, isMtsPattern: false, sections: ['Reasoning', 'General Awareness', 'Quantitative Aptitude', 'English'], perSectionCount: 15, difficulty: 'TCS Exam Balanced', source: 'PYQ + Fresh Mixed', fixedQuestionIds: [], status: 'published', order: 5 },
        { id: 'ssc_cpo_t1_fresh_full_2', folder: 'exams', cat: 'cpo', exam: 'SSC CPO', title: 'SSC CPO Tier-1 Full Mock Test 2', qsLabel: '60 Qs', timeMinutes: 45, posMarks: 1.0, negMarks: 0.25, isMtsPattern: false, sections: ['Reasoning', 'General Awareness', 'Quantitative Aptitude', 'English'], perSectionCount: 15, difficulty: 'TCS Exam Balanced', source: 'PYQ + Fresh Mixed', fixedQuestionIds: [], status: 'published', order: 6 },
        { id: 'ssc_mts_t1_fresh_full_1', folder: 'exams', cat: 'mts', exam: 'SSC MTS', title: 'SSC MTS Full Mock Test 1', qsLabel: '40 Qs', timeMinutes: 40, posMarks: 3.0, negMarks: 1.0, isMtsPattern: true, sections: ['Reasoning', 'General Awareness', 'Quantitative Aptitude', 'English'], perSectionCount: 10, difficulty: 'TCS Exam Balanced', source: 'PYQ + Fresh Mixed', fixedQuestionIds: [], status: 'published', order: 7 },
        { id: 'ssc_mts_t1_fresh_full_2', folder: 'exams', cat: 'mts', exam: 'SSC MTS', title: 'SSC MTS Full Mock Test 2', qsLabel: '40 Qs', timeMinutes: 40, posMarks: 3.0, negMarks: 1.0, isMtsPattern: true, sections: ['Reasoning', 'General Awareness', 'Quantitative Aptitude', 'English'], perSectionCount: 10, difficulty: 'TCS Exam Balanced', source: 'PYQ + Fresh Mixed', fixedQuestionIds: [], status: 'published', order: 8 },
        { id: 'mission_merit_t1_full', folder: 'special', cat: 'merit', exam: 'Mission Merit', title: 'Mission Merit: Full Mock - Test 01', qsLabel: '48 Qs', timeMinutes: 35, posMarks: 2.0, negMarks: 0.5, isMtsPattern: false, sections: ['Reasoning', 'General Awareness', 'Quantitative Aptitude', 'English'], perSectionCount: 12, difficulty: 'Moderate to Hard', source: 'PYQ + Fresh Mixed', fixedQuestionIds: [], status: 'published', order: 9 },
        { id: 'mission_merit_t2_full', folder: 'special', cat: 'merit', exam: 'Mission Merit', title: 'Mission Merit: Full Mock - Test 02', qsLabel: '48 Qs', timeMinutes: 35, posMarks: 2.0, negMarks: 0.5, isMtsPattern: false, sections: ['Reasoning', 'General Awareness', 'Quantitative Aptitude', 'English'], perSectionCount: 12, difficulty: 'Moderate to Hard', source: 'PYQ + Fresh Mixed', fixedQuestionIds: [], status: 'published', order: 10 },
        { id: 'mission_merit_super30_1', folder: 'special', cat: 'super30', exam: 'Mission Merit', title: 'Alfa Rankers Super Set 01 (Hard)', qsLabel: '48 Qs', timeMinutes: 35, posMarks: 2.0, negMarks: 0.5, isMtsPattern: false, sections: ['Reasoning', 'General Awareness', 'Quantitative Aptitude', 'English'], perSectionCount: 12, difficulty: 'Moderate to Hard', source: 'PYQ + Fresh Mixed', fixedQuestionIds: [], status: 'published', order: 11 },
        { id: 'mission_merit_super30_2', folder: 'special', cat: 'super30', exam: 'Mission Merit', title: 'Alfa Rankers Super Set 02 (Hard)', qsLabel: '48 Qs', timeMinutes: 35, posMarks: 2.0, negMarks: 0.5, isMtsPattern: false, sections: ['Reasoning', 'General Awareness', 'Quantitative Aptitude', 'English'], perSectionCount: 12, difficulty: 'Moderate to Hard', source: 'PYQ + Fresh Mixed', fixedQuestionIds: [], status: 'published', order: 12 },
        { id: 'lastmile_eng_set_1', folder: 'books', cat: 'lastmile', exam: 'Last Mile Book Series', title: 'Last Mile English: High-Frequency Vocab & Error Spotting Set 1', qsLabel: '20 Qs', timeMinutes: 15, posMarks: 2.0, negMarks: 0.5, isMtsPattern: false, sections: ['English'], perSectionCount: 20, difficulty: 'TCS Exam Balanced', source: 'PYQ + Fresh Mixed', fixedQuestionIds: [], status: 'published', order: 13 },
        { id: 'lastmile_eng_set_2', folder: 'books', cat: 'lastmile', exam: 'Last Mile Book Series', title: 'Last Mile English: Voice, Narration & Idioms Set 2', qsLabel: '20 Qs', timeMinutes: 15, posMarks: 2.0, negMarks: 0.5, isMtsPattern: false, sections: ['English'], perSectionCount: 20, difficulty: 'TCS Exam Balanced', source: 'PYQ + Fresh Mixed', fixedQuestionIds: [], status: 'published', order: 14 },
        { id: 'warbook_gs_set_1', folder: 'books', cat: 'warbook', exam: 'The War Book Series', title: 'The War Book GS: Polity, Modern History & Static GK Set 1', qsLabel: '20 Qs', timeMinutes: 12, posMarks: 2.0, negMarks: 0.5, isMtsPattern: false, sections: ['General Awareness'], perSectionCount: 20, difficulty: 'TCS Exam Balanced', source: 'PYQ + Fresh Mixed', fixedQuestionIds: [], status: 'published', order: 15 },
        { id: 'warbook_gs_set_2', folder: 'books', cat: 'warbook', exam: 'The War Book Series', title: 'The War Book GS: Science, Economy & Geography Set 2', qsLabel: '20 Qs', timeMinutes: 12, posMarks: 2.0, negMarks: 0.5, isMtsPattern: false, sections: ['General Awareness'], perSectionCount: 20, difficulty: 'TCS Exam Balanced', source: 'PYQ + Fresh Mixed', fixedQuestionIds: [], status: 'published', order: 16 }
    ];

    let appInstance = null;
    let authInstance = null;
    let dbInstance = null;
    let initialized = false;

    function safeJsonRead(key, fallback) {
        try {
            const raw = localStorage.getItem(key);
            return raw ? JSON.parse(raw) : fallback;
        } catch (e) {
            return fallback;
        }
    }

    function safeJsonWrite(key, val) {
        try {
            localStorage.setItem(key, JSON.stringify(val));
        } catch (e) {}
    }

    function isConfigured() {
        return typeof global.isAlfaFirebaseConfigured === 'function' && global.isAlfaFirebaseConfigured();
    }

    function init() {
        if (initialized) return Boolean(dbInstance);
        initialized = true;
        if (!isConfigured()) return false;
        if (typeof global.firebase === 'undefined') return false;
        try {
            if (!global.firebase.apps || global.firebase.apps.length === 0) {
                appInstance = global.firebase.initializeApp(global.ALFA_FIREBASE_CONFIG);
            } else {
                appInstance = global.firebase.app();
            }
            if (typeof global.firebase.auth === 'function') {
                authInstance = global.firebase.auth();
            }
            if (typeof global.firebase.firestore === 'function') {
                dbInstance = global.firebase.firestore();
            }
            return Boolean(dbInstance);
        } catch (err) {
            console.warn('[ALFA_CLOUD] Init skipped:', err && err.message);
            return false;
        }
    }

    function isCloudLive() {
        init();
        return Boolean(dbInstance && isConfigured());
    }

    function isAdminEmail(email) {
        if (!email) return false;
        const list = (global.ALFA_ADMIN_EMAILS || []).map(e => String(e).trim().toLowerCase());
        return list.includes(String(email).trim().toLowerCase());
    }

    async function checkAdminAccess(user) {
        if (!user || !user.email) return false;
        if (isAdminEmail(user.email)) return true;
        if (!isCloudLive()) return false;
        try {
            const snap = await dbInstance.collection('admins').doc(user.email.toLowerCase()).get();
            return snap.exists;
        } catch (e) {
            return false;
        }
    }

    /* ── AUTH ──────────────────────────────────────────────────────────── */
    async function signInWithEmail(email, password) {
        init();
        if (!authInstance) throw new Error('Firebase Auth is not configured.');
        const cred = await authInstance.signInWithEmailAndPassword(email, password);
        return cred.user;
    }

    async function signUpWithEmail(email, password, displayName) {
        init();
        if (!authInstance) throw new Error('Firebase Auth is not configured.');
        const cred = await authInstance.createUserWithEmailAndPassword(email, password);
        if (displayName && cred.user && typeof cred.user.updateProfile === 'function') {
            await cred.user.updateProfile({ displayName: displayName });
        }
        return cred.user;
    }

    async function signInWithGoogle() {
        init();
        if (!authInstance) throw new Error('Firebase Auth is not configured.');
        const provider = new global.firebase.auth.GoogleAuthProvider();
        const cred = await authInstance.signInWithPopup(provider);
        return cred.user;
    }

    async function signOut() {
        init();
        if (authInstance) {
            await authInstance.signOut();
        }
    }

    function onAuthStateChanged(cb) {
        init();
        if (!authInstance) return function () {};
        return authInstance.onAuthStateChanged(cb);
    }

    /* ── QUESTIONS ─────────────────────────────────────────────────────── */
    function normalizeQuestion(q) {
        const opts = Array.isArray(q.opts) ? q.opts.slice(0, 4) : ['', '', '', ''];
        while (opts.length < 4) opts.push('');
        const optsHi = Array.isArray(q.optsHi) && q.optsHi.some(x => String(x || '').trim())
            ? q.optsHi.slice(0, 4)
            : null;
        return {
            id: String(q.id || ('q_' + Date.now())).trim(),
            section: String(q.section || 'Reasoning').trim(),
            chapterId: String(q.chapterId || 're_series').trim(),
            topic: String(q.topic || 'General').trim(),
            difficulty: String(q.difficulty || 'moderate').toLowerCase(),
            source: String(q.source || 'pyq').toLowerCase(),
            q: String(q.q || '').trim(),
            qHi: q.qHi ? String(q.qHi).trim() : '',
            opts: opts.map(x => String(x == null ? '' : x)),
            optsHi: optsHi ? optsHi.map(x => String(x == null ? '' : x)) : null,
            ans: Math.max(0, Math.min(3, Number(q.ans) || 0)),
            exp: String(q.exp || '').trim(),
            expHi: q.expHi ? String(q.expHi).trim() : '',
            updatedAt: q.updatedAt || new Date().toISOString()
        };
    }

    function getLocalQuestionsCache() {
        const cached = safeJsonRead(CACHE_KEYS.QUESTIONS, null);
        if (Array.isArray(cached) && cached.length > 0) return cached;
        if (global.ALFA_BANK && typeof global.ALFA_BANK.getAllQuestions === 'function') {
            return global.ALFA_BANK.getAllQuestions();
        }
        return [];
    }

    async function fetchQuestions(options) {
        const opts = options || {};
        if (isCloudLive()) {
            try {
                const snap = await dbInstance.collection('questions').get();
                const list = [];
                snap.forEach(doc => {
                    const data = doc.data() || {};
                    list.push(normalizeQuestion(Object.assign({ id: doc.id }, data)));
                });
                if (list.length > 0 || opts.allowEmptyCloud) {
                    safeJsonWrite(CACHE_KEYS.QUESTIONS, list);
                    if (global.ALFA_BANK && typeof global.ALFA_BANK.setCloudQuestions === 'function' && list.length > 0) {
                        global.ALFA_BANK.setCloudQuestions(list);
                    }
                    return { source: 'cloud', items: list };
                }
            } catch (err) {
                console.warn('[ALFA_CLOUD] fetchQuestions fallback:', err && err.message);
            }
        }
        const localItems = getLocalQuestionsCache();
        if (global.ALFA_BANK && typeof global.ALFA_BANK.setCloudQuestions === 'function' && localItems.length > 0) {
            global.ALFA_BANK.setCloudQuestions(localItems);
        }
        return { source: 'local', items: localItems };
    }

    async function saveQuestion(qObj) {
        const clean = normalizeQuestion(qObj);
        clean.updatedAt = new Date().toISOString();
        if (isCloudLive()) {
            await dbInstance.collection('questions').doc(clean.id).set(clean, { merge: true });
        }
        const cur = getLocalQuestionsCache();
        const idx = cur.findIndex(x => x.id === clean.id);
        if (idx >= 0) cur[idx] = clean;
        else cur.unshift(clean);
        safeJsonWrite(CACHE_KEYS.QUESTIONS, cur);
        if (global.ALFA_BANK && typeof global.ALFA_BANK.setCloudQuestions === 'function') {
            global.ALFA_BANK.setCloudQuestions(cur);
        }
        return clean;
    }

    async function deleteQuestion(qId) {
        if (isCloudLive()) {
            await dbInstance.collection('questions').doc(qId).delete();
        }
        const cur = getLocalQuestionsCache().filter(x => x.id !== qId);
        safeJsonWrite(CACHE_KEYS.QUESTIONS, cur);
        if (global.ALFA_BANK && typeof global.ALFA_BANK.setCloudQuestions === 'function' && cur.length > 0) {
            global.ALFA_BANK.setCloudQuestions(cur);
        }
        return true;
    }

    async function bulkImportQuestions(items) {
        const normalized = (items || []).map(normalizeQuestion).filter(q => q.q && q.opts[0] && q.opts[1]);
        if (normalized.length === 0) return { count: 0 };

        if (isCloudLive()) {
            const CHUNK = 400;
            for (let i = 0; i < normalized.length; i += CHUNK) {
                const slice = normalized.slice(i, i + CHUNK);
                const batch = dbInstance.batch();
                slice.forEach(item => {
                    const ref = dbInstance.collection('questions').doc(item.id);
                    batch.set(ref, item, { merge: true });
                });
                await batch.commit();
            }
        }

        const existingMap = new Map();
        getLocalQuestionsCache().forEach(q => existingMap.set(q.id, q));
        normalized.forEach(q => existingMap.set(q.id, q));
        const merged = Array.from(existingMap.values());
        safeJsonWrite(CACHE_KEYS.QUESTIONS, merged);
        if (global.ALFA_BANK && typeof global.ALFA_BANK.setCloudQuestions === 'function') {
            global.ALFA_BANK.setCloudQuestions(merged);
        }
        return { count: normalized.length, total: merged.length };
    }

    async function seedDefaultQuestions() {
        if (!global.ALFA_BANK || typeof global.ALFA_BANK.getDefaultQuestions !== 'function') {
            throw new Error('questions.js not loaded');
        }
        const defaults = global.ALFA_BANK.getDefaultQuestions();
        return bulkImportQuestions(defaults);
    }

    /* ── MOCK TESTS ────────────────────────────────────────────────────── */
    function normalizeMockTest(t) {
        const sections = Array.isArray(t.sections) && t.sections.length > 0
            ? t.sections
            : ['Reasoning', 'General Awareness', 'Quantitative Aptitude', 'English'];
        const fixedIds = Array.isArray(t.fixedQuestionIds) ? t.fixedQuestionIds.filter(Boolean) : [];
        const perSec = Math.max(1, Number(t.perSectionCount) || 10);
        const totalQs = fixedIds.length > 0 ? fixedIds.length : (perSec * sections.length);
        const pos = Number(t.posMarks) || 2.0;
        const marksTotal = Math.round(totalQs * pos);
        const timeMin = Math.max(1, Number(t.timeMinutes) || 30);
        return {
            id: String(t.id || ('mock_' + Date.now())).trim().replace(/[^a-zA-Z0-9_-]/g, '_'),
            folder: String(t.folder || 'exams'),
            cat: String(t.cat || 'cgl'),
            exam: String(t.exam || 'SSC CGL'),
            title: String(t.title || 'Untitled Mock Test').trim(),
            qsLabel: t.qsLabel || (totalQs + ' Qs'),
            timeMinutes: timeMin,
            marksLabel: t.marksLabel || (marksTotal + ' Marks'),
            posMarks: pos,
            negMarks: t.negMarks !== undefined ? Number(t.negMarks) : 0.5,
            isMtsPattern: Boolean(t.isMtsPattern),
            sections: sections,
            perSectionCount: perSec,
            difficulty: String(t.difficulty || 'TCS Exam Balanced'),
            source: String(t.source || 'PYQ + Fresh Mixed'),
            fixedQuestionIds: fixedIds,
            status: t.status === 'draft' ? 'draft' : 'published',
            order: Number(t.order) || 999,
            updatedAt: t.updatedAt || new Date().toISOString()
        };
    }

    function getLocalMockTestsCache() {
        const cached = safeJsonRead(CACHE_KEYS.TESTS, null);
        if (Array.isArray(cached) && cached.length > 0) return cached.map(normalizeMockTest);
        return DEFAULT_MOCK_TESTS.map(normalizeMockTest);
    }

    async function fetchMockTests(options) {
        const opts = options || {};
        if (isCloudLive()) {
            try {
                let query = dbInstance.collection('mock_tests');
                if (!opts.includeDrafts) {
                    query = query.where('status', '==', 'published');
                }
                const snap = await query.get();
                const list = [];
                snap.forEach(doc => {
                    list.push(normalizeMockTest(Object.assign({ id: doc.id }, doc.data())));
                });
                list.sort((a, b) => (a.order - b.order) || String(b.updatedAt).localeCompare(String(a.updatedAt)));
                if (list.length > 0 || opts.allowEmptyCloud) {
                    safeJsonWrite(CACHE_KEYS.TESTS, list);
                    return { source: 'cloud', items: list };
                }
            } catch (err) {
                console.warn('[ALFA_CLOUD] fetchMockTests fallback:', err && err.message);
            }
        }
        let localList = getLocalMockTestsCache();
        if (!opts.includeDrafts) {
            localList = localList.filter(t => t.status !== 'draft');
        }
        return { source: 'local', items: localList };
    }

    async function getMockTestById(testId) {
        if (!testId) return null;
        if (isCloudLive()) {
            try {
                const doc = await dbInstance.collection('mock_tests').doc(testId).get();
                if (doc.exists) return normalizeMockTest(Object.assign({ id: doc.id }, doc.data()));
            } catch (e) {}
        }
        const local = getLocalMockTestsCache().find(t => t.id === testId);
        return local || null;
    }

    async function saveMockTest(testObj) {
        const clean = normalizeMockTest(testObj);
        clean.updatedAt = new Date().toISOString();
        if (isCloudLive()) {
            await dbInstance.collection('mock_tests').doc(clean.id).set(clean, { merge: true });
        }
        const cur = getLocalMockTestsCache();
        const idx = cur.findIndex(x => x.id === clean.id);
        if (idx >= 0) cur[idx] = clean;
        else cur.unshift(clean);
        safeJsonWrite(CACHE_KEYS.TESTS, cur);
        return clean;
    }

    async function deleteMockTest(testId) {
        if (isCloudLive()) {
            await dbInstance.collection('mock_tests').doc(testId).delete();
        }
        const cur = getLocalMockTestsCache().filter(x => x.id !== testId);
        safeJsonWrite(CACHE_KEYS.TESTS, cur);
        return true;
    }

    async function seedDefaultMockTests() {
        const items = DEFAULT_MOCK_TESTS.map(normalizeMockTest);
        if (isCloudLive()) {
            const batch = dbInstance.batch();
            items.forEach(item => {
                batch.set(dbInstance.collection('mock_tests').doc(item.id), item, { merge: true });
            });
            await batch.commit();
        }
        safeJsonWrite(CACHE_KEYS.TESTS, items);
        return { count: items.length };
    }

    /* ── REPORTED QUESTIONS ────────────────────────────────────────────── */
    async function submitQuestionReport(report) {
        const docData = {
            qId: String(report.qId || ''),
            testId: String(report.testId || ''),
            section: String(report.section || ''),
            reason: String(report.reason || 'Wrong Answer'),
            note: String(report.note || ''),
            status: 'open',
            date: report.date || new Date().toISOString()
        };
        if (isCloudLive()) {
            try {
                const ref = await dbInstance.collection('reported_questions').add(docData);
                docData.docId = ref.id;
                return { source: 'cloud', item: docData };
            } catch (e) {
                console.warn('[ALFA_CLOUD] report upload failed, kept locally:', e && e.message);
            }
        }
        return { source: 'local', item: docData };
    }

    async function fetchQuestionReports() {
        if (isCloudLive()) {
            try {
                const snap = await dbInstance.collection('reported_questions').orderBy('date', 'desc').limit(200).get();
                const items = [];
                snap.forEach(doc => items.push(Object.assign({ docId: doc.id, status: 'open' }, doc.data())));
                return { source: 'cloud', items: items };
            } catch (e) {
                console.warn('[ALFA_CLOUD] fetchQuestionReports fallback:', e && e.message);
            }
        }
        const local = safeJsonRead(CACHE_KEYS.REPORTS, []).map((r, i) =>
            Object.assign({ docId: r.docId || ('local_rep_' + i), status: r.status || 'open' }, r)
        );
        return { source: 'local', items: local };
    }

    async function updateReportStatus(docId, status) {
        if (isCloudLive() && !String(docId).startsWith('local_rep_')) {
            await dbInstance.collection('reported_questions').doc(docId).update({ status: status });
            return true;
        }
        const local = safeJsonRead(CACHE_KEYS.REPORTS, []);
        local.forEach((r, i) => {
            const id = r.docId || ('local_rep_' + i);
            if (id === docId) r.status = status;
        });
        safeJsonWrite(CACHE_KEYS.REPORTS, local);
        return true;
    }

    /* ── PARTNER APPLICATIONS ──────────────────────────────────────────── */
    async function submitPartnerApplication(appObj) {
        const docData = {
            refId: String(appObj.refId || ('ALFA-PT-' + Math.floor(100000 + Math.random() * 900000))),
            name: String(appObj.name || ''),
            link: String(appObj.link || ''),
            contact: String(appObj.contact || ''),
            role: String(appObj.role || 'Educator / Community Partner'),
            note: String(appObj.note || ''),
            status: 'pending',
            date: appObj.date || new Date().toISOString()
        };
        if (isCloudLive()) {
            try {
                const ref = await dbInstance.collection('partner_applications').add(docData);
                docData.docId = ref.id;
                return { source: 'cloud', item: docData };
            } catch (e) {
                console.warn('[ALFA_CLOUD] partner upload failed, kept locally:', e && e.message);
            }
        }
        return { source: 'local', item: docData };
    }

    async function fetchPartnerApplications() {
        if (isCloudLive()) {
            try {
                const snap = await dbInstance.collection('partner_applications').orderBy('date', 'desc').limit(200).get();
                const items = [];
                snap.forEach(doc => items.push(Object.assign({ docId: doc.id, status: 'pending' }, doc.data())));
                return { source: 'cloud', items: items };
            } catch (e) {
                console.warn('[ALFA_CLOUD] fetchPartnerApplications fallback:', e && e.message);
            }
        }
        const local = safeJsonRead(CACHE_KEYS.PARTNERS, []).map((p, i) =>
            Object.assign({ docId: p.docId || p.refId || ('local_pt_' + i), status: p.status || 'pending' }, p)
        );
        return { source: 'local', items: local };
    }

    async function updatePartnerStatus(docId, status) {
        if (isCloudLive() && !String(docId).startsWith('local_pt_') && !String(docId).startsWith('ALFA-PT-')) {
            await dbInstance.collection('partner_applications').doc(docId).update({ status: status });
            return true;
        }
        const local = safeJsonRead(CACHE_KEYS.PARTNERS, []);
        local.forEach((p, i) => {
            const id = p.docId || p.refId || ('local_pt_' + i);
            if (id === docId) p.status = status;
        });
        safeJsonWrite(CACHE_KEYS.PARTNERS, local);
        return true;
    }

    /* ── ANNOUNCEMENTS / NOTIFICATIONS ─────────────────────────────────── */
    async function fetchAnnouncements() {
        if (isCloudLive()) {
            try {
                const snap = await dbInstance.collection('announcements').orderBy('createdAt', 'desc').limit(30).get();
                const items = [];
                snap.forEach(doc => items.push(Object.assign({ id: doc.id }, doc.data())));
                safeJsonWrite(CACHE_KEYS.ANNOUNCEMENTS, items);
                return { source: 'cloud', items: items };
            } catch (e) {}
        }
        return { source: 'local', items: safeJsonRead(CACHE_KEYS.ANNOUNCEMENTS, []) };
    }

    async function saveAnnouncement(ann) {
        const clean = {
            id: ann.id || ('ann_' + Date.now()),
            title: String(ann.title || '').trim(),
            desc: String(ann.desc || '').trim(),
            dateLabel: ann.dateLabel || new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).toUpperCase(),
            createdAt: ann.createdAt || new Date().toISOString()
        };
        if (isCloudLive()) {
            await dbInstance.collection('announcements').doc(clean.id).set(clean, { merge: true });
        }
        const cur = safeJsonRead(CACHE_KEYS.ANNOUNCEMENTS, []).filter(x => x.id !== clean.id);
        cur.unshift(clean);
        safeJsonWrite(CACHE_KEYS.ANNOUNCEMENTS, cur);
        return clean;
    }

    async function deleteAnnouncement(id) {
        if (isCloudLive()) {
            await dbInstance.collection('announcements').doc(id).delete();
        }
        const cur = safeJsonRead(CACHE_KEYS.ANNOUNCEMENTS, []).filter(x => x.id !== id);
        safeJsonWrite(CACHE_KEYS.ANNOUNCEMENTS, cur);
        return true;
    }

    /* ── USERS & PRO PASS ──────────────────────────────────────────────── */
    async function syncUserProfile(userObj, uidOverride) {
        if (!userObj || !userObj.email) return;
        const uid = uidOverride || (authInstance && authInstance.currentUser ? authInstance.currentUser.uid : null);
        const payload = {
            name: userObj.name || 'Alfa Aspirant',
            email: userObj.email,
            targetExam: userObj.targetExam || 'SSC CGL 2026',
            category: userObj.category || 'UR',
            lastSeen: new Date().toISOString()
        };
        if (isCloudLive() && uid) {
            try {
                const ref = dbInstance.collection('users').doc(uid);
                const snap = await ref.get();
                if (!snap.exists) {
                    payload.role = 'Normal User';
                    payload.createdAt = new Date().toISOString();
                    await ref.set(payload, { merge: true });
                } else {
                    await ref.set(payload, { merge: true });
                    const cloudData = snap.data();
                    if (cloudData && cloudData.role) {
                        userObj.role = cloudData.role;
                        safeJsonWrite('alfa_user', userObj);
                    }
                }
            } catch (e) {}
        }
        // Keep local cache updated for preview mode
        const localUsers = safeJsonRead(CACHE_KEYS.USERS, []);
        const key = uid || userObj.email;
        const idx = localUsers.findIndex(u => u.uid === key || u.email === userObj.email);
        const entry = Object.assign({ uid: key, role: userObj.role || 'Normal User' }, payload);
        if (idx >= 0) localUsers[idx] = Object.assign(localUsers[idx], entry);
        else localUsers.unshift(entry);
        safeJsonWrite(CACHE_KEYS.USERS, localUsers);
    }

    async function fetchUsers() {
        if (isCloudLive()) {
            try {
                const snap = await dbInstance.collection('users').orderBy('lastSeen', 'desc').limit(300).get();
                const items = [];
                snap.forEach(doc => items.push(Object.assign({ uid: doc.id }, doc.data())));
                return { source: 'cloud', items: items };
            } catch (e) {
                console.warn('[ALFA_CLOUD] fetchUsers fallback:', e && e.message);
            }
        }
        const local = safeJsonRead(CACHE_KEYS.USERS, []);
        const current = safeJsonRead('alfa_user', null);
        if (local.length === 0 && current && current.email) {
            local.push(Object.assign({ uid: current.email, lastSeen: new Date().toISOString() }, current));
        }
        return { source: 'local', items: local };
    }

    async function updateUserRole(uid, role) {
        if (isCloudLive()) {
            await dbInstance.collection('users').doc(uid).set({ role: role, updatedAt: new Date().toISOString() }, { merge: true });
        }
        const local = safeJsonRead(CACHE_KEYS.USERS, []);
        local.forEach(u => {
            if (u.uid === uid || u.email === uid) u.role = role;
        });
        safeJsonWrite(CACHE_KEYS.USERS, local);
        const cur = safeJsonRead('alfa_user', null);
        if (cur && (cur.email === uid || cur.uid === uid)) {
            cur.role = role;
            safeJsonWrite('alfa_user', cur);
        }
        return true;
    }

    global.ALFA_CLOUD = {
        DEFAULT_MOCK_TESTS: DEFAULT_MOCK_TESTS,
        init: init,
        isConfigured: isConfigured,
        isCloudLive: isCloudLive,
        isAdminEmail: isAdminEmail,
        checkAdminAccess: checkAdminAccess,
        signInWithEmail: signInWithEmail,
        signUpWithEmail: signUpWithEmail,
        signInWithGoogle: signInWithGoogle,
        signOut: signOut,
        onAuthStateChanged: onAuthStateChanged,
        fetchQuestions: fetchQuestions,
        saveQuestion: saveQuestion,
        deleteQuestion: deleteQuestion,
        bulkImportQuestions: bulkImportQuestions,
        seedDefaultQuestions: seedDefaultQuestions,
        fetchMockTests: fetchMockTests,
        getMockTestById: getMockTestById,
        saveMockTest: saveMockTest,
        deleteMockTest: deleteMockTest,
        seedDefaultMockTests: seedDefaultMockTests,
        submitQuestionReport: submitQuestionReport,
        fetchQuestionReports: fetchQuestionReports,
        updateReportStatus: updateReportStatus,
        submitPartnerApplication: submitPartnerApplication,
        fetchPartnerApplications: fetchPartnerApplications,
        updatePartnerStatus: updatePartnerStatus,
        fetchAnnouncements: fetchAnnouncements,
        saveAnnouncement: saveAnnouncement,
        deleteAnnouncement: deleteAnnouncement,
        syncUserProfile: syncUserProfile,
        fetchUsers: fetchUsers,
        updateUserRole: updateUserRole
    };
})(window);
