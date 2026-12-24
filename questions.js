/* ═══════════════════════════════════════════════════════════════════════
   ALFA SSC — BILINGUAL MASTER QUESTION BANK (80 VERIFIED QUESTIONS)
   20 Reasoning · 20 General Awareness · 20 Quantitative Aptitude · 20 English
   Tagged by chapterId, difficulty, and source for Tests & Custom Generator.
═══════════════════════════════════════════════════════════════════════ */
(function (global) {
    'use strict';

    const QUESTION_BANK = {
        'Reasoning': [
            {
                id: 're_01', section: 'Reasoning', chapterId: 're_series', topic: 'Number Series',
                difficulty: 'moderate', source: 'pyq',
                q: 'Select the number that can replace the question mark (?) in the following series:\n14, 29, 60, 123, 250, ?',
                qHi: 'निम्नलिखित श्रृंखला में प्रश्नवाचक चिह्न (?) के स्थान पर कौन-सी संख्या आएगी?\n14, 29, 60, 123, 250, ?',
                opts: ['500', '505', '495', '510'],
                optsHi: ['500', '505', '495', '510'],
                ans: 1,
                exp: 'Pattern: ×2 + 1, ×2 + 2, ×2 + 3, ×2 + 4, ×2 + 5.\n14×2 + 1 = 29; 29×2 + 2 = 60; 60×2 + 3 = 123; 123×2 + 4 = 250; 250×2 + 5 = 505.',
                expHi: 'पैटर्न: ×2 + 1, ×2 + 2, ×2 + 3, ×2 + 4, ×2 + 5।\n250×2 + 5 = 505।'
            },
            {
                id: 're_02', section: 'Reasoning', chapterId: 're_coding', topic: 'Coding-Decoding',
                difficulty: 'easy', source: 'pyq',
                q: "In a certain code language, 'GALAXY' is written as 'LQFQCB'. How will 'ORBIT' be written in that code language?",
                qHi: "एक निश्चित कूट भाषा में 'GALAXY' को 'LQFQCB' लिखा जाता है। उसी कूट भाषा में 'ORBIT' को कैसे लिखा जाएगा?",
                opts: ['TWFNY', 'TXGNY', 'TWGNY', 'SUFMW'],
                optsHi: ['TWFNY', 'TXGNY', 'TWGNY', 'SUFMW'],
                ans: 2,
                exp: 'Each letter is shifted forward by +5 positions:\nO(+5)=T, R(+5)=W, B(+5)=G, I(+5)=N, T(+5)=Y → TWGNY.',
                expHi: 'प्रत्येक अक्षर में +5 जोड़ा गया है: O→T, R→W, B→G, I→N, T→Y → TWGNY।'
            },
            {
                id: 're_03', section: 'Reasoning', chapterId: 're_coding', topic: 'Syllogism',
                difficulty: 'moderate', source: 'pyq',
                q: 'Statements:\nI. All Officers are Graduates.\nII. Some Graduates are Cricketers.\nConclusions:\n1. Some Officers are Cricketers.\n2. All Cricketers being Officers is a possibility.',
                qHi: 'कथन:\nI. सभी अधिकारी स्नातक हैं।\nII. कुछ स्नातक क्रिकेटर हैं।\nनिष्कर्ष:\n1. कुछ अधिकारी क्रिकेटर हैं।\n2. सभी क्रिकेटरों का अधिकारी होना एक संभावना है।',
                opts: ['Only Conclusion 1 follows', 'Both 1 and 2 follow', 'Neither 1 nor 2 follows', 'Only Conclusion 2 follows'],
                optsHi: ['केवल निष्कर्ष 1 अनुसरण करता है', '1 और 2 दोनों अनुसरण करते हैं', 'न तो 1 और न ही 2 अनुसरण करता है', 'केवल निष्कर्ष 2 अनुसरण करता है'],
                ans: 3,
                exp: 'There is no definite relation between Officers and Cricketers, so Conclusion 1 does not follow. With no negative restriction, possibility (Conclusion 2) follows.',
                expHi: 'अधिकारी और क्रिकेटर के बीच कोई निश्चित संबंध नहीं है, इसलिए निष्कर्ष 1 गलत है। नकारात्मक प्रतिबंध न होने के कारण संभावना (निष्कर्ष 2) सही है।'
            },
            {
                id: 're_04', section: 'Reasoning', chapterId: 're_blood', topic: 'Blood Relations',
                difficulty: 'easy', source: 'pyq',
                q: "Pointing to a photograph, Rohan said, 'She is the daughter of the only son of my grandfather.' How is the girl related to Rohan?",
                qHi: "एक तस्वीर की ओर इशारा करते हुए रोहन ने कहा, 'वह मेरे दादाजी के इकलौते बेटे की बेटी है।' तस्वीर वाली लड़की का रोहन से क्या संबंध है?",
                opts: ['Sister', 'Cousin', 'Mother', 'Aunt'],
                optsHi: ['बहन', 'चचेरी बहन', 'माता', 'बुआ/चाची'],
                ans: 0,
                exp: "The only son of Rohan's grandfather is Rohan's father. The daughter of Rohan's father is Rohan's Sister.",
                expHi: 'रोहन के दादाजी का इकलौता बेटा रोहन के पिता हैं। पिता की बेटी रोहन की बहन होगी।'
            },
            {
                id: 're_05', section: 'Reasoning', chapterId: 're_series', topic: 'Number Analogy',
                difficulty: 'easy', source: 'pyq',
                q: 'Select the option related to the third number in the same way as the second is related to the first:\n12 : 1728 :: 15 : ?',
                qHi: 'उस विकल्प का चयन करें जो तीसरी संख्या से उसी प्रकार संबंधित है जैसे दूसरी संख्या पहली से संबंधित है:\n12 : 1728 :: 15 : ?',
                opts: ['2250', '3275', '3375', '3425'],
                optsHi: ['2250', '3275', '3375', '3425'],
                ans: 2,
                exp: 'Relation is n : n³. 12³ = 1728. Similarly, 15³ = 3375.',
                expHi: 'संबंध n : n³ का है। 12³ = 1728, इसी प्रकार 15³ = 3375।'
            },
            {
                id: 're_06', section: 'Reasoning', chapterId: 're_puzzle', topic: 'Mathematical Operations',
                difficulty: 'moderate', source: 'pyq',
                q: "If '+' means '×', '−' means '÷', '×' means '−' and '÷' means '+', then what is the value of:\n24 − 6 + 5 ÷ 12 × 8",
                qHi: "यदि '+' का अर्थ '×', '−' का अर्थ '÷', '×' का अर्थ '−' और '÷' का अर्थ '+' है, तो मान ज्ञात कीजिए:\n24 − 6 + 5 ÷ 12 × 8",
                opts: ['20', '24', '28', '16'],
                optsHi: ['20', '24', '28', '16'],
                ans: 1,
                exp: 'Replacing signs: 24 ÷ 6 × 5 + 12 − 8.\nBy BODMAS: (4 × 5) + 12 − 8 = 20 + 12 − 8 = 24.',
                expHi: 'चिह्न बदलने पर: 24 ÷ 6 × 5 + 12 − 8 = 4 × 5 + 12 − 8 = 24।'
            },
            {
                id: 're_07', section: 'Reasoning', chapterId: 're_blood', topic: 'Direction Sense',
                difficulty: 'moderate', source: 'fresh',
                q: 'Amit walks 12 m North, turns right and walks 15 m, then turns right and walks 12 m, and finally turns left and walks 8 m. How far and in which direction is he from the starting point?',
                qHi: 'अमित 12 मीटर उत्तर की ओर चलता है, दाएँ मुड़कर 15 मीटर चलता है, फिर दाएँ मुड़कर 12 मीटर चलता है और अंत में बाएँ मुड़कर 8 मीटर चलता है। वह प्रारंभिक बिंदु से कितनी दूर और किस दिशा में है?',
                opts: ['23 m East', '7 m East', '23 m West', '15 m North'],
                optsHi: ['23 मीटर पूर्व', '7 मीटर पूर्व', '23 मीटर पश्चिम', '15 मीटर उत्तर'],
                ans: 0,
                exp: 'North 12 m and South 12 m cancel out. East movement = 15 m + 8 m = 23 m East.',
                expHi: 'उत्तर 12 मीटर और दक्षिण 12 मीटर आपस में कट जाते हैं। कुल पूर्व दूरी = 15 + 8 = 23 मीटर पूर्व।'
            },
            {
                id: 're_08', section: 'Reasoning', chapterId: 're_blood', topic: 'Order & Ranking',
                difficulty: 'easy', source: 'pyq',
                q: 'In a row of 45 students, Priya is 18th from the left end. What is her position from the right end?',
                qHi: '45 विद्यार्थियों की एक पंक्ति में प्रिया बाएँ छोर से 18वें स्थान पर है। दाएँ छोर से उसका स्थान क्या होगा?',
                opts: ['27th', '29th', '28th', '26th'],
                optsHi: ['27वाँ', '29वाँ', '28वाँ', '26वाँ'],
                ans: 2,
                exp: 'Position from right = (Total − Position from left) + 1 = (45 − 18) + 1 = 28th.',
                expHi: 'दाएँ से स्थान = (कुल − बाएँ से स्थान) + 1 = (45 − 18) + 1 = 28वाँ।'
            },
            {
                id: 're_09', section: 'Reasoning', chapterId: 're_puzzle', topic: 'Dice & Cube',
                difficulty: 'moderate', source: 'pyq',
                q: 'Two positions of the same dice are shown: Position 1 shows faces (2, 4, 6) and Position 2 shows faces (4, 5, 1). Which number is opposite to 4?',
                qHi: 'एक ही पासे की दो स्थितियाँ दी गई हैं: स्थिति 1 में फलक (2, 4, 6) और स्थिति 2 में फलक (4, 5, 1) दिखते हैं। संख्या 4 के विपरीत कौन-सी संख्या होगी?',
                opts: ['1', '2', '5', '3'],
                optsHi: ['1', '2', '5', '3'],
                ans: 3,
                exp: 'Faces adjacent to 4 are 2, 6, 5, and 1. The only remaining face on a standard 1–6 dice is 3, so 3 is opposite to 4.',
                expHi: '4 के संलग्न फलक 2, 6, 5 और 1 हैं। अतः शेष संख्या 3, संख्या 4 के विपरीत होगी।'
            },
            {
                id: 're_10', section: 'Reasoning', chapterId: 're_series', topic: 'Odd One Out',
                difficulty: 'easy', source: 'pyq',
                q: 'Four letter-clusters have been given, out of which three are alike in some manner and one is different. Select the odd one:',
                qHi: 'दिए गए चार अक्षर-समूहों में से तीन किसी प्रकार समान हैं और एक भिन्न है। भिन्न का चयन कीजिए:',
                opts: ['BDFH', 'JLNP', 'PRTV', 'MOQT'],
                optsHi: ['BDFH', 'JLNP', 'PRTV', 'MOQT'],
                ans: 3,
                exp: 'BDFH (+2,+2,+2), JLNP (+2,+2,+2), PRTV (+2,+2,+2). In MOQT, Q→T is +3 instead of +2.',
                expHi: 'BDFH, JLNP, PRTV सभी में +2 का अंतर है, जबकि MOQT में Q से T (+3) है।'
            },
            {
                id: 're_11', section: 'Reasoning', chapterId: 're_nonverb', topic: 'Clock & Mirror Image',
                difficulty: 'moderate', source: 'fresh',
                q: 'If a wall clock shows 03:40, what time will its mirror image show?',
                qHi: 'यदि एक दीवार घड़ी में 03:40 बज रहे हैं, तो उसके दर्पण प्रतिबिंब में क्या समय दिखाई देगा?',
                opts: ['08:20', '09:20', '08:40', '07:20'],
                optsHi: ['08:20', '09:20', '08:40', '07:20'],
                ans: 0,
                exp: 'Mirror time = 11:60 − 03:40 = 08:20.',
                expHi: 'दर्पण समय = 11:60 − 03:40 = 08:20।'
            },
            {
                id: 're_12', section: 'Reasoning', chapterId: 're_nonverb', topic: 'Calendar Logic',
                difficulty: 'hard', source: 'pyq',
                q: 'If 15 August 2024 was a Thursday, what day of the week will 15 August 2026 be?',
                qHi: 'यदि 15 अगस्त 2024 को गुरुवार था, तो 15 अगस्त 2026 को सप्ताह का कौन-सा दिन होगा?',
                opts: ['Friday', 'Saturday', 'Sunday', 'Monday'],
                optsHi: ['शुक्रवार', 'शनिवार', 'रविवार', 'सोमवार'],
                ans: 1,
                exp: 'Neither 2025 nor 2026 is a leap year (Feb 2024 is already passed). Each ordinary year adds +1 odd day: Thursday + 2 days = Saturday.',
                expHi: '2025 और 2026 दोनों साधारण वर्ष हैं (फरवरी 2024 पहले ही बीत चुका है)। अतः +2 विषम दिन जोड़ने पर गुरुवार + 2 = शनिवार।'
            },
            {
                id: 're_13', section: 'Reasoning', chapterId: 're_coding', topic: 'Number Coding',
                difficulty: 'moderate', source: 'pyq',
                q: "In a code language, 'CAT' is coded as 24 and 'DOG' is coded as 26. How will 'FOX' be coded?",
                qHi: "एक कूट भाषा में 'CAT' को 24 और 'DOG' को 26 लिखा जाता है। 'FOX' को कैसे लिखा जाएगा?",
                opts: ['42', '48', '45', '39'],
                optsHi: ['42', '48', '45', '39'],
                ans: 2,
                exp: 'Sum of alphabetical positions: C(3)+A(1)+T(20)=24; D(4)+O(15)+G(7)=26.\nSimilarly, F(6)+O(15)+X(24) = 45.',
                expHi: 'अक्षरों के स्थानीय मानों का योग: F(6) + O(15) + X(24) = 45।'
            },
            {
                id: 're_14', section: 'Reasoning', chapterId: 're_puzzle', topic: 'Seating Arrangement',
                difficulty: 'hard', source: 'fresh',
                q: 'Five friends A, B, C, D, and E sit in a straight line facing North. C sits to the immediate right of A. E sits at the extreme right end. B sits between C and E. Who sits at the extreme left end?',
                qHi: 'पाँच मित्र A, B, C, D और E उत्तर की ओर मुख करके एक सीधी रेखा में बैठे हैं। C, A के ठीक दाएँ बैठा है। E एकदम दाएँ छोर पर है। B, C और E के बीच में बैठा है। एकदम बाएँ छोर पर कौन बैठा है?',
                opts: ['A', 'D', 'C', 'B'],
                optsHi: ['A', 'D', 'C', 'B'],
                ans: 1,
                exp: 'From left to right, the order is: D — A — C — B — E. Hence D sits at the extreme left end.',
                expHi: 'बाएँ से दाएँ क्रम: D — A — C — B — E। अतः एकदम बाएँ छोर पर D बैठा है।'
            },
            {
                id: 're_15', section: 'Reasoning', chapterId: 're_series', topic: 'Number Set Analogy',
                difficulty: 'hard', source: 'pyq',
                q: 'Select the set in which the numbers are related in the same way as the following sets:\n(7, 15, 31) and (5, 11, 23)',
                qHi: 'उस समुच्चय का चयन करें जिसकी संख्याएँ उसी प्रकार संबंधित हैं जैसे दिए गए समुच्चयों की हैं:\n(7, 15, 31) और (5, 11, 23)',
                opts: ['(9, 19, 39)', '(6, 12, 24)', '(8, 17, 33)', '(4, 10, 22)'],
                optsHi: ['(9, 19, 39)', '(6, 12, 24)', '(8, 17, 33)', '(4, 10, 22)'],
                ans: 0,
                exp: 'Pattern: second = first×2 + 1, third = second×2 + 1.\nFor (9, 19, 39): 9×2+1 = 19, 19×2+1 = 39.',
                expHi: 'पैटर्न: दूसरी = पहली×2 + 1, तीसरी = दूसरी×2 + 1। अतः (9, 19, 39) सही है।'
            },
            {
                id: 're_16', section: 'Reasoning', chapterId: 're_nonverb', topic: 'Counting Figures',
                difficulty: 'moderate', source: 'pyq',
                q: 'A square is divided by both of its diagonals into 4 smaller triangles. What is the TOTAL number of triangles in this figure?',
                qHi: 'एक वर्ग को उसके दोनों विकर्णों द्वारा 4 छोटे त्रिभुजों में विभाजित किया गया है। इस आकृति में कुल कितने त्रिभुज हैं?',
                opts: ['4', '6', '8', '10'],
                optsHi: ['4', '6', '8', '10'],
                ans: 2,
                exp: 'Formula for a square with both diagonals: n × 2 = 4 × 2 = 8 triangles (4 small + 4 large formed by combining adjacent pairs).',
                expHi: 'दोनों विकर्णों वाले वर्ग में कुल त्रिभुज = 4 × 2 = 8 (4 छोटे + 4 बड़े)।'
            },
            {
                id: 're_17', section: 'Reasoning', chapterId: 're_series', topic: 'Letter Series',
                difficulty: 'easy', source: 'pyq',
                q: 'Find the missing term in the series:\nAZ, CX, FU, JQ, ?',
                qHi: 'श्रृंखला में लुप्त पद ज्ञात कीजिए:\nAZ, CX, FU, JQ, ?',
                opts: ['OL', 'NM', 'PK', 'OM'],
                optsHi: ['OL', 'NM', 'PK', 'OM'],
                ans: 0,
                exp: 'First letters increase by +2, +3, +4, +5: A→C→F→J→O. Each pair consists of opposite letters (sum = 27), so opposite of O(15) is L(12) → OL.',
                expHi: 'पहला अक्षर +2, +3, +4, +5 बढ़ता है: A→C→F→J→O। दूसरा अक्षर पहले का विपरीत है, अतः O का विपरीत L → OL।'
            },
            {
                id: 're_18', section: 'Reasoning', chapterId: 're_coding', topic: 'Venn Diagram Logic',
                difficulty: 'easy', source: 'fresh',
                q: 'Which relationship best represents: "Doctors, Mothers, Women"?',
                qHi: '"डॉक्टर, माताएँ, महिलाएँ" के बीच सबसे सही संबंध कौन-सा है?',
                opts: [
                    'All Mothers are Women; some Doctors are Women and some of them are Mothers',
                    'Doctors, Mothers, and Women are three completely separate circles',
                    'All Women are Mothers, and all Mothers are Doctors',
                    'All Doctors are Mothers'
                ],
                optsHi: [
                    'सभी माताएँ महिलाएँ हैं; कुछ डॉक्टर महिलाएँ हैं और उनमें से कुछ माताएँ भी हैं',
                    'तीनों पूरी तरह अलग-अलग वृत्त हैं',
                    'सभी महिलाएँ माताएँ हैं और सभी माताएँ डॉक्टर हैं',
                    'सभी डॉक्टर माताएँ हैं'
                ],
                ans: 0,
                exp: 'Every Mother is inside Women. Doctor intersects both Women and Mothers (since men can also be doctors).',
                expHi: 'सभी माताएँ महिलाओं के अंतर्गत आती हैं, जबकि डॉक्टर वृत्त महिला और माता दोनों को काटता है।'
            },
            {
                id: 're_19', section: 'Reasoning', chapterId: 're_puzzle', topic: 'Missing Number Matrix',
                difficulty: 'hard', source: 'pyq',
                q: 'Find the missing number in the row pattern:\nRow 1: 6, 8, 10\nRow 2: 5, 12, 13\nRow 3: 9, 40, ?',
                qHi: 'पंक्ति पैटर्न में लुप्त संख्या ज्ञात कीजिए:\nपंक्ति 1: 6, 8, 10\nपंक्ति 2: 5, 12, 13\nपंक्ति 3: 9, 40, ?',
                opts: ['42', '49', '41', '45'],
                optsHi: ['42', '49', '41', '45'],
                ans: 2,
                exp: 'Pythagorean triplets (a² + b² = c²): 6²+8²=10², 5²+12²=13². Similarly, 9² + 40² = 81 + 1600 = 1681 = 41².',
                expHi: 'पाइथागोरस त्रिक (a² + b² = c²): 9² + 40² = 81 + 1600 = 1681 = 41²।'
            },
            {
                id: 're_20', section: 'Reasoning', chapterId: 're_blood', topic: 'Coded Blood Relation',
                difficulty: 'hard', source: 'fresh',
                q: "If 'P + Q' means P is the father of Q, and 'P × Q' means P is the sister of Q, then in 'A × B + C', how is A related to C?",
                qHi: "यदि 'P + Q' का अर्थ है P, Q का पिता है और 'P × Q' का अर्थ है P, Q की बहन है, तो 'A × B + C' में A का C से क्या संबंध है?",
                opts: ['Mother', 'Sister', 'Grandmother', 'Paternal Aunt (Bua)'],
                optsHi: ['माता', 'बहन', 'दादी', 'बुआ'],
                ans: 3,
                exp: 'B + C ⇒ B is the father of C. A × B ⇒ A is the sister of B. Father’s sister is Paternal Aunt (Bua).',
                expHi: 'B, C का पिता है और A, B की बहन है। पिता की बहन बुआ होती है।'
            }
        ],

        'General Awareness': [
            {
                id: 'gs_01', section: 'General Awareness', chapterId: 'gs_polity', topic: 'Indian Polity',
                difficulty: 'easy', source: 'warbook',
                q: 'Under which Article of the Indian Constitution is the Finance Commission constituted by the President of India every five years?',
                qHi: 'भारतीय संविधान के किस अनुच्छेद के अंतर्गत भारत के राष्ट्रपति द्वारा प्रत्येक पाँच वर्ष में वित्त आयोग का गठन किया जाता है?',
                opts: ['Article 324', 'Article 280', 'Article 110', 'Article 356'],
                optsHi: ['अनुच्छेद 324', 'अनुच्छेद 280', 'अनुच्छेद 110', 'अनुच्छेद 356'],
                ans: 1,
                exp: 'Article 280 provides for the Finance Commission. (Article 324: Election Commission, Article 110: Money Bill, Article 356: President’s Rule).',
                expHi: 'अनुच्छेद 280 वित्त आयोग से संबंधित है। (324: चुनाव आयोग, 110: धन विधेयक, 356: राष्ट्रपति शासन)।'
            },
            {
                id: 'gs_02', section: 'General Awareness', chapterId: 'gs_polity', topic: 'Constitutional Amendments',
                difficulty: 'easy', source: 'warbook',
                q: 'Which Constitutional Amendment Act added Fundamental Duties (Part IV-A, Article 51A) on the recommendation of the Swaran Singh Committee?',
                qHi: 'स्वर्ण सिंह समिति की सिफारिश पर किस संविधान संशोधन अधिनियम द्वारा मौलिक कर्तव्यों (भाग IV-A, अनुच्छेद 51A) को जोड़ा गया?',
                opts: ['44th Amendment Act, 1978', '86th Amendment Act, 2002', '42nd Amendment Act, 1976', '73rd Amendment Act, 1992'],
                optsHi: ['44वाँ संशोधन अधिनियम, 1978', '86वाँ संशोधन अधिनियम, 2002', '42वाँ संशोधन अधिनियम, 1976', '73वाँ संशोधन अधिनियम, 1992'],
                ans: 2,
                exp: 'The 42nd Amendment Act, 1976 added 10 Fundamental Duties; the 11th duty was added by the 86th Amendment Act, 2002.',
                expHi: '42वें संशोधन अधिनियम, 1976 द्वारा 10 मौलिक कर्तव्य जोड़े गए थे; 11वाँ कर्तव्य 86वें संशोधन, 2002 द्वारा जोड़ा गया।'
            },
            {
                id: 'gs_03', section: 'General Awareness', chapterId: 'gs_hist', topic: 'Modern History',
                difficulty: 'easy', source: 'warbook',
                q: "Who presided over the historic Lahore Session of the Indian National Congress in December 1929 where the 'Purna Swaraj' resolution was passed?",
                qHi: "दिसंबर 1929 में भारतीय राष्ट्रीय कांग्रेस के ऐतिहासिक लाहौर अधिवेशन की अध्यक्षता किसने की थी, जहाँ 'पूर्ण स्वराज' का प्रस्ताव पारित हुआ था?",
                opts: ['Jawaharlal Nehru', 'Subhas Chandra Bose', 'Sardar Vallabhbhai Patel', 'Motilal Nehru'],
                optsHi: ['जवाहरलाल नेहरू', 'सुभाष चंद्र बोस', 'सरदार वल्लभभाई पटेल', 'मोतीलाल नेहरू'],
                ans: 0,
                exp: 'Jawaharlal Nehru presided over the December 1929 Lahore INC session, declaring Purna Swaraj.',
                expHi: 'दिसंबर 1929 के लाहौर कांग्रेस अधिवेशन की अध्यक्षता जवाहरलाल नेहरू ने की थी।'
            },
            {
                id: 'gs_04', section: 'General Awareness', chapterId: 'gs_sci', topic: 'Biology — Vitamins',
                difficulty: 'easy', source: 'pyq',
                q: 'Which vitamin is water-soluble and its deficiency causes Scurvy (bleeding gums)?',
                qHi: 'कौन-सा विटामिन जल में घुलनशील है और इसकी कमी से स्कर्वी (मसूड़ों से खून आना) रोग होता है?',
                opts: ['Vitamin A (Retinol)', 'Vitamin D (Calciferol)', 'Vitamin K (Phylloquinone)', 'Vitamin C (Ascorbic Acid)'],
                optsHi: ['विटामिन A (रेटिनॉल)', 'विटामिन D (कैल्सीफेरॉल)', 'विटामिन K (फिलोक्विनोन)', 'विटामिन C (एस्कॉर्बिक अम्ल)'],
                ans: 3,
                exp: 'Vitamins B and C are water-soluble. Deficiency of Vitamin C (Ascorbic Acid) causes Scurvy.',
                expHi: 'विटामिन B और C जल में घुलनशील हैं। विटामिन C (एस्कॉर्बिक अम्ल) की कमी से स्कर्वी होता है।'
            },
            {
                id: 'gs_05', section: 'General Awareness', chapterId: 'gs_geo', topic: 'Geography & National Parks',
                difficulty: 'easy', source: 'warbook',
                q: 'Which is the only floating National Park in the world, located on Loktak Lake in Manipur?',
                qHi: 'मणिपुर की लोकटक झील पर स्थित विश्व का एकमात्र तैरता हुआ राष्ट्रीय उद्यान कौन-सा है?',
                opts: ['Namdapha National Park', 'Keibul Lamjao National Park', 'Kaziranga National Park', 'Manas National Park'],
                optsHi: ['नामदफा राष्ट्रीय उद्यान', 'केबुल लामजाओ राष्ट्रीय उद्यान', 'काजीरंगा राष्ट्रीय उद्यान', 'मानस राष्ट्रीय उद्यान'],
                ans: 1,
                exp: 'Keibul Lamjao National Park in Manipur is the world’s only floating national park, home to the endangered Sangai deer.',
                expHi: 'मणिपुर का केबुल लामजाओ राष्ट्रीय उद्यान विश्व का एकमात्र तैरता हुआ राष्ट्रीय उद्यान है, जो संगाई हिरण के लिए प्रसिद्ध है।'
            },
            {
                id: 'gs_06', section: 'General Awareness', chapterId: 'gs_polity', topic: 'Writ Jurisdiction',
                difficulty: 'moderate', source: 'pyq',
                q: 'Under which Article can a citizen move directly to the Supreme Court for the enforcement of Fundamental Rights (called the "Heart and Soul of the Constitution" by Dr. B.R. Ambedkar)?',
                qHi: 'मौलिक अधिकारों के प्रवर्तन के लिए कोई नागरिक किस अनुच्छेद के तहत सीधे सर्वोच्च न्यायालय जा सकता है (जिसे डॉ. बी.आर. अंबेडकर ने "संविधान की आत्मा" कहा)?',
                opts: ['Article 226', 'Article 19', 'Article 32', 'Article 14'],
                optsHi: ['अनुच्छेद 226', 'अनुच्छेद 19', 'अनुच्छेद 32', 'अनुच्छेद 14'],
                ans: 2,
                exp: 'Article 32 empowers the Supreme Court to issue writs (Habeas Corpus, Mandamus, Prohibition, Certiorari, Quo Warranto). High Courts issue writs under Article 226.',
                expHi: 'अनुच्छेद 32 के तहत सर्वोच्च न्यायालय और अनुच्छेद 226 के तहत उच्च न्यायालय रिट जारी कर सकते हैं।'
            },
            {
                id: 'gs_07', section: 'General Awareness', chapterId: 'gs_hist', topic: 'Ancient History',
                difficulty: 'moderate', source: 'warbook',
                q: 'The famous "Great Bath" (महास्नानागार) was excavated at which Harappan / Indus Valley Civilization site?',
                qHi: 'प्रसिद्ध "महास्नानागार" (Great Bath) की खुदाई किस हड़प्पा / सिंधु घाटी सभ्यता स्थल से हुई थी?',
                opts: ['Mohenjo-daro', 'Lothal', 'Kalibangan', 'Dholavira'],
                optsHi: ['मोहनजोदड़ो', 'लोथल', 'कालीबंगा', 'धोलावीरा'],
                ans: 0,
                exp: 'The Great Bath was discovered at Mohenjo-daro (present-day Sindh, Pakistan). Lothal is famous for its dockyard.',
                expHi: 'महास्नानागार मोहनजोदड़ो से प्राप्त हुआ था, जबकि लोथल अपने गोदीवाड़ा (डॉकयार्ड) के लिए प्रसिद्ध है।'
            },
            {
                id: 'gs_08', section: 'General Awareness', chapterId: 'gs_hist', topic: 'Medieval History',
                difficulty: 'moderate', source: 'pyq',
                q: 'The First Battle of Panipat (1526), which laid the foundation of the Mughal Empire in India, was fought between Babur and whom?',
                qHi: 'पानीपत का प्रथम युद्ध (1526), जिसने भारत में मुगल साम्राज्य की नींव रखी, बाबर और किसके बीच लड़ा गया था?',
                opts: ['Rana Sanga', 'Sher Shah Suri', 'Hemu', 'Ibrahim Lodi'],
                optsHi: ['राणा सांगा', 'शेरशाह सूरी', 'हेमू', 'इब्राहिम लोदी'],
                ans: 3,
                exp: 'On 21 April 1526, Babur defeated Ibrahim Lodi (the last ruler of the Delhi Sultanate) in the First Battle of Panipat.',
                expHi: '21 अप्रैल 1526 को बाबर ने दिल्ली सल्तनत के अंतिम शासक इब्राहिम लोदी को हराया था।'
            },
            {
                id: 'gs_09', section: 'General Awareness', chapterId: 'gs_geo', topic: 'Indian Rivers',
                difficulty: 'moderate', source: 'pyq',
                q: 'Which of the following Peninsular rivers flows WESTWARD into the Arabian Sea through a rift valley?',
                qHi: 'निम्नलिखित में से कौन-सी प्रायद्वीपीय नदी भ्रंश घाटी (rift valley) से होकर पश्चिम की ओर अरब सागर में गिरती है?',
                opts: ['Godavari', 'Narmada', 'Krishna', 'Kaveri'],
                optsHi: ['गोदावरी', 'नर्मदा', 'कृष्णा', 'कावेरी'],
                ans: 1,
                exp: 'Narmada (and Tapi) flow westward through rift valleys between the Vindhya and Satpura ranges into the Arabian Sea, forming estuaries.',
                expHi: 'नर्मदा और तापी नदियाँ भ्रंश घाटी से होकर पश्चिम की ओर अरब सागर में गिरती हैं।'
            },
            {
                id: 'gs_10', section: 'General Awareness', chapterId: 'gs_geo', topic: 'Indian Census 2011',
                difficulty: 'moderate', source: 'warbook',
                q: 'According to Census 2011, which Indian state recorded the HIGHEST literacy rate?',
                qHi: 'जनगणना 2011 के अनुसार किस भारतीय राज्य में साक्षरता दर सबसे अधिक दर्ज की गई थी?',
                opts: ['Mizoram', 'Goa', 'Kerala', 'Tripura'],
                optsHi: ['मिजोरम', 'गोवा', 'केरल', 'त्रिपुरा'],
                ans: 2,
                exp: 'Kerala had the highest literacy rate at 94.00% (followed by Lakshadweep among UTs and Mizoram among states). Bihar had the lowest.',
                expHi: 'केरल में सर्वाधिक 94.00% साक्षरता दर दर्ज की गई थी, जबकि बिहार में सबसे कम थी।'
            },
            {
                id: 'gs_11', section: 'General Awareness', chapterId: 'gs_sci', topic: 'Physics — SI Units',
                difficulty: 'easy', source: 'pyq',
                q: 'What is the SI unit of Electric Resistance?',
                qHi: 'विद्युत प्रतिरोध (Electric Resistance) का SI मात्रक क्या है?',
                opts: ['Ohm (Ω)', 'Volt (V)', 'Ampere (A)', 'Watt (W)'],
                optsHi: ['ओम (Ω)', 'वोल्ट (V)', 'एम्पियर (A)', 'वाट (W)'],
                ans: 0,
                exp: 'Ohm (Ω) is the SI unit of electrical resistance (R = V / I). Volt = Potential difference, Ampere = Current, Watt = Power.',
                expHi: 'ओम (Ω) विद्युत प्रतिरोध का SI मात्रक है। वोल्ट विभवांतर, एम्पियर धारा और वाट शक्ति का मात्रक है।'
            },
            {
                id: 'gs_12', section: 'General Awareness', chapterId: 'gs_sci', topic: 'Chemistry — Common Salts',
                difficulty: 'moderate', source: 'pyq',
                q: 'What is the chemical formula of Baking Soda (Sodium Hydrogen Carbonate)?',
                qHi: 'बेकिंग सोडा (सोडियम हाइड्रोजन कार्बोनेट) का रासायनिक सूत्र क्या है?',
                opts: ['Na₂CO₃·10H₂O', 'CaOCl₂', 'NaOH', 'NaHCO₃'],
                optsHi: ['Na₂CO₃·10H₂O', 'CaOCl₂', 'NaOH', 'NaHCO₃'],
                ans: 3,
                exp: 'Baking Soda is NaHCO₃ (Sodium Bicarbonate). Washing Soda is Na₂CO₃·10H₂O; Bleaching Powder is CaOCl₂.',
                expHi: 'बेकिंग सोडा का सूत्र NaHCO₃ है। धोवन सोडा Na₂CO₃·10H₂O और ब्लीचिंग पाउडर CaOCl₂ होता है।'
            },
            {
                id: 'gs_13', section: 'General Awareness', chapterId: 'gs_static', topic: 'Classical Dances of India',
                difficulty: 'moderate', source: 'warbook',
                q: 'Sattriya, recognized as a classical dance form by the Sangeet Natak Akademi in 2000, originated in which Indian state?',
                qHi: 'सत्रिया, जिसे वर्ष 2000 में संगीत नाटक अकादमी द्वारा शास्त्रीय नृत्य के रूप में मान्यता दी गई, किस भारतीय राज्य से संबंधित है?',
                opts: ['Manipur', 'Assam', 'Odisha', 'Kerala'],
                optsHi: ['मणिपुर', 'असम', 'ओडिशा', 'केरल'],
                ans: 1,
                exp: 'Sattriya originated in the monasteries (Sattras) of Assam, introduced by the 15th-century Vaishnava saint Srimanta Sankardeva.',
                expHi: 'सत्रिया असम का शास्त्रीय नृत्य है, जिसकी शुरुआत 15वीं शताब्दी में संत श्रीमंत शंकरदेव ने की थी।'
            },
            {
                id: 'gs_14', section: 'General Awareness', chapterId: 'gs_static', topic: 'Static GK — Musical Instruments',
                difficulty: 'hard', source: 'warbook',
                q: 'Pandit Shivkumar Sharma was globally renowned for playing which Indian classical musical instrument?',
                qHi: 'पंडित शिवकुमार शर्मा किस भारतीय शास्त्रीय वाद्य यंत्र के वादन के लिए विश्व प्रसिद्ध थे?',
                opts: ['Sarod', 'Sitar', 'Santoor', 'Shehnai'],
                optsHi: ['सरोद', 'सितार', 'संतूर', 'शहनाई'],
                ans: 2,
                exp: 'Pandit Shivkumar Sharma popularized the Kashmiri Santoor on the global classical stage. (Ustad Bismillah Khan = Shehnai, Pt. Ravi Shankar = Sitar).',
                expHi: 'पंडित शिवकुमार शर्मा संतूर वादक थे। (बिस्मिल्लाह खान = शहनाई, पं. रविशंकर = सितार)।'
            },
            {
                id: 'gs_15', section: 'General Awareness', chapterId: 'gs_econ', topic: 'Five Year Plans',
                difficulty: 'moderate', source: 'pyq',
                q: 'The Second Five-Year Plan (1956–1961) of India, focused on rapid industrialization, was based on which economic model?',
                qHi: 'भारत की द्वितीय पंचवर्षीय योजना (1956–1961), जो तीव्र औद्योगीकरण पर केंद्रित थी, किस आर्थिक मॉडल पर आधारित थी?',
                opts: ['P.C. Mahalanobis Model', 'Harrod-Domar Model', 'Gadgil Formula', 'Keynesian Model'],
                optsHi: ['पी.सी. महालनोबिस मॉडल', 'हैरोड-डोमर मॉडल', 'गाडगिल फॉर्मूला', 'कीन्सियन मॉडल'],
                ans: 0,
                exp: 'First FYP (1951–56) followed the Harrod-Domar Model (agriculture focus), while Second FYP (1956–61) followed the P.C. Mahalanobis Model (heavy industries).',
                expHi: 'प्रथम पंचवर्षीय योजना हैरोड-डोमर मॉडल पर और द्वितीय योजना पी.सी. महालनोबिस मॉडल पर आधारित थी।'
            },
            {
                id: 'gs_16', section: 'General Awareness', chapterId: 'gs_econ', topic: 'RBI & Monetary Policy',
                difficulty: 'hard', source: 'fresh',
                q: 'What is the rate at which the Reserve Bank of India (RBI) lends short-term funds to commercial banks against government securities called?',
                qHi: 'वह दर जिस पर भारतीय रिज़र्व बैंक (RBI) सरकारी प्रतिभूतियों के बदले वाणिज्यिक बैंकों को अल्पकालिक ऋण देता है, क्या कहलाती है?',
                opts: ['Reverse Repo Rate', 'Cash Reserve Ratio (CRR)', 'Statutory Liquidity Ratio (SLR)', 'Repo Rate'],
                optsHi: ['रिवर्स रेपो दर', 'नकद आरक्षित अनुपात (CRR)', 'वैधानिक तरलता अनुपात (SLR)', 'रेपो दर'],
                ans: 3,
                exp: 'Repo Rate is the rate at which RBI lends to commercial banks. Reverse Repo Rate is the rate at which RBI absorbs liquidity from banks.',
                expHi: 'रेपो दर वह दर है जिस पर RBI बैंकों को ऋण देता है, और रिवर्स रेपो दर पर RBI बैंकों से धन लेता है।'
            },
            {
                id: 'gs_17', section: 'General Awareness', chapterId: 'gs_polity', topic: 'Schedules of Constitution',
                difficulty: 'moderate', source: 'pyq',
                q: 'Which Schedule of the Indian Constitution contains provisions regarding disqualification of legislators on grounds of Defection (Anti-Defection Law)?',
                qHi: 'भारतीय संविधान की किस अनुसूची में दल-बदल के आधार पर अयोग्यता (दल-बदल विरोधी कानून) के प्रावधान हैं?',
                opts: ['Eighth Schedule', 'Tenth Schedule', 'Eleventh Schedule', 'Seventh Schedule'],
                optsHi: ['आठवीं अनुसूची', 'दसवीं अनुसूची', 'ग्यारहवीं अनुसूची', 'सातवीं अनुसूची'],
                ans: 1,
                exp: 'The Tenth Schedule was inserted by the 52nd Constitutional Amendment Act, 1985 (Anti-Defection Law).',
                expHi: 'दसवीं अनुसूची को 52वें संविधान संशोधन अधिनियम, 1985 द्वारा जोड़ा गया था।'
            },
            {
                id: 'gs_18', section: 'General Awareness', chapterId: 'gs_sci', topic: 'Biology — Cell Organelles',
                difficulty: 'easy', source: 'pyq',
                q: 'Which cell organelle is known as the "Suicide Bag of the Cell" because it contains hydrolytic digestive enzymes?',
                qHi: 'किस कोशिकांग को "कोशिका की आत्मघाती थैली" कहा जाता है क्योंकि इसमें पाचक एंजाइम होते हैं?',
                opts: ['Mitochondria', 'Ribosome', 'Lysosome', 'Golgi Apparatus'],
                optsHi: ['माइटोकॉन्ड्रिया', 'राइबोसोम', 'लाइसोसोम', 'गॉल्जीकाय'],
                ans: 2,
                exp: 'Lysosomes contain digestive enzymes that break down worn-out cell parts. Mitochondria = Powerhouse; Ribosome = Protein factory.',
                expHi: 'लाइसोसोम को आत्मघाती थैली, माइटोकॉन्ड्रिया को ऊर्जा गृह और राइबोसोम को प्रोटीन फैक्ट्री कहा जाता है।'
            },
            {
                id: 'gs_19', section: 'General Awareness', chapterId: 'gs_static', topic: 'Festivals of India',
                difficulty: 'moderate', source: 'warbook',
                q: 'The "Hornbill Festival", also known as the "Festival of Festivals", is celebrated annually in December in which state?',
                qHi: '"हॉर्नबिल महोत्सव", जिसे "त्योहारों का त्योहार" भी कहा जाता है, प्रतिवर्ष दिसंबर में किस राज्य में मनाया जाता है?',
                opts: ['Nagaland', 'Arunachal Pradesh', 'Meghalaya', 'Sikkim'],
                optsHi: ['नागालैंड', 'अरुणाचल प्रदेश', 'मेघालय', 'सिक्किम'],
                ans: 0,
                exp: 'The Hornbill Festival is celebrated from 1–10 December every year at Kisama Heritage Village in Nagaland.',
                expHi: 'हॉर्नबिल महोत्सव प्रतिवर्ष 1 से 10 दिसंबर तक नागालैंड में मनाया जाता है।'
            },
            {
                id: 'gs_20', section: 'General Awareness', chapterId: 'gs_hist', topic: 'Social Reform Movements',
                difficulty: 'hard', source: 'warbook',
                q: 'Who founded the "Satyashodhak Samaj" (Truth-Seekers Society) in Pune in 1873 to champion social equality and women’s education?',
                qHi: 'सामाजिक समानता और महिला शिक्षा को बढ़ावा देने के लिए 1873 में पुणे में "सत्यशोधक समाज" की स्थापना किसने की थी?',
                opts: ['Swami Dayananda Saraswati', 'Raja Ram Mohan Roy', 'Ishwar Chandra Vidyasagar', 'Jyotirao Phule'],
                optsHi: ['स्वामी दयानंद सरस्वती', 'राजा राममोहन राय', 'ईश्वर चंद्र विद्यासागर', 'ज्योतिराव फुले'],
                ans: 3,
                exp: 'Mahatma Jyotirao Phule founded Satyashodhak Samaj in 1873 and authored the famous book "Gulamgiri".',
                expHi: 'महात्मा ज्योतिराव फुले ने 1873 में सत्यशोधक समाज की स्थापना की और प्रसिद्ध पुस्तक "गुलामगिरी" लिखी।'
            }
        ],

        'Quantitative Aptitude': [
            {
                id: 'qa_01', section: 'Quantitative Aptitude', chapterId: 'qa_si_ci', topic: 'Compound Interest',
                difficulty: 'moderate', source: 'pyq',
                q: 'If a sum of money becomes ₹6,400 in 4 years and ₹8,000 in 8 years at a certain rate of compound interest compounded annually, find the principal amount.',
                qHi: 'यदि कोई धनराशि वार्षिक चक्रवृद्धि ब्याज की एक निश्चित दर पर 4 वर्षों में ₹6,400 और 8 वर्षों में ₹8,000 हो जाती है, तो मूलधन ज्ञात कीजिए।',
                opts: ['₹5,000', '₹5,120', '₹5,240', '₹4,800'],
                optsHi: ['₹5,000', '₹5,120', '₹5,240', '₹4,800'],
                ans: 1,
                exp: 'For equal 4-year intervals, growth factor = 8000 / 6400 = 5/4.\nPrincipal × (5/4) = 6400 ⇒ Principal = 6400 × (4/5) = ₹5,120.',
                expHi: 'समान 4 वर्ष के अंतराल में गुणांक = 8000/6400 = 5/4। अतः मूलधन = 6400 × 4/5 = ₹5,120।'
            },
            {
                id: 'qa_02', section: 'Quantitative Aptitude', chapterId: 'qa_geom', topic: 'Geometry — Thales Theorem',
                difficulty: 'easy', source: 'pyq',
                q: 'In ΔABC, DE is parallel to BC such that AD : DB = 3 : 5. If AC = 5.6 cm, find the length of AE.',
                qHi: 'ΔABC में, DE ∥ BC इस प्रकार है कि AD : DB = 3 : 5 है। यदि AC = 5.6 सेमी है, तो AE की लंबाई ज्ञात कीजिए।',
                opts: ['2.4 cm', '1.8 cm', '2.1 cm', '3.5 cm'],
                optsHi: ['2.4 सेमी', '1.8 सेमी', '2.1 सेमी', '3.5 सेमी'],
                ans: 2,
                exp: 'By Basic Proportionality Theorem: AE / AC = AD / (AD + DB) = 3 / 8.\nAE = (3/8) × 5.6 = 2.1 cm.',
                expHi: 'थेल्स प्रमेय से: AE / AC = AD / AB = 3 / 8 ⇒ AE = (3/8) × 5.6 = 2.1 सेमी।'
            },
            {
                id: 'qa_03', section: 'Quantitative Aptitude', chapterId: 'qa_geom', topic: 'Geometry — Incenter',
                difficulty: 'easy', source: 'pyq',
                q: 'In ΔABC, the internal bisectors of ∠B and ∠C intersect at O. If ∠BOC = 122°, what is the measure of ∠A?',
                qHi: 'ΔABC में ∠B और ∠C के आंतरिक समद्विभाजक बिंदु O पर मिलते हैं। यदि ∠BOC = 122° है, तो ∠A का माप क्या होगा?',
                opts: ['64°', '58°', '61°', '68°'],
                optsHi: ['64°', '58°', '61°', '68°'],
                ans: 0,
                exp: 'Formula: ∠BOC = 90° + ∠A/2 ⇒ 122° − 90° = ∠A/2 ⇒ ∠A = 32° × 2 = 64°.',
                expHi: 'सूत्र: ∠BOC = 90° + ∠A/2 ⇒ ∠A/2 = 32° ⇒ ∠A = 64°।'
            },
            {
                id: 'qa_04', section: 'Quantitative Aptitude', chapterId: 'qa_perc', topic: 'Profit, Loss & Discount',
                difficulty: 'easy', source: 'pyq',
                q: 'A shopkeeper marks his goods 40% above the cost price and allows a discount of 15% on the marked price. What is his net profit percentage?',
                qHi: 'एक दुकानदार अपने माल पर क्रय मूल्य से 40% अधिक अंकित करता है और अंकित मूल्य पर 15% की छूट देता है। उसका शुद्ध लाभ प्रतिशत क्या है?',
                opts: ['21%', '25%', '17.5%', '19%'],
                optsHi: ['21%', '25%', '17.5%', '19%'],
                ans: 3,
                exp: 'Let CP = 100. MP = 140. SP = 140 × 0.85 = 119. Net Profit % = 19%.',
                expHi: 'माना क्रय मूल्य = 100, अंकित मूल्य = 140, विक्रय मूल्य = 140 × 0.85 = 119 ⇒ लाभ = 19%।'
            },
            {
                id: 'qa_05', section: 'Quantitative Aptitude', chapterId: 'qa_alg', topic: 'Algebra',
                difficulty: 'easy', source: 'pyq',
                q: 'If x + (1/x) = 5, find the value of x³ + (1/x³).',
                qHi: 'यदि x + (1/x) = 5 है, तो x³ + (1/x³) का मान ज्ञात कीजिए।',
                opts: ['125', '110', '115', '140'],
                optsHi: ['125', '110', '115', '140'],
                ans: 1,
                exp: 'If x + 1/x = k, then x³ + 1/x³ = k³ − 3k = 5³ − 3(5) = 125 − 15 = 110.',
                expHi: 'सूत्र: k³ − 3k = 125 − 15 = 110।'
            },
            {
                id: 'qa_06', section: 'Quantitative Aptitude', chapterId: 'qa_tsw', topic: 'Time & Work',
                difficulty: 'moderate', source: 'pyq',
                q: 'A can complete a piece of work in 12 days and B can complete the same work in 18 days. They start working together, and after 4 days A leaves. In how many days will B finish the remaining work?',
                qHi: 'A किसी कार्य को 12 दिनों में और B उसी कार्य को 18 दिनों में पूरा कर सकता है। वे एक साथ काम शुरू करते हैं और 4 दिनों बाद A काम छोड़ देता है। शेष कार्य को B अकेले कितने दिनों में पूरा करेगा?',
                opts: ['6 days', '10 days', '8 days', '9 days'],
                optsHi: ['6 दिन', '10 दिन', '8 दिन', '9 दिन'],
                ans: 2,
                exp: 'LCM(12, 18) = 36 units. Efficiency: A = 3, B = 2.\nWork done in 4 days = 4 × (3 + 2) = 20 units. Remaining = 16 units.\nTime taken by B = 16 / 2 = 8 days.',
                expHi: 'कुल कार्य = 36 इकाई (A = 3, B = 2)। 4 दिन में कार्य = 20 इकाई। शेष 16 इकाई कार्य B द्वारा = 16/2 = 8 दिन।'
            },
            {
                id: 'qa_07', section: 'Quantitative Aptitude', chapterId: 'qa_tsw', topic: 'Time, Speed & Distance',
                difficulty: 'moderate', source: 'pyq',
                q: 'A train 180 metres long crosses a platform 220 metres long in 20 seconds. What is the speed of the train in km/h?',
                qHi: '180 मीटर लंबी एक ट्रेन 220 मीटर लंबे प्लेटफॉर्म को 20 सेकंड में पार करती है। ट्रेन की गति किमी/घंटा में क्या है?',
                opts: ['72 km/h', '64 km/h', '80 km/h', '54 km/h'],
                optsHi: ['72 किमी/घंटा', '64 किमी/घंटा', '80 किमी/घंटा', '54 किमी/घंटा'],
                ans: 0,
                exp: 'Total distance = 180 + 220 = 400 m.\nSpeed = 400 / 20 = 20 m/s = 20 × (18/5) = 72 km/h.',
                expHi: 'कुल दूरी = 180 + 220 = 400 मीटर। गति = 400/20 = 20 मी/से = 20 × 18/5 = 72 किमी/घंटा।'
            },
            {
                id: 'qa_08', section: 'Quantitative Aptitude', chapterId: 'qa_ratio', topic: 'Ratio & Mixture',
                difficulty: 'moderate', source: 'fresh',
                q: 'A 60-litre mixture of milk and water contains milk and water in the ratio 3 : 2. How many litres of water should be added so that the ratio becomes 1 : 1?',
                qHi: 'दूध और पानी के 60 लीटर मिश्रण में दूध और पानी का अनुपात 3 : 2 है। इसमें कितना लीटर पानी मिलाया जाए कि अनुपात 1 : 1 हो जाए?',
                opts: ['10 litres', '15 litres', '18 litres', '12 litres'],
                optsHi: ['10 लीटर', '15 लीटर', '18 लीटर', '12 लीटर'],
                ans: 3,
                exp: 'Initial Milk = 36 L, Water = 24 L.\nTo make 1 : 1, Water must equal Milk (36 L). Water to add = 36 − 24 = 12 litres.',
                expHi: 'प्रारंभ में दूध = 36 लीटर, पानी = 24 लीटर। अनुपात 1:1 करने के लिए 36 − 24 = 12 लीटर पानी मिलाना होगा।'
            },
            {
                id: 'qa_09', section: 'Quantitative Aptitude', chapterId: 'qa_ratio', topic: 'Average',
                difficulty: 'easy', source: 'pyq',
                q: 'The average weight of 15 students in a class is 42 kg. When the teacher’s weight is included, the average increases by 2 kg. Find the teacher’s weight.',
                qHi: 'एक कक्षा के 15 छात्रों का औसत वजन 42 किग्रा है। शिक्षक का वजन शामिल करने पर औसत 2 किग्रा बढ़ जाता है। शिक्षक का वजन ज्ञात कीजिए।',
                opts: ['72 kg', '74 kg', '70 kg', '68 kg'],
                optsHi: ['72 किग्रा', '74 किग्रा', '70 किग्रा', '68 किग्रा'],
                ans: 1,
                exp: 'New average of 16 people = 44 kg.\nTeacher’s weight = Old avg + (16 × increase) = 42 + (16 × 2) = 74 kg.',
                expHi: 'शिक्षक का वजन = 42 + (16 × 2) = 74 किग्रा।'
            },
            {
                id: 'qa_10', section: 'Quantitative Aptitude', chapterId: 'qa_alg', topic: 'Trigonometry',
                difficulty: 'moderate', source: 'pyq',
                q: 'If tan θ + cot θ = 2, where θ is an acute angle, what is the value of tan⁷θ + cot⁷θ?',
                qHi: 'यदि tan θ + cot θ = 2 (जहाँ θ एक न्यून कोण है), तो tan⁷θ + cot⁷θ का मान क्या होगा?',
                opts: ['1', '14', '2', '0'],
                optsHi: ['1', '14', '2', '0'],
                ans: 2,
                exp: 'tan θ + 1/tan θ = 2 holds when tan θ = 1 (θ = 45°).\nHence tan⁷θ + cot⁷θ = 1⁷ + 1⁷ = 2.',
                expHi: 'tan θ = 1 (θ = 45°) रखने पर संतुष्ट होता है। अतः 1⁷ + 1⁷ = 2।'
            },
            {
                id: 'qa_11', section: 'Quantitative Aptitude', chapterId: 'qa_geom', topic: 'Mensuration 3D',
                difficulty: 'moderate', source: 'pyq',
                q: 'If the radius of a sphere is doubled, by what percentage does its surface area increase?',
                qHi: 'यदि एक गोले की त्रिज्या दोगुनी कर दी जाए, तो उसके पृष्ठीय क्षेत्रफल में कितने प्रतिशत की वृद्धि होगी?',
                opts: ['300%', '200%', '400%', '100%'],
                optsHi: ['300%', '200%', '400%', '100%'],
                ans: 0,
                exp: 'Surface area = 4πr². When r becomes 2r, new area = 4π(2r)² = 4 × original area.\nIncrease = (4 − 1) / 1 × 100% = 300%.',
                expHi: 'त्रिज्या दोगुनी होने पर क्षेत्रफल 4 गुना हो जाता है। अतः वृद्धि = (4−1)×100% = 300%।'
            },
            {
                id: 'qa_12', section: 'Quantitative Aptitude', chapterId: 'qa_perc', topic: 'Percentage — Consumption',
                difficulty: 'easy', source: 'pyq',
                q: 'If the price of sugar increases by 25%, by what percentage must a family reduce its consumption so that expenditure remains unchanged?',
                qHi: 'यदि चीनी के मूल्य में 25% की वृद्धि होती है, तो एक परिवार को खपत में कितने प्रतिशत की कमी करनी चाहिए ताकि खर्च अपरिवर्तित रहे?',
                opts: ['25%', '16.67%', '22.5%', '20%'],
                optsHi: ['25%', '16.67%', '22.5%', '20%'],
                ans: 3,
                exp: 'Price ratio = 4 : 5 ⇒ Consumption ratio = 5 : 4.\nReduction % = (1 / 5) × 100 = 20%.',
                expHi: 'मूल्य 4 से 5 हुआ तो खपत 5 से 4 करनी होगी ⇒ कमी = (1/5)×100 = 20%।'
            },
            {
                id: 'qa_13', section: 'Quantitative Aptitude', chapterId: 'qa_si_ci', topic: 'CI − SI Difference',
                difficulty: 'moderate', source: 'pyq',
                q: 'The difference between Compound Interest and Simple Interest on a certain sum at 10% per annum for 2 years is ₹45. Find the principal.',
                qHi: 'किसी धनराशि पर 10% वार्षिक दर से 2 वर्षों के चक्रवृद्धि ब्याज और साधारण ब्याज का अंतर ₹45 है। मूलधन ज्ञात कीजिए।',
                opts: ['₹4,000', '₹4,500', '₹5,000', '₹4,250'],
                optsHi: ['₹4,000', '₹4,500', '₹5,000', '₹4,250'],
                ans: 1,
                exp: 'For 2 years: CI − SI = P × (R/100)² ⇒ 45 = P × (10/100)² = P / 100 ⇒ P = ₹4,500.',
                expHi: '2 वर्ष के लिए अंतर = P × (R/100)² ⇒ 45 = P/100 ⇒ P = ₹4,500।'
            },
            {
                id: 'qa_14', section: 'Quantitative Aptitude', chapterId: 'qa_alg', topic: 'Number System — Divisibility',
                difficulty: 'hard', source: 'pyq',
                q: 'If the 6-digit number 479x8y is completely divisible by 72, what is the value of (x + y)? (Take the smallest non-negative values)',
                qHi: 'यदि 6-अंकीय संख्या 479x8y संख्या 72 से पूर्णतः विभाज्य है, तो (x + y) का मान क्या होगा?',
                opts: ['10', '6', '8', '12'],
                optsHi: ['10', '6', '8', '12'],
                ans: 2,
                exp: 'Divisible by 72 ⇒ divisible by both 8 and 9.\nLast 3 digits "x8y" must be divisible by 8. For y = 0 or 8: try y=0 → x80 divisible by 8 when x = 0,2,4,6,8.\nSum of digits = 4+7+9+x+8+y = 28 + x + y must be divisible by 9 (36 or 45) ⇒ x + y = 8 (e.g., x=8, y=0 → 880/8=110 ✓; or x=0, y=8 → 088/8=11 ✓). In all valid cases where sum is 36, x + y = 8.',
                expHi: '72 से विभाज्यता के लिए संख्या 8 और 9 दोनों से कटनी चाहिए। अंकों का योग 28 + x + y = 36 ⇒ x + y = 8 (x=0, y=8 या x=8, y=0 दोनों 8 से विभाज्य हैं)।'
            },
            {
                id: 'qa_15', section: 'Quantitative Aptitude', chapterId: 'qa_geom', topic: 'Circle Theorem',
                difficulty: 'hard', source: 'pyq',
                q: 'Two tangents PA and PB are drawn from an external point P to a circle with center O. If ∠APB = 50°, find the measure of ∠OAB.',
                qHi: 'बाहरी बिंदु P से केंद्र O वाले वृत्त पर दो स्पर्श रेखाएँ PA और PB खींची जाती हैं। यदि ∠APB = 50° है, तो ∠OAB का माप ज्ञात कीजिए।',
                opts: ['25°', '50°', '40°', '65°'],
                optsHi: ['25°', '50°', '40°', '65°'],
                ans: 0,
                exp: 'Direct TCS shortcut: ∠OAB = (1/2) × ∠APB = 50° / 2 = 25°.\n(Proof: ∠AOB = 180° − 50° = 130°; in isosceles ΔOAB, ∠OAB = (180°−130°)/2 = 25°).',
                expHi: 'सीधा सूत्र: ∠OAB = ∠APB / 2 = 50° / 2 = 25°।'
            },
            {
                id: 'qa_16', section: 'Quantitative Aptitude', chapterId: 'qa_di', topic: 'Data Interpretation',
                difficulty: 'moderate', source: 'fresh',
                q: 'A company’s quarterly sales (in ₹ Lakh) are: Q1 = 40, Q2 = 55, Q3 = 45, Q4 = 60. What is the central angle representing Q4 in a pie chart?',
                qHi: 'एक कंपनी की तिमाही बिक्री (₹ लाख में): Q1 = 40, Q2 = 55, Q3 = 45, Q4 = 60 है। पाई चार्ट में Q4 का केंद्रीय कोण कितना होगा?',
                opts: ['90°', '100°', '120°', '108°'],
                optsHi: ['90°', '100°', '120°', '108°'],
                ans: 3,
                exp: 'Total sales = 40 + 55 + 45 + 60 = 200.\nCentral angle for Q4 = (60 / 200) × 360° = 108°.',
                expHi: 'कुल बिक्री = 200। Q4 का केंद्रीय कोण = (60 / 200) × 360° = 108°।'
            },
            {
                id: 'qa_17', section: 'Quantitative Aptitude', chapterId: 'qa_tsw', topic: 'Boat & Stream',
                difficulty: 'moderate', source: 'pyq',
                q: 'A boat travels 36 km downstream in 3 hours and 24 km upstream in 4 hours. Find the speed of the boat in still water.',
                qHi: 'एक नाव धारा के अनुकूल 36 किमी की दूरी 3 घंटे में और धारा के प्रतिकूल 24 किमी की दूरी 4 घंटे में तय करती है। शांत जल में नाव की गति ज्ञात कीजिए।',
                opts: ['8 km/h', '9 km/h', '10 km/h', '7.5 km/h'],
                optsHi: ['8 किमी/घंटा', '9 किमी/घंटा', '10 किमी/घंटा', '7.5 किमी/घंटा'],
                ans: 1,
                exp: 'Downstream speed (D) = 36/3 = 12 km/h. Upstream speed (U) = 24/4 = 6 km/h.\nBoat speed = (D + U) / 2 = (12 + 6) / 2 = 9 km/h.',
                expHi: 'अनुकूल गति = 12 किमी/घंटा, प्रतिकूल गति = 6 किमी/घंटा। शांत जल में नाव की गति = (12 + 6)/2 = 9 किमी/घंटा।'
            },
            {
                id: 'qa_18', section: 'Quantitative Aptitude', chapterId: 'qa_perc', topic: 'Successive Discount',
                difficulty: 'easy', source: 'pyq',
                q: 'What is the single equivalent discount for two successive discounts of 20% and 15%?',
                qHi: '20% और 15% की दो क्रमिक छूटों के बराबर एकल छूट कितनी होगी?',
                opts: ['35%', '30%', '32%', '33%'],
                optsHi: ['35%', '30%', '32%', '33%'],
                ans: 2,
                exp: 'Equivalent discount = a + b − (ab / 100) = 20 + 15 − (300 / 100) = 35 − 3 = 32%.',
                expHi: 'एकल छूट = 20 + 15 − (20×15)/100 = 35 − 3 = 32%।'
            },
            {
                id: 'qa_19', section: 'Quantitative Aptitude', chapterId: 'qa_ratio', topic: 'Partnership',
                difficulty: 'hard', source: 'fresh',
                q: 'A and B invest ₹24,000 and ₹36,000 respectively in a business. After 6 months, A doubles his investment. At the end of 1 year, what is the ratio of A’s profit to B’s profit?',
                qHi: 'A और B एक व्यवसाय में क्रमशः ₹24,000 और ₹36,000 निवेश करते हैं। 6 महीने बाद A अपना निवेश दोगुना कर देता है। 1 वर्ष के अंत में A और B के लाभ का अनुपात क्या होगा?',
                opts: ['1 : 1', '3 : 4', '2 : 3', '4 : 3'],
                optsHi: ['1 : 1', '3 : 4', '2 : 3', '4 : 3'],
                ans: 0,
                exp: 'Simplify capitals by dividing by 12,000: A starts with 2, B with 3.\nA’s capital×time = (2×6) + (4×6) = 36.\nB’s capital×time = 3×12 = 36.\nRatio = 36 : 36 = 1 : 1.',
                expHi: 'A का निवेश×समय = 2×6 + 4×6 = 36; B का = 3×12 = 36। अतः लाभ का अनुपात = 1 : 1।'
            },
            {
                id: 'qa_20', section: 'Quantitative Aptitude', chapterId: 'qa_di', topic: 'DI — Percentage Growth',
                difficulty: 'easy', source: 'fresh',
                q: 'In an exam, 1,200 candidates appeared in 2024 and 1,500 appeared in 2025. What is the percentage increase in candidates from 2024 to 2025?',
                qHi: 'एक परीक्षा में 2024 में 1,200 और 2025 में 1,500 अभ्यर्थी शामिल हुए। 2024 से 2025 में कितने प्रतिशत की वृद्धि हुई?',
                opts: ['20%', '30%', '22.5%', '25%'],
                optsHi: ['20%', '30%', '22.5%', '25%'],
                ans: 3,
                exp: 'Increase = 1500 − 1200 = 300.\n% Increase = (300 / 1200) × 100 = 25%.',
                expHi: 'वृद्धि = 300 ⇒ प्रतिशत वृद्धि = (300 / 1200) × 100 = 25%।'
            }
        ],

        'English': [
            {
                id: 'en_01', section: 'English', chapterId: 'en_vocab', topic: 'Synonym',
                difficulty: 'easy', source: 'lastmile',
                q: 'Select the most appropriate SYNONYM of the given word:\nPRAGMATIC',
                opts: ['Idealistic', 'Realistic', 'Theoretical', 'Vague'],
                ans: 1,
                exp: "'Pragmatic' means dealing with things sensibly and realistically based on practical considerations."
            },
            {
                id: 'en_02', section: 'English', chapterId: 'en_vocab', topic: 'Idioms & Phrases',
                difficulty: 'easy', source: 'lastmile',
                q: 'Select the most appropriate meaning of the given idiom:\n"Burn the midnight oil"',
                opts: ['To waste expensive resources', 'To create a sudden dispute', 'To study or work late into the night', 'To reveal a secret unintentionally'],
                ans: 2,
                exp: "'Burn the midnight oil' means to read, study, or work diligently late into the night."
            },
            {
                id: 'en_03', section: 'English', chapterId: 'en_grammar', topic: 'Error Spotting',
                difficulty: 'moderate', source: 'lastmile',
                q: 'Identify the segment which contains a grammatical error:\nNeither the manager nor the employees was present at the annual review meeting.',
                opts: ['Neither the manager', 'nor the employees', 'at the annual review meeting', 'was present'],
                ans: 3,
                exp: "With 'Neither...nor', the verb agrees with the nearer subject ('employees' — plural). Replace 'was present' with 'were present'."
            },
            {
                id: 'en_04', section: 'English', chapterId: 'en_vocab', topic: 'One Word Substitution',
                difficulty: 'easy', source: 'lastmile',
                q: 'Select the option that can be used as a one-word substitute for the given group of words:\nA person who speaks many languages fluently.',
                opts: ['Polyglot', 'Linguist', 'Bilingual', 'Orator'],
                ans: 0,
                exp: 'Polyglot = A person who knows and uses several languages. (Bilingual = two languages; Orator = skilled public speaker).'
            },
            {
                id: 'en_05', section: 'English', chapterId: 'en_voice', topic: 'Active & Passive Voice',
                difficulty: 'easy', source: 'pyq',
                q: 'Select the correct passive form of the given sentence:\nThe chef is preparing a special banquet for the delegates.',
                opts: [
                    'A special banquet has been prepared by the chef for the delegates.',
                    'A special banquet is being prepared by the chef for the delegates.',
                    'A special banquet was being prepared by the chef for the delegates.',
                    'A special banquet is prepared by the chef for the delegates.'
                ],
                ans: 1,
                exp: "Present Continuous Active ('is + V-ing') transforms into Present Continuous Passive ('is/are + being + V3')."
            },
            {
                id: 'en_06', section: 'English', chapterId: 'en_vocab', topic: 'Antonym',
                difficulty: 'moderate', source: 'lastmile',
                q: 'Select the most appropriate ANTONYM of the given word:\nEPHEMERAL',
                opts: ['Fleeting', 'Brief', 'Permanent', 'Fragile'],
                ans: 2,
                exp: "'Ephemeral' means lasting for a very short time. Its exact antonym is 'Permanent' (or enduring)."
            },
            {
                id: 'en_07', section: 'English', chapterId: 'en_grammar', topic: 'Sentence Improvement',
                difficulty: 'moderate', source: 'pyq',
                q: 'Select the option that will improve the underlined segment:\nScarcely had the train left the station [than] it began to pour heavily.',
                opts: ['when', 'then', 'while', 'No improvement required'],
                ans: 0,
                exp: "Correlative conjunction rule: 'Hardly / Scarcely' is always paired with 'when' (whereas 'No sooner' is paired with 'than')."
            },
            {
                id: 'en_08', section: 'English', chapterId: 'en_voice', topic: 'Direct & Indirect Narration',
                difficulty: 'moderate', source: 'pyq',
                q: 'Select the correct indirect form of the given sentence:\nShe said to me, "Have you completed the assignment?"',
                opts: [
                    'She asked me that had I completed the assignment.',
                    'She asked me if I have completed the assignment.',
                    'She told me whether I completed the assignment.',
                    'She asked me if I had completed the assignment.'
                ],
                ans: 3,
                exp: "Yes/No interrogative sentences use 'if/whether' (never 'that'), follow assertive word order (Subject + Verb), and shift Present Perfect → Past Perfect."
            },
            {
                id: 'en_09', section: 'English', chapterId: 'en_vocab', topic: 'Correctly Spelt Word',
                difficulty: 'moderate', source: 'lastmile',
                q: 'Select the CORRECTLY spelt word:',
                opts: ['Accomodation', 'Accommodation', 'Acommodation', 'Accommodetion'],
                ans: 1,
                exp: "Remember double 'c' and double 'm': A-C-C-O-M-M-O-D-A-T-I-O-N."
            },
            {
                id: 'en_10', section: 'English', chapterId: 'en_grammar', topic: 'Prepositions',
                difficulty: 'easy', source: 'lastmile',
                q: 'Fill in the blank with the most appropriate option:\nShe is senior _____ me by three years in the department.',
                opts: ['than', 'from', 'to', 'over'],
                ans: 2,
                exp: "Latin comparative adjectives ending in '-ior' (senior, junior, superior, inferior, prior) always take 'to', never 'than'."
            },
            {
                id: 'en_11', section: 'English', chapterId: 'en_vocab', topic: 'Idioms & Phrases',
                difficulty: 'moderate', source: 'lastmile',
                q: 'Select the most appropriate meaning of the idiom:\n"A bolt from the blue"',
                opts: ['A completely unexpected event', 'A victory achieved easily', 'A severe thunderstorm at night', 'A long-awaited promotion'],
                ans: 0,
                exp: "'A bolt from the blue' refers to a sudden, completely unexpected shock or event."
            },
            {
                id: 'en_12', section: 'English', chapterId: 'en_rc', topic: 'Para Jumbles (PQRS)',
                difficulty: 'hard', source: 'pyq',
                q: 'Rearrange the parts to form a coherent sentence:\nP. to adapt swiftly to changing markets\nQ. modern enterprises must invest\nR. in continuous skill development\nS. if they wish to remain competitive',
                opts: ['Q S R P', 'R Q P S', 'P Q R S', 'Q R P S'],
                ans: 3,
                exp: 'Logical sequence: Q (modern enterprises must invest) → R (in continuous skill development) → P (to adapt swiftly...) → S (if they wish to remain competitive).'
            },
            {
                id: 'en_13', section: 'English', chapterId: 'en_grammar', topic: 'Conditional Sentences',
                difficulty: 'hard', source: 'pyq',
                q: 'Identify the segment containing a grammatical error:\nIf he would have studied harder, he would have cleared the tier-2 exam easily.',
                opts: ['If he would have studied', 'harder, he would have', 'cleared the tier-2 exam', 'easily.'],
                ans: 0,
                exp: "Type-3 Conditional rule: 'If + Subject + had + V3, Subject + would have + V3'. Replace 'If he would have studied' with 'If he had studied'."
            },
            {
                id: 'en_14', section: 'English', chapterId: 'en_vocab', topic: 'One Word Substitution',
                difficulty: 'moderate', source: 'lastmile',
                q: 'Select the one-word substitute for:\nIncapable of making mistakes or being wrong.',
                opts: ['Invincible', 'Infallible', 'Inevitable', 'Incorrigible'],
                ans: 1,
                exp: 'Infallible = incapable of error. (Invincible = undefeated; Inevitable = unavoidable; Incorrigible = impossible to reform).'
            },
            {
                id: 'en_15', section: 'English', chapterId: 'en_rc', topic: 'Cloze Fill-in-the-Blank',
                difficulty: 'moderate', source: 'fresh',
                q: 'Choose the most contextually accurate word:\nDespite repeated warnings from economists, the committee remained _____ about the inflation forecast.',
                opts: ['complacent', 'vigilant', 'meticulous', 'anxious'],
                ans: 0,
                exp: "'Despite repeated warnings' signals contrast: 'complacent' (unconcerned / overly self-satisfied) fits the contrast best."
            },
            {
                id: 'en_16', section: 'English', chapterId: 'en_voice', topic: 'Passive Voice (Imperative)',
                difficulty: 'moderate', source: 'pyq',
                q: 'Select the correct passive form of:\nOpen the main gate immediately.',
                opts: [
                    'The main gate is opened immediately.',
                    'You are requested to open the main gate.',
                    'Let the main gate be opened immediately.',
                    'Let the main gate opened immediately.'
                ],
                ans: 2,
                exp: "Imperative sentences with an object convert using: 'Let + Object + be + V3'."
            },
            {
                id: 'en_17', section: 'English', chapterId: 'en_vocab', topic: 'Synonym',
                difficulty: 'hard', source: 'lastmile',
                q: 'Select the most appropriate SYNONYM of:\nUBIQUITOUS',
                opts: ['Scarce', 'Hidden', 'Ancient', 'Omnipresent'],
                ans: 3,
                exp: "'Ubiquitous' means present, appearing, or found everywhere — synonymous with 'Omnipresent'."
            },
            {
                id: 'en_18', section: 'English', chapterId: 'en_grammar', topic: 'Subject-Verb Agreement',
                difficulty: 'moderate', source: 'lastmile',
                q: 'Fill in the blank:\nThe captain, along with his eleven players, _____ arrived at the stadium.',
                opts: ['have', 'has', 'are', 'were'],
                ans: 1,
                exp: "When subjects are joined by 'along with / as well as / together with', the verb agrees with the FIRST subject ('The captain' — singular) → 'has'."
            },
            {
                id: 'en_19', section: 'English', chapterId: 'en_rc', topic: 'Reading Comprehension Inference',
                difficulty: 'hard', source: 'fresh',
                q: 'Read the short excerpt:\n"Regular timed mocks do not merely test memory; they rewire decision-making under pressure by teaching aspirants which questions to skip within 15 seconds."\nWhat is the central idea of this excerpt?',
                opts: [
                    'Memorizing facts is unnecessary for competitive exams',
                    'Every question in a mock test must be attempted',
                    'Timed mocks improve strategic question-selection under pressure',
                    '15 seconds is enough to solve any SSC question'
                ],
                ans: 2,
                exp: 'The passage highlights that timed mocks train strategic skipping and pressure decision-making rather than pure rote recall.'
            },
            {
                id: 'en_20', section: 'English', chapterId: 'en_vocab', topic: 'Antonym',
                difficulty: 'hard', source: 'lastmile',
                q: 'Select the most appropriate ANTONYM of:\nMITIGATE',
                opts: ['Alleviate', 'Pacify', 'Soothe', 'Aggravate'],
                ans: 3,
                exp: "'Mitigate' means to make less severe or painful. Its antonym is 'Aggravate' (to make worse)."
            }
        ]
    };

    function hashString(str) {
        let h = 2166136261;
        const s = String(str || 'alfa');
        for (let i = 0; i < s.length; i++) {
            h ^= s.charCodeAt(i);
            h = Math.imul(h, 16777619);
        }
        return h >>> 0;
    }

    function mulberry32(seed) {
        let a = seed >>> 0;
        return function () {
            a |= 0; a = a + 0x6D2B79F5 | 0;
            let t = Math.imul(a ^ a >>> 15, 1 | a);
            t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
            return ((t ^ t >>> 14) >>> 0) / 4294967296;
        };
    }

    function seededShuffle(arr, seed) {
        const copy = arr.slice();
        const rand = mulberry32(seed);
        for (let i = copy.length - 1; i > 0; i--) {
            const j = Math.floor(rand() * (i + 1));
            const tmp = copy[i];
            copy[i] = copy[j];
            copy[j] = tmp;
        }
        return copy;
    }

    function shuffleQuestionOptions(qObj, seed) {
        const idxOrder = seededShuffle([0, 1, 2, 3], seed);
        const newOpts = idxOrder.map(i => qObj.opts[i]);
        const newOptsHi = qObj.optsHi ? idxOrder.map(i => qObj.optsHi[i]) : null;
        const newAns = idxOrder.indexOf(qObj.ans);
        return Object.assign({}, qObj, {
            opts: newOpts,
            optsHi: newOptsHi,
            ans: newAns
        });
    }

    const DEFAULT_QUESTIONS = Object.keys(QUESTION_BANK).reduce((acc, sec) => acc.concat(QUESTION_BANK[sec].map(q => Object.assign({}, q))), []);

    function getAllQuestions() {
        return Object.keys(QUESTION_BANK).reduce((acc, sec) => acc.concat(QUESTION_BANK[sec]), []);
    }

    function getDefaultQuestions() {
        return DEFAULT_QUESTIONS.map(q => Object.assign({}, q));
    }

    function setCloudQuestions(list) {
        if (!Array.isArray(list) || list.length === 0) return;
        const freshBank = {
            'Reasoning': [],
            'General Awareness': [],
            'Quantitative Aptitude': [],
            'English': []
        };
        list.forEach(q => {
            if (!q || !q.q || !Array.isArray(q.opts)) return;
            const sec = freshBank[q.section] ? q.section : 'Reasoning';
            freshBank[sec].push(q);
        });
        Object.keys(freshBank).forEach(sec => {
            QUESTION_BANK[sec] = freshBank[sec];
        });
    }

    // Hydrate cached cloud/admin questions immediately for zero-flicker offline-first UX
    try {
        const cachedRaw = localStorage.getItem('alfa_cloud_questions_cache');
        if (cachedRaw) {
            const cachedList = JSON.parse(cachedRaw);
            if (Array.isArray(cachedList) && cachedList.length > 0) {
                setCloudQuestions(cachedList);
            }
        }
    } catch (e) {}

    function getCountsByChapter() {
        const counts = {};
        getAllQuestions().forEach(q => {
            counts[q.chapterId] = (counts[q.chapterId] || 0) + 1;
        });
        return counts;
    }

    function buildTestQuestions(cfg) {
        const seedBase = hashString(cfg.id || 'default_test');

        // Fixed-paper mode: if admin picked exact question IDs for this mock test
        if (Array.isArray(cfg.fixedQuestionIds) && cfg.fixedQuestionIds.length > 0) {
            const allMap = new Map();
            getAllQuestions().forEach(q => allMap.set(q.id, q));
            const fixedPool = [];
            cfg.fixedQuestionIds.forEach((qid, idx) => {
                const found = allMap.get(qid);
                if (found) {
                    fixedPool.push(shuffleQuestionOptions(found, seedBase + idx * 37));
                }
            });
            if (fixedPool.length > 0) return fixedPool;
        }

        const activeSecs = (cfg.sections && cfg.sections.length > 0)
            ? cfg.sections
            : ['Reasoning', 'General Awareness', 'Quantitative Aptitude', 'English'];
        const chapterSet = (cfg.chapterIds && cfg.chapterIds.length > 0) ? new Set(cfg.chapterIds) : null;
        const diffFilter = cfg.difficulty || '';
        const sourceFilter = cfg.source || '';

        // Track previously attempted / wrong question IDs if source filter asks for them
        const attemptedIds = new Set();
        const weakIds = new Set();
        try {
            const hist = JSON.parse(localStorage.getItem('alfa_attempt_history') || '[]');
            hist.forEach(h => {
                if (Array.isArray(h.questions) && h.answers) {
                    h.questions.forEach((q, idx) => {
                        const baseId = String(q.id || '').split('_v')[0];
                        attemptedIds.add(baseId);
                        if (h.answers[idx] === undefined || h.answers[idx] !== q.ans) {
                            weakIds.add(baseId);
                        }
                    });
                }
            });
        } catch (e) {}

        let pool = [];
        activeSecs.forEach((secKey, sIdx) => {
            let list = (QUESTION_BANK[secKey] || []).slice();

            // Apply chapter filter (soft fallback if 0 matches in this section)
            if (chapterSet) {
                const byChap = list.filter(q => chapterSet.has(q.chapterId));
                if (byChap.length > 0) list = byChap;
            }
            // Apply source filter
            if (sourceFilter.includes('Official PYQ')) {
                const bySrc = list.filter(q => q.source === 'pyq' || q.source === 'lastmile' || q.source === 'warbook');
                if (bySrc.length > 0) list = bySrc;
            } else if (sourceFilter.includes('Unattempted')) {
                const byUnatt = list.filter(q => !attemptedIds.has(q.id));
                if (byUnatt.length > 0) list = byUnatt;
            } else if (sourceFilter.includes('Weak') || sourceFilter.includes('Wrong')) {
                const byWeak = list.filter(q => weakIds.has(q.id));
                if (byWeak.length > 0) list = byWeak;
            }
            // Apply difficulty bias
            if (diffFilter.includes('Moderate to Hard')) {
                const hardList = list.filter(q => q.difficulty === 'hard' || q.difficulty === 'moderate');
                if (hardList.length > 0) list = hardList;
            } else if (diffFilter.includes('Easy to Moderate')) {
                const easyList = list.filter(q => q.difficulty === 'easy' || q.difficulty === 'moderate');
                if (easyList.length > 0) list = easyList;
            }

            // Deterministically shuffle questions per test ID so every test has a distinct order/set
            list = seededShuffle(list, seedBase + sIdx * 997);

            // Slice per section if perSectionCount specified
            if (cfg.perSectionCount && list.length > cfg.perSectionCount) {
                list = list.slice(0, cfg.perSectionCount);
            }

            list.forEach((item, qIdx) => {
                pool.push(shuffleQuestionOptions(item, seedBase + sIdx * 131 + qIdx * 37));
            });
        });

        // Respect targetCount for custom generator without artificial duplication beyond pool
        if (cfg.targetCount && cfg.targetCount > 0 && cfg.targetCount < pool.length) {
            // Balanced take across sections
            const perSec = Math.max(1, Math.floor(cfg.targetCount / activeSecs.length));
            const picked = [];
            const leftover = [];
            activeSecs.forEach(secKey => {
                const secItems = pool.filter(q => q.section === secKey);
                secItems.forEach((q, i) => {
                    if (i < perSec) picked.push(q);
                    else leftover.push(q);
                });
            });
            while (picked.length < cfg.targetCount && leftover.length > 0) {
                picked.push(leftover.shift());
            }
            // Keep grouped by section order
            const ordered = [];
            activeSecs.forEach(secKey => {
                picked.filter(q => q.section === secKey).forEach(q => ordered.push(q));
            });
            return ordered.slice(0, cfg.targetCount);
        }

        return pool;
    }

    global.ALFA_BANK = {
        QUESTION_BANK: QUESTION_BANK,
        getAllQuestions: getAllQuestions,
        getDefaultQuestions: getDefaultQuestions,
        setCloudQuestions: setCloudQuestions,
        getTotalCount: function () { return getAllQuestions().length; },
        getCountsByChapter: getCountsByChapter,
        buildTestQuestions: buildTestQuestions,
        escapeHTML: function (str) {
            return String(str == null ? '' : str)
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')
                .replace(/"/g, '&quot;')
                .replace(/'/g, '&#39;');
        }
    };
})(window);
