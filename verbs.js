// Comprehensive Greek Irregular Verbs Database - B1 Level
// Each verb includes all tenses and conjugations with example sentences

const PERSONS = [
    { greek: 'Εγώ', english: 'I' },
    { greek: 'Εσύ', english: 'You (singular)' },
    { greek: 'Αυτός/ή/ό', english: 'He/She/It' },
    { greek: 'Εμείς', english: 'We' },
    { greek: 'Εσείς', english: 'You (plural/formal)' },
    { greek: 'Αυτοί/ές/ά', english: 'They' }
];

const TENSES = {
    present: { name: 'Present', greek: 'Ενεστώτας', description: 'Actions happening now or habitually' },
    past: { name: 'Past Simple', greek: 'Αόριστος', description: 'Completed actions in the past' },
    imperfect: { name: 'Imperfect', greek: 'Παρατατικός', description: 'Ongoing or habitual past actions' },
    future: { name: 'Future Simple', greek: 'Μέλλοντας Στιγμιαίος', description: 'Actions that will happen' },
    perfect: { name: 'Perfect', greek: 'Παρακείμενος', description: 'Past actions with present relevance' },
    pastPerfect: { name: 'Past Perfect', greek: 'Υπερσυντέλικος', description: 'Actions completed before another past action' }
};

const CATEGORIES = {
    motion: 'Motion Verbs',
    state: 'State Verbs',
    action: 'Action Verbs',
    communication: 'Communication',
    perception: 'Perception'
};

const VERBS = [
    // ===== ΕΊΜΑΙ (to be) =====
    {
        id: 'eimai',
        infinitive: 'είμαι',
        translation: 'to be',
        category: 'state',
        difficulty: 1,
        examples: [
            { greek: 'Είμαι φοιτητής στο πανεπιστήμιο.', english: 'I am a student at the university.' },
            { greek: 'Ήμουν πολύ κουρασμένος χθες.', english: 'I was very tired yesterday.' },
            { greek: 'Θα είμαι εκεί στις οχτώ.', english: 'I will be there at eight.' }
        ],
        conjugations: {
            present: ['είμαι', 'είσαι', 'είναι', 'είμαστε', 'είστε/είσαστε', 'είναι'],
            past: ['ήμουν', 'ήσουν', 'ήταν', 'ήμασταν', 'ήσασταν', 'ήταν'],
            imperfect: ['ήμουν', 'ήσουν', 'ήταν', 'ήμασταν', 'ήσασταν', 'ήταν'],
            future: ['θα είμαι', 'θα είσαι', 'θα είναι', 'θα είμαστε', 'θα είστε', 'θα είναι'],
            perfect: ['έχω υπάρξει', 'έχεις υπάρξει', 'έχει υπάρξει', 'έχουμε υπάρξει', 'έχετε υπάρξει', 'έχουν υπάρξει'],
            pastPerfect: ['είχα υπάρξει', 'είχες υπάρξει', 'είχε υπάρξει', 'είχαμε υπάρξει', 'είχατε υπάρξει', 'είχαν υπάρξει']
        }
    },

    // ===== ΕΧΩ (to have) =====
    {
        id: 'echo',
        infinitive: 'έχω',
        translation: 'to have',
        category: 'state',
        difficulty: 1,
        examples: [
            { greek: 'Έχω δύο αδερφές.', english: 'I have two sisters.' },
            { greek: 'Είχα πολλά χρήματα πριν.', english: 'I had a lot of money before.' },
            { greek: 'Θα έχω χρόνο αύριο.', english: 'I will have time tomorrow.' }
        ],
        conjugations: {
            present: ['έχω', 'έχεις', 'έχει', 'έχουμε', 'έχετε', 'έχουν'],
            past: ['είχα', 'είχες', 'είχε', 'είχαμε', 'είχατε', 'είχαν'],
            imperfect: ['είχα', 'είχες', 'είχε', 'είχαμε', 'είχατε', 'είχαν'],
            future: ['θα έχω', 'θα έχεις', 'θα έχει', 'θα έχουμε', 'θα έχετε', 'θα έχουν'],
            perfect: ['έχω είχα', 'έχεις είχα', 'έχει είχα', 'έχουμε είχα', 'έχετε είχα', 'έχουν είχα'],
            pastPerfect: ['είχα είχα', 'είχες είχα', 'είχε είχα', 'είχαμε είχα', 'είχατε είχα', 'είχαν είχα']
        }
    },

    // ===== ΠΑΙΡΝΩ (to take/get) =====
    {
        id: 'pairno',
        infinitive: 'παίρνω',
        translation: 'to take, to get',
        category: 'action',
        difficulty: 2,
        examples: [
            { greek: 'Παίρνω το λεωφορείο κάθε μέρα.', english: 'I take the bus every day.' },
            { greek: 'Πήρα ένα δώρο για τα γενέθλιά της.', english: 'I got a gift for her birthday.' },
            { greek: 'Θα πάρω τηλέφωνο αργότερα.', english: 'I will call later.' }
        ],
        conjugations: {
            present: ['παίρνω', 'παίρνεις', 'παίρνει', 'παίρνουμε', 'παίρνετε', 'παίρνουν'],
            past: ['πήρα', 'πήρες', 'πήρε', 'πήραμε', 'πήρατε', 'πήραν'],
            imperfect: ['έπαιρνα', 'έπαιρνες', 'έπαιρνε', 'παίρναμε', 'παίρνατε', 'έπαιρναν'],
            future: ['θα πάρω', 'θα πάρεις', 'θα πάρει', 'θα πάρουμε', 'θα πάρετε', 'θα πάρουν'],
            perfect: ['έχω πάρει', 'έχεις πάρει', 'έχει πάρει', 'έχουμε πάρει', 'έχετε πάρει', 'έχουν πάρει'],
            pastPerfect: ['είχα πάρει', 'είχες πάρει', 'είχε πάρει', 'είχαμε πάρει', 'είχατε πάρει', 'είχαν πάρει']
        }
    },

    // ===== ΔΙΝΩ (to give) =====
    {
        id: 'dino',
        infinitive: 'δίνω',
        translation: 'to give',
        category: 'action',
        difficulty: 2,
        examples: [
            { greek: 'Δίνω τα βιβλία στον φίλο μου.', english: 'I give the books to my friend.' },
            { greek: 'Έδωσα εξετάσεις χθες.', english: 'I took exams yesterday.' },
            { greek: 'Θα δώσω το καλύτερό μου.', english: 'I will give my best.' }
        ],
        conjugations: {
            present: ['δίνω', 'δίνεις', 'δίνει', 'δίνουμε', 'δίνετε', 'δίνουν'],
            past: ['έδωσα', 'έδωσες', 'έδωσε', 'δώσαμε', 'δώσατε', 'έδωσαν'],
            imperfect: ['έδινα', 'έδινες', 'έδινε', 'δίναμε', 'δίνατε', 'έδιναν'],
            future: ['θα δώσω', 'θα δώσεις', 'θα δώσει', 'θα δώσουμε', 'θα δώσετε', 'θα δώσουν'],
            perfect: ['έχω δώσει', 'έχεις δώσει', 'έχει δώσει', 'έχουμε δώσει', 'έχετε δώσει', 'έχουν δώσει'],
            pastPerfect: ['είχα δώσει', 'είχες δώσει', 'είχε δώσει', 'είχαμε δώσει', 'είχατε δώσει', 'είχαν δώσει']
        }
    },

    // ===== ΛΕΩ (to say/tell) =====
    {
        id: 'leo',
        infinitive: 'λέω',
        translation: 'to say, to tell',
        category: 'communication',
        difficulty: 2,
        examples: [
            { greek: 'Τι λες; Πώς είσαι;', english: 'What do you say? How are you?' },
            { greek: 'Είπα την αλήθεια.', english: 'I told the truth.' },
            { greek: 'Θα σου πω ένα μυστικό.', english: 'I will tell you a secret.' }
        ],
        conjugations: {
            present: ['λέω', 'λες', 'λέει', 'λέμε', 'λέτε', 'λένε'],
            past: ['είπα', 'είπες', 'είπε', 'είπαμε', 'είπατε', 'είπαν'],
            imperfect: ['έλεγα', 'έλεγες', 'έλεγε', 'λέγαμε', 'λέγατε', 'έλεγαν'],
            future: ['θα πω', 'θα πεις', 'θα πει', 'θα πούμε', 'θα πείτε', 'θα πουν'],
            perfect: ['έχω πει', 'έχεις πει', 'έχει πει', 'έχουμε πει', 'έχετε πει', 'έχουν πει'],
            pastPerfect: ['είχα πει', 'είχες πει', 'είχε πει', 'είχαμε πει', 'είχατε πει', 'είχαν πει']
        }
    },

    // ===== ΤΡΩΩ (to eat) =====
    {
        id: 'troo',
        infinitive: 'τρώω',
        translation: 'to eat',
        category: 'action',
        difficulty: 2,
        examples: [
            { greek: 'Τρώω πρωινό στις οχτώ.', english: 'I eat breakfast at eight.' },
            { greek: 'Έφαγα πολύ χθες βράδυ.', english: 'I ate a lot last night.' },
            { greek: 'Θα φάμε έξω απόψε;', english: 'Shall we eat out tonight?' }
        ],
        conjugations: {
            present: ['τρώω', 'τρως', 'τρώει', 'τρώμε', 'τρώτε', 'τρώνε'],
            past: ['έφαγα', 'έφαγες', 'έφαγε', 'φάγαμε', 'φάγατε', 'έφαγαν'],
            imperfect: ['έτρωγα', 'έτρωγες', 'έτρωγε', 'τρώγαμε', 'τρώγατε', 'έτρωγαν'],
            future: ['θα φάω', 'θα φας', 'θα φάει', 'θα φάμε', 'θα φάτε', 'θα φάνε'],
            perfect: ['έχω φάει', 'έχεις φάει', 'έχει φάει', 'έχουμε φάει', 'έχετε φάει', 'έχουν φάει'],
            pastPerfect: ['είχα φάει', 'είχες φάει', 'είχε φάει', 'είχαμε φάει', 'είχατε φάει', 'είχαν φάει']
        }
    },

    // ===== ΠΙΝΩ (to drink) =====
    {
        id: 'pino',
        infinitive: 'πίνω',
        translation: 'to drink',
        category: 'action',
        difficulty: 2,
        examples: [
            { greek: 'Πίνω καφέ κάθε πρωί.', english: 'I drink coffee every morning.' },
            { greek: 'Ήπια πολύ νερό μετά τη γυμναστική.', english: 'I drank a lot of water after exercising.' },
            { greek: 'Θα πιούμε κάτι στην καφετέρια;', english: 'Shall we drink something at the cafe?' }
        ],
        conjugations: {
            present: ['πίνω', 'πίνεις', 'πίνει', 'πίνουμε', 'πίνετε', 'πίνουν'],
            past: ['ήπια', 'ήπιες', 'ήπιε', 'ήπιαμε', 'ήπιατε', 'ήπιαν'],
            imperfect: ['έπινα', 'έπινες', 'έπινε', 'πίναμε', 'πίνατε', 'έπιναν'],
            future: ['θα πιω', 'θα πιεις', 'θα πιει', 'θα πιούμε', 'θα πιείτε', 'θα πιουν'],
            perfect: ['έχω πιει', 'έχεις πιει', 'έχει πιει', 'έχουμε πιει', 'έχετε πιει', 'έχουν πιει'],
            pastPerfect: ['είχα πιει', 'είχες πιει', 'είχε πιει', 'είχαμε πιει', 'είχατε πιει', 'είχαν πιει']
        }
    },

    // ===== ΒΛΕΠΩ (to see/watch) =====
    {
        id: 'vlepo',
        infinitive: 'βλέπω',
        translation: 'to see, to watch',
        category: 'perception',
        difficulty: 2,
        examples: [
            { greek: 'Βλέπω τηλεόραση το βράδυ.', english: 'I watch TV in the evening.' },
            { greek: 'Είδα έναν παλιό φίλο χθες.', english: 'I saw an old friend yesterday.' },
            { greek: 'Θα δούμε μια ταινία;', english: 'Shall we watch a movie?' }
        ],
        conjugations: {
            present: ['βλέπω', 'βλέπεις', 'βλέπει', 'βλέπουμε', 'βλέπετε', 'βλέπουν'],
            past: ['είδα', 'είδες', 'είδε', 'είδαμε', 'είδατε', 'είδαν'],
            imperfect: ['έβλεπα', 'έβλεπες', 'έβλεπε', 'βλέπαμε', 'βλέπατε', 'έβλεπαν'],
            future: ['θα δω', 'θα δεις', 'θα δει', 'θα δούμε', 'θα δείτε', 'θα δουν'],
            perfect: ['έχω δει', 'έχεις δει', 'έχει δει', 'έχουμε δει', 'έχετε δει', 'έχουν δει'],
            pastPerfect: ['είχα δει', 'είχες δει', 'είχε δει', 'είχαμε δει', 'είχατε δει', 'είχαν δει']
        }
    },

    // ===== ΑΚΟΥΩ (to hear/listen) =====
    {
        id: 'akouo',
        infinitive: 'ακούω',
        translation: 'to hear, to listen',
        category: 'perception',
        difficulty: 1,
        examples: [
            { greek: 'Ακούω μουσική όταν διαβάζω.', english: 'I listen to music when I study.' },
            { greek: 'Άκουσα τα νέα στο ραδιόφωνο.', english: 'I heard the news on the radio.' },
            { greek: 'Θα ακούσω τις συμβουλές σου.', english: 'I will listen to your advice.' }
        ],
        conjugations: {
            present: ['ακούω', 'ακούς', 'ακούει', 'ακούμε', 'ακούτε', 'ακούνε'],
            past: ['άκουσα', 'άκουσες', 'άκουσε', 'ακούσαμε', 'ακούσατε', 'άκουσαν'],
            imperfect: ['άκουγα', 'άκουγες', 'άκουγε', 'ακούγαμε', 'ακούγατε', 'άκουγαν'],
            future: ['θα ακούσω', 'θα ακούσεις', 'θα ακούσει', 'θα ακούσουμε', 'θα ακούσετε', 'θα ακούσουν'],
            perfect: ['έχω ακούσει', 'έχεις ακούσει', 'έχει ακούσει', 'έχουμε ακούσει', 'έχετε ακούσει', 'έχουν ακούσει'],
            pastPerfect: ['είχα ακούσει', 'είχες ακούσει', 'είχε ακούσει', 'είχαμε ακούσει', 'είχατε ακούσει', 'είχαν ακούσει']
        }
    },

    // ===== ΚΑΝΩ (to do/make) =====
    {
        id: 'kano',
        infinitive: 'κάνω',
        translation: 'to do, to make',
        category: 'action',
        difficulty: 1,
        examples: [
            { greek: 'Τι κάνεις; Καλά;', english: 'How are you? Well?' },
            { greek: 'Έκανα ένα λάθος.', english: 'I made a mistake.' },
            { greek: 'Θα κάνω ό,τι μπορώ.', english: 'I will do what I can.' }
        ],
        conjugations: {
            present: ['κάνω', 'κάνεις', 'κάνει', 'κάνουμε', 'κάνετε', 'κάνουν'],
            past: ['έκανα', 'έκανες', 'έκανε', 'κάναμε', 'κάνατε', 'έκαναν'],
            imperfect: ['έκανα', 'έκανες', 'έκανε', 'κάναμε', 'κάνατε', 'έκαναν'],
            future: ['θα κάνω', 'θα κάνεις', 'θα κάνει', 'θα κάνουμε', 'θα κάνετε', 'θα κάνουν'],
            perfect: ['έχω κάνει', 'έχεις κάνει', 'έχει κάνει', 'έχουμε κάνει', 'έχετε κάνει', 'έχουν κάνει'],
            pastPerfect: ['είχα κάνει', 'είχες κάνει', 'είχε κάνει', 'είχαμε κάνει', 'είχατε κάνει', 'είχαν κάνει']
        }
    },

    // ===== ΞΕΡΩ (to know) =====
    {
        id: 'xero',
        infinitive: 'ξέρω',
        translation: 'to know',
        category: 'state',
        difficulty: 1,
        examples: [
            { greek: 'Ξέρω ελληνικά.', english: 'I know Greek.' },
            { greek: 'Δεν ήξερα ότι ήσουν εδώ.', english: 'I didn\'t know you were here.' },
            { greek: 'Θα μάθω να ξέρω περισσότερα.', english: 'I will learn to know more.' }
        ],
        conjugations: {
            present: ['ξέρω', 'ξέρεις', 'ξέρει', 'ξέρουμε', 'ξέρετε', 'ξέρουν'],
            past: ['ήξερα', 'ήξερες', 'ήξερε', 'ξέραμε', 'ξέρατε', 'ήξεραν'],
            imperfect: ['ήξερα', 'ήξερες', 'ήξερε', 'ξέραμε', 'ξέρατε', 'ήξεραν'],
            future: ['θα ξέρω', 'θα ξέρεις', 'θα ξέρει', 'θα ξέρουμε', 'θα ξέρετε', 'θα ξέρουν'],
            perfect: ['έχω ξέρει', 'έχεις ξέρει', 'έχει ξέρει', 'έχουμε ξέρει', 'έχετε ξέρει', 'έχουν ξέρει'],
            pastPerfect: ['είχα ξέρει', 'είχες ξέρει', 'είχε ξέρει', 'είχαμε ξέρει', 'είχατε ξέρει', 'είχαν ξέρει']
        }
    },

    // ===== ΘΕΛΩ (to want) =====
    {
        id: 'thelo',
        infinitive: 'θέλω',
        translation: 'to want',
        category: 'state',
        difficulty: 1,
        examples: [
            { greek: 'Θέλω ένα καφέ, παρακαλώ.', english: 'I want a coffee, please.' },
            { greek: 'Ήθελα να σε ρωτήσω κάτι.', english: 'I wanted to ask you something.' },
            { greek: 'Θα θέλω να μείνω περισσότερο.', english: 'I will want to stay longer.' }
        ],
        conjugations: {
            present: ['θέλω', 'θέλεις', 'θέλει', 'θέλουμε', 'θέλετε', 'θέλουν'],
            past: ['ήθελα', 'ήθελες', 'ήθελε', 'θέλαμε', 'θέλατε', 'ήθελαν'],
            imperfect: ['ήθελα', 'ήθελες', 'ήθελε', 'θέλαμε', 'θέλατε', 'ήθελαν'],
            future: ['θα θέλω', 'θα θέλεις', 'θα θέλει', 'θα θέλουμε', 'θα θέλετε', 'θα θέλουν'],
            perfect: ['έχω θελήσει', 'έχεις θελήσει', 'έχει θελήσει', 'έχουμε θελήσει', 'έχετε θελήσει', 'έχουν θελήσει'],
            pastPerfect: ['είχα θελήσει', 'είχες θελήσει', 'είχε θελήσει', 'είχαμε θελήσει', 'είχατε θελήσει', 'είχαν θελήσει']
        }
    },

    // ===== ΜΠΟΡΩ (to be able/can) =====
    {
        id: 'mboro',
        infinitive: 'μπορώ',
        translation: 'to be able, can',
        category: 'state',
        difficulty: 1,
        examples: [
            { greek: 'Μπορώ να σε βοηθήσω;', english: 'Can I help you?' },
            { greek: 'Δεν μπόρεσα να έρθω χθες.', english: 'I couldn\'t come yesterday.' },
            { greek: 'Θα μπορέσω να τελειώσω αύριο.', english: 'I will be able to finish tomorrow.' }
        ],
        conjugations: {
            present: ['μπορώ', 'μπορείς', 'μπορεί', 'μπορούμε', 'μπορείτε', 'μπορούν'],
            past: ['μπόρεσα', 'μπόρεσες', 'μπόρεσε', 'μπορέσαμε', 'μπορέσατε', 'μπόρεσαν'],
            imperfect: ['μπορούσα', 'μπορούσες', 'μπορούσε', 'μπορούσαμε', 'μπορούσατε', 'μπορούσαν'],
            future: ['θα μπορέσω', 'θα μπορέσεις', 'θα μπορέσει', 'θα μπορέσουμε', 'θα μπορέσετε', 'θα μπορέσουν'],
            perfect: ['έχω μπορέσει', 'έχεις μπορέσει', 'έχει μπορέσει', 'έχουμε μπορέσει', 'έχετε μπορέσει', 'έχουν μπορέσει'],
            pastPerfect: ['είχα μπορέσει', 'είχες μπορέσει', 'είχε μπορέσει', 'είχαμε μπορέσει', 'είχατε μπορέσει', 'είχαν μπορέσει']
        }
    },

    // ===== ΠΗΓΑΙΝΩ/ΠΑΩ (to go) =====
    {
        id: 'pao',
        infinitive: 'πάω/πηγαίνω',
        translation: 'to go',
        category: 'motion',
        difficulty: 2,
        examples: [
            { greek: 'Πάω στη δουλειά με το μετρό.', english: 'I go to work by metro.' },
            { greek: 'Πήγα στην Ελλάδα το καλοκαίρι.', english: 'I went to Greece in summer.' },
            { greek: 'Θα πάμε στην παραλία αύριο.', english: 'We will go to the beach tomorrow.' }
        ],
        conjugations: {
            present: ['πάω/πηγαίνω', 'πας/πηγαίνεις', 'πάει/πηγαίνει', 'πάμε/πηγαίνουμε', 'πάτε/πηγαίνετε', 'πάνε/πηγαίνουν'],
            past: ['πήγα', 'πήγες', 'πήγε', 'πήγαμε', 'πήγατε', 'πήγαν'],
            imperfect: ['πήγαινα', 'πήγαινες', 'πήγαινε', 'πηγαίναμε', 'πηγαίνατε', 'πήγαιναν'],
            future: ['θα πάω', 'θα πας', 'θα πάει', 'θα πάμε', 'θα πάτε', 'θα πάνε'],
            perfect: ['έχω πάει', 'έχεις πάει', 'έχει πάει', 'έχουμε πάει', 'έχετε πάει', 'έχουν πάει'],
            pastPerfect: ['είχα πάει', 'είχες πάει', 'είχε πάει', 'είχαμε πάει', 'είχατε πάει', 'είχαν πάει']
        }
    },

    // ===== ΕΡΧΟΜΑΙ (to come) =====
    {
        id: 'erchomai',
        infinitive: 'έρχομαι',
        translation: 'to come',
        category: 'motion',
        difficulty: 2,
        examples: [
            { greek: 'Έρχομαι από την Αθήνα.', english: 'I come from Athens.' },
            { greek: 'Ήρθε η ώρα να φύγουμε.', english: 'The time to leave has come.' },
            { greek: 'Θα έρθω στο πάρτι σου.', english: 'I will come to your party.' }
        ],
        conjugations: {
            present: ['έρχομαι', 'έρχεσαι', 'έρχεται', 'ερχόμαστε', 'έρχεστε', 'έρχονται'],
            past: ['ήρθα', 'ήρθες', 'ήρθε', 'ήρθαμε', 'ήρθατε', 'ήρθαν'],
            imperfect: ['ερχόμουν', 'ερχόσουν', 'ερχόταν', 'ερχόμασταν', 'ερχόσασταν', 'έρχονταν'],
            future: ['θα έρθω', 'θα έρθεις', 'θα έρθει', 'θα έρθουμε', 'θα έρθετε', 'θα έρθουν'],
            perfect: ['έχω έρθει', 'έχεις έρθει', 'έχει έρθει', 'έχουμε έρθει', 'έχετε έρθει', 'έχουν έρθει'],
            pastPerfect: ['είχα έρθει', 'είχες έρθει', 'είχε έρθει', 'είχαμε έρθει', 'είχατε έρθει', 'είχαν έρθει']
        }
    },

    // ===== ΦΕΥΓΩ (to leave) =====
    {
        id: 'fevgo',
        infinitive: 'φεύγω',
        translation: 'to leave',
        category: 'motion',
        difficulty: 2,
        examples: [
            { greek: 'Φεύγω για δουλειά στις οχτώ.', english: 'I leave for work at eight.' },
            { greek: 'Έφυγε χωρίς να πει αντίο.', english: 'He left without saying goodbye.' },
            { greek: 'Θα φύγουμε αύριο το πρωί.', english: 'We will leave tomorrow morning.' }
        ],
        conjugations: {
            present: ['φεύγω', 'φεύγεις', 'φεύγει', 'φεύγουμε', 'φεύγετε', 'φεύγουν'],
            past: ['έφυγα', 'έφυγες', 'έφυγε', 'φύγαμε', 'φύγατε', 'έφυγαν'],
            imperfect: ['έφευγα', 'έφευγες', 'έφευγε', 'φεύγαμε', 'φεύγατε', 'έφευγαν'],
            future: ['θα φύγω', 'θα φύγεις', 'θα φύγει', 'θα φύγουμε', 'θα φύγετε', 'θα φύγουν'],
            perfect: ['έχω φύγει', 'έχεις φύγει', 'έχει φύγει', 'έχουμε φύγει', 'έχετε φύγει', 'έχουν φύγει'],
            pastPerfect: ['είχα φύγει', 'είχες φύγει', 'είχε φύγει', 'είχαμε φύγει', 'είχατε φύγει', 'είχαν φύγει']
        }
    },

    // ===== ΜΕΝΩ (to stay/live) =====
    {
        id: 'meno',
        infinitive: 'μένω',
        translation: 'to stay, to live',
        category: 'state',
        difficulty: 1,
        examples: [
            { greek: 'Μένω στην Αθήνα.', english: 'I live in Athens.' },
            { greek: 'Έμεινα στο ξενοδοχείο τρεις μέρες.', english: 'I stayed at the hotel for three days.' },
            { greek: 'Θα μείνω μαζί σου.', english: 'I will stay with you.' }
        ],
        conjugations: {
            present: ['μένω', 'μένεις', 'μένει', 'μένουμε', 'μένετε', 'μένουν'],
            past: ['έμεινα', 'έμεινες', 'έμεινε', 'μείναμε', 'μείνατε', 'έμειναν'],
            imperfect: ['έμενα', 'έμενες', 'έμενε', 'μέναμε', 'μένατε', 'έμεναν'],
            future: ['θα μείνω', 'θα μείνεις', 'θα μείνει', 'θα μείνουμε', 'θα μείνετε', 'θα μείνουν'],
            perfect: ['έχω μείνει', 'έχεις μείνει', 'έχει μείνει', 'έχουμε μείνει', 'έχετε μείνει', 'έχουν μείνει'],
            pastPerfect: ['είχα μείνει', 'είχες μείνει', 'είχε μείνει', 'είχαμε μείνει', 'είχατε μείνει', 'είχαν μείνει']
        }
    },

    // ===== ΒΡΙΣΚΩ (to find) =====
    {
        id: 'vrisko',
        infinitive: 'βρίσκω',
        translation: 'to find',
        category: 'action',
        difficulty: 2,
        examples: [
            { greek: 'Δεν βρίσκω τα κλειδιά μου.', english: 'I can\'t find my keys.' },
            { greek: 'Βρήκα δουλειά στην Αθήνα.', english: 'I found a job in Athens.' },
            { greek: 'Θα βρεις τη λύση.', english: 'You will find the solution.' }
        ],
        conjugations: {
            present: ['βρίσκω', 'βρίσκεις', 'βρίσκει', 'βρίσκουμε', 'βρίσκετε', 'βρίσκουν'],
            past: ['βρήκα', 'βρήκες', 'βρήκε', 'βρήκαμε', 'βρήκατε', 'βρήκαν'],
            imperfect: ['έβρισκα', 'έβρισκες', 'έβρισκε', 'βρίσκαμε', 'βρίσκατε', 'έβρισκαν'],
            future: ['θα βρω', 'θα βρεις', 'θα βρει', 'θα βρούμε', 'θα βρείτε', 'θα βρουν'],
            perfect: ['έχω βρει', 'έχεις βρει', 'έχει βρει', 'έχουμε βρει', 'έχετε βρει', 'έχουν βρει'],
            pastPerfect: ['είχα βρει', 'είχες βρει', 'είχε βρει', 'είχαμε βρει', 'είχατε βρει', 'είχαν βρει']
        }
    },

    // ===== ΒΑΖΩ (to put) =====
    {
        id: 'vazo',
        infinitive: 'βάζω',
        translation: 'to put',
        category: 'action',
        difficulty: 2,
        examples: [
            { greek: 'Βάζω τα ρούχα στην ντουλάπα.', english: 'I put the clothes in the closet.' },
            { greek: 'Έβαλα τα κλειδιά στο τραπέζι.', english: 'I put the keys on the table.' },
            { greek: 'Θα βάλω μουσική.', english: 'I will put on music.' }
        ],
        conjugations: {
            present: ['βάζω', 'βάζεις', 'βάζει', 'βάζουμε', 'βάζετε', 'βάζουν'],
            past: ['έβαλα', 'έβαλες', 'έβαλε', 'βάλαμε', 'βάλατε', 'έβαλαν'],
            imperfect: ['έβαζα', 'έβαζες', 'έβαζε', 'βάζαμε', 'βάζατε', 'έβαζαν'],
            future: ['θα βάλω', 'θα βάλεις', 'θα βάλει', 'θα βάλουμε', 'θα βάλετε', 'θα βάλουν'],
            perfect: ['έχω βάλει', 'έχεις βάλει', 'έχει βάλει', 'έχουμε βάλει', 'έχετε βάλει', 'έχουν βάλει'],
            pastPerfect: ['είχα βάλει', 'είχες βάλει', 'είχε βάλει', 'είχαμε βάλει', 'είχατε βάλει', 'είχαν βάλει']
        }
    },

    // ===== ΒΓΑΙΝΩ (to exit/go out) =====
    {
        id: 'vgaino',
        infinitive: 'βγαίνω',
        translation: 'to exit, to go out',
        category: 'motion',
        difficulty: 2,
        examples: [
            { greek: 'Βγαίνω έξω κάθε βράδυ.', english: 'I go out every evening.' },
            { greek: 'Βγήκα από το σπίτι νωρίς.', english: 'I left the house early.' },
            { greek: 'Θα βγούμε για φαγητό;', english: 'Shall we go out for food?' }
        ],
        conjugations: {
            present: ['βγαίνω', 'βγαίνεις', 'βγαίνει', 'βγαίνουμε', 'βγαίνετε', 'βγαίνουν'],
            past: ['βγήκα', 'βγήκες', 'βγήκε', 'βγήκαμε', 'βγήκατε', 'βγήκαν'],
            imperfect: ['έβγαινα', 'έβγαινες', 'έβγαινε', 'βγαίναμε', 'βγαίνατε', 'έβγαιναν'],
            future: ['θα βγω', 'θα βγεις', 'θα βγει', 'θα βγούμε', 'θα βγείτε', 'θα βγουν'],
            perfect: ['έχω βγει', 'έχεις βγει', 'έχει βγει', 'έχουμε βγει', 'έχετε βγει', 'έχουν βγει'],
            pastPerfect: ['είχα βγει', 'είχες βγει', 'είχε βγει', 'είχαμε βγει', 'είχατε βγει', 'είχαν βγει']
        }
    },

    // ===== ΜΠΑΙΝΩ (to enter) =====
    {
        id: 'baino',
        infinitive: 'μπαίνω',
        translation: 'to enter',
        category: 'motion',
        difficulty: 2,
        examples: [
            { greek: 'Μπαίνω στο δωμάτιο.', english: 'I enter the room.' },
            { greek: 'Μπήκε χωρίς να χτυπήσει.', english: 'He entered without knocking.' },
            { greek: 'Θα μπω στο πανεπιστήμιο.', english: 'I will enter university.' }
        ],
        conjugations: {
            present: ['μπαίνω', 'μπαίνεις', 'μπαίνει', 'μπαίνουμε', 'μπαίνετε', 'μπαίνουν'],
            past: ['μπήκα', 'μπήκες', 'μπήκε', 'μπήκαμε', 'μπήκατε', 'μπήκαν'],
            imperfect: ['έμπαινα', 'έμπαινες', 'έμπαινε', 'μπαίναμε', 'μπαίνατε', 'έμπαιναν'],
            future: ['θα μπω', 'θα μπεις', 'θα μπει', 'θα μπούμε', 'θα μπείτε', 'θα μπουν'],
            perfect: ['έχω μπει', 'έχεις μπει', 'έχει μπει', 'έχουμε μπει', 'έχετε μπει', 'έχουν μπει'],
            pastPerfect: ['είχα μπει', 'είχες μπει', 'είχε μπει', 'είχαμε μπει', 'είχατε μπει', 'είχαν μπει']
        }
    },

    // ===== ΑΝΕΒΑΙΝΩ (to go up) =====
    {
        id: 'anevaino',
        infinitive: 'ανεβαίνω',
        translation: 'to go up, to climb',
        category: 'motion',
        difficulty: 2,
        examples: [
            { greek: 'Ανεβαίνω τις σκάλες κάθε μέρα.', english: 'I climb the stairs every day.' },
            { greek: 'Ανέβηκα στο βουνό.', english: 'I climbed the mountain.' },
            { greek: 'Θα ανέβω στον τρίτο όροφο.', english: 'I will go up to the third floor.' }
        ],
        conjugations: {
            present: ['ανεβαίνω', 'ανεβαίνεις', 'ανεβαίνει', 'ανεβαίνουμε', 'ανεβαίνετε', 'ανεβαίνουν'],
            past: ['ανέβηκα', 'ανέβηκες', 'ανέβηκε', 'ανεβήκαμε', 'ανεβήκατε', 'ανέβηκαν'],
            imperfect: ['ανέβαινα', 'ανέβαινες', 'ανέβαινε', 'ανεβαίναμε', 'ανεβαίνατε', 'ανέβαιναν'],
            future: ['θα ανέβω', 'θα ανέβεις', 'θα ανέβει', 'θα ανεβούμε', 'θα ανεβείτε', 'θα ανεβούν'],
            perfect: ['έχω ανέβει', 'έχεις ανέβει', 'έχει ανέβει', 'έχουμε ανέβει', 'έχετε ανέβει', 'έχουν ανέβει'],
            pastPerfect: ['είχα ανέβει', 'είχες ανέβει', 'είχε ανέβει', 'είχαμε ανέβει', 'είχατε ανέβει', 'είχαν ανέβει']
        }
    },

    // ===== ΚΑΤΕΒΑΙΝΩ (to go down) =====
    {
        id: 'katevaino',
        infinitive: 'κατεβαίνω',
        translation: 'to go down, to descend',
        category: 'motion',
        difficulty: 2,
        examples: [
            { greek: 'Κατεβαίνω τις σκάλες γρήγορα.', english: 'I go down the stairs quickly.' },
            { greek: 'Κατέβηκα στο ισόγειο.', english: 'I went down to the ground floor.' },
            { greek: 'Θα κατέβω να σε δω.', english: 'I will come down to see you.' }
        ],
        conjugations: {
            present: ['κατεβαίνω', 'κατεβαίνεις', 'κατεβαίνει', 'κατεβαίνουμε', 'κατεβαίνετε', 'κατεβαίνουν'],
            past: ['κατέβηκα', 'κατέβηκες', 'κατέβηκε', 'κατεβήκαμε', 'κατεβήκατε', 'κατέβηκαν'],
            imperfect: ['κατέβαινα', 'κατέβαινες', 'κατέβαινε', 'κατεβαίναμε', 'κατεβαίνατε', 'κατέβαιναν'],
            future: ['θα κατέβω', 'θα κατέβεις', 'θα κατέβει', 'θα κατεβούμε', 'θα κατεβείτε', 'θα κατεβούν'],
            perfect: ['έχω κατέβει', 'έχεις κατέβει', 'έχει κατέβει', 'έχουμε κατέβει', 'έχετε κατέβει', 'έχουν κατέβει'],
            pastPerfect: ['είχα κατέβει', 'είχες κατέβει', 'είχε κατέβει', 'είχαμε κατέβει', 'είχατε κατέβει', 'είχαν κατέβει']
        }
    },

    // ===== ΚΑΘΟΜΑΙ (to sit) =====
    {
        id: 'kathomai',
        infinitive: 'κάθομαι',
        translation: 'to sit',
        category: 'state',
        difficulty: 2,
        examples: [
            { greek: 'Κάθομαι στον καναπέ.', english: 'I sit on the sofa.' },
            { greek: 'Κάθισα δίπλα της.', english: 'I sat next to her.' },
            { greek: 'Θα καθίσω εδώ.', english: 'I will sit here.' }
        ],
        conjugations: {
            present: ['κάθομαι', 'κάθεσαι', 'κάθεται', 'καθόμαστε', 'κάθεστε', 'κάθονται'],
            past: ['κάθισα', 'κάθισες', 'κάθισε', 'καθίσαμε', 'καθίσατε', 'κάθισαν'],
            imperfect: ['καθόμουν', 'καθόσουν', 'καθόταν', 'καθόμασταν', 'καθόσασταν', 'κάθονταν'],
            future: ['θα καθίσω', 'θα καθίσεις', 'θα καθίσει', 'θα καθίσουμε', 'θα καθίσετε', 'θα καθίσουν'],
            perfect: ['έχω καθίσει', 'έχεις καθίσει', 'έχει καθίσει', 'έχουμε καθίσει', 'έχετε καθίσει', 'έχουν καθίσει'],
            pastPerfect: ['είχα καθίσει', 'είχες καθίσει', 'είχε καθίσει', 'είχαμε καθίσει', 'είχατε καθίσει', 'είχαν καθίσει']
        }
    },

    // ===== ΣΤΕΚΟΜΑΙ (to stand) =====
    {
        id: 'stekomai',
        infinitive: 'στέκομαι',
        translation: 'to stand',
        category: 'state',
        difficulty: 2,
        examples: [
            { greek: 'Στέκομαι στη στάση.', english: 'I stand at the bus stop.' },
            { greek: 'Στάθηκε μπροστά μου.', english: 'He stood in front of me.' },
            { greek: 'Θα σταθώ δίπλα σου.', english: 'I will stand next to you.' }
        ],
        conjugations: {
            present: ['στέκομαι', 'στέκεσαι', 'στέκεται', 'στεκόμαστε', 'στέκεστε', 'στέκονται'],
            past: ['στάθηκα', 'στάθηκες', 'στάθηκε', 'σταθήκαμε', 'σταθήκατε', 'στάθηκαν'],
            imperfect: ['στεκόμουν', 'στεκόσουν', 'στεκόταν', 'στεκόμασταν', 'στεκόσασταν', 'στέκονταν'],
            future: ['θα σταθώ', 'θα σταθείς', 'θα σταθεί', 'θα σταθούμε', 'θα σταθείτε', 'θα σταθούν'],
            perfect: ['έχω σταθεί', 'έχεις σταθεί', 'έχει σταθεί', 'έχουμε σταθεί', 'έχετε σταθεί', 'έχουν σταθεί'],
            pastPerfect: ['είχα σταθεί', 'είχες σταθεί', 'είχε σταθεί', 'είχαμε σταθεί', 'είχατε σταθεί', 'είχαν σταθεί']
        }
    },

    // ===== ΜΑΘΑΙΝΩ (to learn) =====
    {
        id: 'mathaino',
        infinitive: 'μαθαίνω',
        translation: 'to learn',
        category: 'action',
        difficulty: 2,
        examples: [
            { greek: 'Μαθαίνω ελληνικά.', english: 'I learn Greek.' },
            { greek: 'Έμαθα να κολυμπάω μικρός.', english: 'I learned to swim when I was young.' },
            { greek: 'Θα μάθεις πολλά εδώ.', english: 'You will learn a lot here.' }
        ],
        conjugations: {
            present: ['μαθαίνω', 'μαθαίνεις', 'μαθαίνει', 'μαθαίνουμε', 'μαθαίνετε', 'μαθαίνουν'],
            past: ['έμαθα', 'έμαθες', 'έμαθε', 'μάθαμε', 'μάθατε', 'έμαθαν'],
            imperfect: ['μάθαινα', 'μάθαινες', 'μάθαινε', 'μαθαίναμε', 'μαθαίνατε', 'μάθαιναν'],
            future: ['θα μάθω', 'θα μάθεις', 'θα μάθει', 'θα μάθουμε', 'θα μάθετε', 'θα μάθουν'],
            perfect: ['έχω μάθει', 'έχεις μάθει', 'έχει μάθει', 'έχουμε μάθει', 'έχετε μάθει', 'έχουν μάθει'],
            pastPerfect: ['είχα μάθει', 'είχες μάθει', 'είχε μάθει', 'είχαμε μάθει', 'είχατε μάθει', 'είχαν μάθει']
        }
    },

    // ===== ΓΡΑΦΩ (to write) =====
    {
        id: 'grafo',
        infinitive: 'γράφω',
        translation: 'to write',
        category: 'action',
        difficulty: 1,
        examples: [
            { greek: 'Γράφω ένα email.', english: 'I write an email.' },
            { greek: 'Έγραψα ένα γράμμα στη μητέρα μου.', english: 'I wrote a letter to my mother.' },
            { greek: 'Θα γράψω τις εξετάσεις αύριο.', english: 'I will take the exams tomorrow.' }
        ],
        conjugations: {
            present: ['γράφω', 'γράφεις', 'γράφει', 'γράφουμε', 'γράφετε', 'γράφουν'],
            past: ['έγραψα', 'έγραψες', 'έγραψε', 'γράψαμε', 'γράψατε', 'έγραψαν'],
            imperfect: ['έγραφα', 'έγραφες', 'έγραφε', 'γράφαμε', 'γράφατε', 'έγραφαν'],
            future: ['θα γράψω', 'θα γράψεις', 'θα γράψει', 'θα γράψουμε', 'θα γράψετε', 'θα γράψουν'],
            perfect: ['έχω γράψει', 'έχεις γράψει', 'έχει γράψει', 'έχουμε γράψει', 'έχετε γράψει', 'έχουν γράψει'],
            pastPerfect: ['είχα γράψει', 'είχες γράψει', 'είχε γράψει', 'είχαμε γράψει', 'είχατε γράψει', 'είχαν γράψει']
        }
    },

    // ===== ΔΙΑΒΑΖΩ (to read/study) =====
    {
        id: 'diavazo',
        infinitive: 'διαβάζω',
        translation: 'to read, to study',
        category: 'action',
        difficulty: 1,
        examples: [
            { greek: 'Διαβάζω ένα βιβλίο.', english: 'I read a book.' },
            { greek: 'Διάβασα όλη τη νύχτα.', english: 'I studied all night.' },
            { greek: 'Θα διαβάσω τις σημειώσεις.', english: 'I will read the notes.' }
        ],
        conjugations: {
            present: ['διαβάζω', 'διαβάζεις', 'διαβάζει', 'διαβάζουμε', 'διαβάζετε', 'διαβάζουν'],
            past: ['διάβασα', 'διάβασες', 'διάβασε', 'διαβάσαμε', 'διαβάσατε', 'διάβασαν'],
            imperfect: ['διάβαζα', 'διάβαζες', 'διάβαζε', 'διαβάζαμε', 'διαβάζατε', 'διάβαζαν'],
            future: ['θα διαβάσω', 'θα διαβάσεις', 'θα διαβάσει', 'θα διαβάσουμε', 'θα διαβάσετε', 'θα διαβάσουν'],
            perfect: ['έχω διαβάσει', 'έχεις διαβάσει', 'έχει διαβάσει', 'έχουμε διαβάσει', 'έχετε διαβάσει', 'έχουν διαβάσει'],
            pastPerfect: ['είχα διαβάσει', 'είχες διαβάσει', 'είχε διαβάσει', 'είχαμε διαβάσει', 'είχατε διαβάσει', 'είχαν διαβάσει']
        }
    },

    // ===== ΚΑΤΑΛΑΒΑΙΝΩ (to understand) =====
    {
        id: 'katalavaino',
        infinitive: 'καταλαβαίνω',
        translation: 'to understand',
        category: 'perception',
        difficulty: 2,
        examples: [
            { greek: 'Καταλαβαίνω τι λες.', english: 'I understand what you\'re saying.' },
            { greek: 'Κατάλαβα το πρόβλημα.', english: 'I understood the problem.' },
            { greek: 'Θα καταλάβεις αργότερα.', english: 'You will understand later.' }
        ],
        conjugations: {
            present: ['καταλαβαίνω', 'καταλαβαίνεις', 'καταλαβαίνει', 'καταλαβαίνουμε', 'καταλαβαίνετε', 'καταλαβαίνουν'],
            past: ['κατάλαβα', 'κατάλαβες', 'κατάλαβε', 'καταλάβαμε', 'καταλάβατε', 'κατάλαβαν'],
            imperfect: ['καταλάβαινα', 'καταλάβαινες', 'καταλάβαινε', 'καταλαβαίναμε', 'καταλαβαίνατε', 'καταλάβαιναν'],
            future: ['θα καταλάβω', 'θα καταλάβεις', 'θα καταλάβει', 'θα καταλάβουμε', 'θα καταλάβετε', 'θα καταλάβουν'],
            perfect: ['έχω καταλάβει', 'έχεις καταλάβει', 'έχει καταλάβει', 'έχουμε καταλάβει', 'έχετε καταλάβει', 'έχουν καταλάβει'],
            pastPerfect: ['είχα καταλάβει', 'είχες καταλάβει', 'είχε καταλάβει', 'είχαμε καταλάβει', 'είχατε καταλάβει', 'είχαν καταλάβει']
        }
    },

    // ===== ΜΙΛΑΩ (to speak) =====
    {
        id: 'milao',
        infinitive: 'μιλάω',
        translation: 'to speak',
        category: 'communication',
        difficulty: 1,
        examples: [
            { greek: 'Μιλάω ελληνικά.', english: 'I speak Greek.' },
            { greek: 'Μίλησα με τον διευθυντή.', english: 'I spoke with the director.' },
            { greek: 'Θα μιλήσουμε αργότερα.', english: 'We will talk later.' }
        ],
        conjugations: {
            present: ['μιλάω', 'μιλάς', 'μιλάει', 'μιλάμε', 'μιλάτε', 'μιλάνε'],
            past: ['μίλησα', 'μίλησες', 'μίλησε', 'μιλήσαμε', 'μιλήσατε', 'μίλησαν'],
            imperfect: ['μιλούσα', 'μιλούσες', 'μιλούσε', 'μιλούσαμε', 'μιλούσατε', 'μιλούσαν'],
            future: ['θα μιλήσω', 'θα μιλήσεις', 'θα μιλήσει', 'θα μιλήσουμε', 'θα μιλήσετε', 'θα μιλήσουν'],
            perfect: ['έχω μιλήσει', 'έχεις μιλήσει', 'έχει μιλήσει', 'έχουμε μιλήσει', 'έχετε μιλήσει', 'έχουν μιλήσει'],
            pastPerfect: ['είχα μιλήσει', 'είχες μιλήσει', 'είχε μιλήσει', 'είχαμε μιλήσει', 'είχατε μιλήσει', 'είχαν μιλήσει']
        }
    },

    // ===== ΡΩΤΑΩ (to ask) =====
    {
        id: 'rotao',
        infinitive: 'ρωτάω',
        translation: 'to ask',
        category: 'communication',
        difficulty: 1,
        examples: [
            { greek: 'Ρωτάω τον δάσκαλο.', english: 'I ask the teacher.' },
            { greek: 'Ρώτησα για τη διεύθυνση.', english: 'I asked for the address.' },
            { greek: 'Θα ρωτήσω αν θέλει να έρθει.', english: 'I will ask if they want to come.' }
        ],
        conjugations: {
            present: ['ρωτάω', 'ρωτάς', 'ρωτάει', 'ρωτάμε', 'ρωτάτε', 'ρωτάνε'],
            past: ['ρώτησα', 'ρώτησες', 'ρώτησε', 'ρωτήσαμε', 'ρωτήσατε', 'ρώτησαν'],
            imperfect: ['ρωτούσα', 'ρωτούσες', 'ρωτούσε', 'ρωτούσαμε', 'ρωτούσατε', 'ρωτούσαν'],
            future: ['θα ρωτήσω', 'θα ρωτήσεις', 'θα ρωτήσει', 'θα ρωτήσουμε', 'θα ρωτήσετε', 'θα ρωτήσουν'],
            perfect: ['έχω ρωτήσει', 'έχεις ρωτήσει', 'έχει ρωτήσει', 'έχουμε ρωτήσει', 'έχετε ρωτήσει', 'έχουν ρωτήσει'],
            pastPerfect: ['είχα ρωτήσει', 'είχες ρωτήσει', 'είχε ρωτήσει', 'είχαμε ρωτήσει', 'είχατε ρωτήσει', 'είχαν ρωτήσει']
        }
    },

    // ===== ΑΠΑΝΤΑΩ (to answer) =====
    {
        id: 'apantao',
        infinitive: 'απαντάω',
        translation: 'to answer',
        category: 'communication',
        difficulty: 1,
        examples: [
            { greek: 'Απαντάω στο τηλέφωνο.', english: 'I answer the phone.' },
            { greek: 'Απάντησα στην ερώτηση.', english: 'I answered the question.' },
            { greek: 'Θα απαντήσω αύριο.', english: 'I will answer tomorrow.' }
        ],
        conjugations: {
            present: ['απαντάω', 'απαντάς', 'απαντάει', 'απαντάμε', 'απαντάτε', 'απαντάνε'],
            past: ['απάντησα', 'απάντησες', 'απάντησε', 'απαντήσαμε', 'απαντήσατε', 'απάντησαν'],
            imperfect: ['απαντούσα', 'απαντούσες', 'απαντούσε', 'απαντούσαμε', 'απαντούσατε', 'απαντούσαν'],
            future: ['θα απαντήσω', 'θα απαντήσεις', 'θα απαντήσει', 'θα απαντήσουμε', 'θα απαντήσετε', 'θα απαντήσουν'],
            perfect: ['έχω απαντήσει', 'έχεις απαντήσει', 'έχει απαντήσει', 'έχουμε απαντήσει', 'έχετε απαντήσει', 'έχουν απαντήσει'],
            pastPerfect: ['είχα απαντήσει', 'είχες απαντήσει', 'είχε απαντήσει', 'είχαμε απαντήσει', 'είχατε απαντήσει', 'είχαν απαντήσει']
        }
    },

    // ===== ΠΕΡΙΜΕΝΩ (to wait) =====
    {
        id: 'perimeno',
        infinitive: 'περιμένω',
        translation: 'to wait',
        category: 'action',
        difficulty: 1,
        examples: [
            { greek: 'Περιμένω το λεωφορείο.', english: 'I wait for the bus.' },
            { greek: 'Περίμενα μία ώρα.', english: 'I waited for an hour.' },
            { greek: 'Θα περιμένω εδώ.', english: 'I will wait here.' }
        ],
        conjugations: {
            present: ['περιμένω', 'περιμένεις', 'περιμένει', 'περιμένουμε', 'περιμένετε', 'περιμένουν'],
            past: ['περίμενα', 'περίμενες', 'περίμενε', 'περιμέναμε', 'περιμένατε', 'περίμεναν'],
            imperfect: ['περίμενα', 'περίμενες', 'περίμενε', 'περιμέναμε', 'περιμένατε', 'περίμεναν'],
            future: ['θα περιμένω', 'θα περιμένεις', 'θα περιμένει', 'θα περιμένουμε', 'θα περιμένετε', 'θα περιμένουν'],
            perfect: ['έχω περιμένει', 'έχεις περιμένει', 'έχει περιμένει', 'έχουμε περιμένει', 'έχετε περιμένει', 'έχουν περιμένει'],
            pastPerfect: ['είχα περιμένει', 'είχες περιμένει', 'είχε περιμένει', 'είχαμε περιμένει', 'είχατε περιμένει', 'είχαν περιμένει']
        }
    },

    // ===== ΑΡΧΙΖΩ (to begin/start) =====
    {
        id: 'archizo',
        infinitive: 'αρχίζω',
        translation: 'to begin, to start',
        category: 'action',
        difficulty: 1,
        examples: [
            { greek: 'Αρχίζω δουλειά στις εννιά.', english: 'I start work at nine.' },
            { greek: 'Άρχισε να βρέχει.', english: 'It started to rain.' },
            { greek: 'Θα αρχίσουμε αύριο.', english: 'We will begin tomorrow.' }
        ],
        conjugations: {
            present: ['αρχίζω', 'αρχίζεις', 'αρχίζει', 'αρχίζουμε', 'αρχίζετε', 'αρχίζουν'],
            past: ['άρχισα', 'άρχισες', 'άρχισε', 'αρχίσαμε', 'αρχίσατε', 'άρχισαν'],
            imperfect: ['άρχιζα', 'άρχιζες', 'άρχιζε', 'αρχίζαμε', 'αρχίζατε', 'άρχιζαν'],
            future: ['θα αρχίσω', 'θα αρχίσεις', 'θα αρχίσει', 'θα αρχίσουμε', 'θα αρχίσετε', 'θα αρχίσουν'],
            perfect: ['έχω αρχίσει', 'έχεις αρχίσει', 'έχει αρχίσει', 'έχουμε αρχίσει', 'έχετε αρχίσει', 'έχουν αρχίσει'],
            pastPerfect: ['είχα αρχίσει', 'είχες αρχίσει', 'είχε αρχίσει', 'είχαμε αρχίσει', 'είχατε αρχίσει', 'είχαν αρχίσει']
        }
    },

    // ===== ΤΕΛΕΙΩΝΩ (to finish) =====
    {
        id: 'teleiono',
        infinitive: 'τελειώνω',
        translation: 'to finish',
        category: 'action',
        difficulty: 1,
        examples: [
            { greek: 'Τελειώνω τη δουλειά στις πέντε.', english: 'I finish work at five.' },
            { greek: 'Τελείωσα το βιβλίο.', english: 'I finished the book.' },
            { greek: 'Θα τελειώσουμε σύντομα.', english: 'We will finish soon.' }
        ],
        conjugations: {
            present: ['τελειώνω', 'τελειώνεις', 'τελειώνει', 'τελειώνουμε', 'τελειώνετε', 'τελειώνουν'],
            past: ['τελείωσα', 'τελείωσες', 'τελείωσε', 'τελειώσαμε', 'τελειώσατε', 'τελείωσαν'],
            imperfect: ['τελείωνα', 'τελείωνες', 'τελείωνε', 'τελειώναμε', 'τελειώνατε', 'τελείωναν'],
            future: ['θα τελειώσω', 'θα τελειώσεις', 'θα τελειώσει', 'θα τελειώσουμε', 'θα τελειώσετε', 'θα τελειώσουν'],
            perfect: ['έχω τελειώσει', 'έχεις τελειώσει', 'έχει τελειώσει', 'έχουμε τελειώσει', 'έχετε τελειώσει', 'έχουν τελειώσει'],
            pastPerfect: ['είχα τελειώσει', 'είχες τελειώσει', 'είχε τελειώσει', 'είχαμε τελειώσει', 'είχατε τελειώσει', 'είχαν τελειώσει']
        }
    },

    // ===== ΑΓΑΠΑΩ (to love) =====
    {
        id: 'agapao',
        infinitive: 'αγαπάω',
        translation: 'to love',
        category: 'state',
        difficulty: 1,
        examples: [
            { greek: 'Αγαπάω την οικογένειά μου.', english: 'I love my family.' },
            { greek: 'Τον αγάπησα από την πρώτη στιγμή.', english: 'I loved him from the first moment.' },
            { greek: 'Θα σε αγαπάω για πάντα.', english: 'I will love you forever.' }
        ],
        conjugations: {
            present: ['αγαπάω', 'αγαπάς', 'αγαπάει', 'αγαπάμε', 'αγαπάτε', 'αγαπάνε'],
            past: ['αγάπησα', 'αγάπησες', 'αγάπησε', 'αγαπήσαμε', 'αγαπήσατε', 'αγάπησαν'],
            imperfect: ['αγαπούσα', 'αγαπούσες', 'αγαπούσε', 'αγαπούσαμε', 'αγαπούσατε', 'αγαπούσαν'],
            future: ['θα αγαπήσω', 'θα αγαπήσεις', 'θα αγαπήσει', 'θα αγαπήσουμε', 'θα αγαπήσετε', 'θα αγαπήσουν'],
            perfect: ['έχω αγαπήσει', 'έχεις αγαπήσει', 'έχει αγαπήσει', 'έχουμε αγαπήσει', 'έχετε αγαπήσει', 'έχουν αγαπήσει'],
            pastPerfect: ['είχα αγαπήσει', 'είχες αγαπήσει', 'είχε αγαπήσει', 'είχαμε αγαπήσει', 'είχατε αγαπήσει', 'είχαν αγαπήσει']
        }
    },

    // ===== ΠΕΘΑΙΝΩ (to die) =====
    {
        id: 'pethaino',
        infinitive: 'πεθαίνω',
        translation: 'to die',
        category: 'state',
        difficulty: 2,
        examples: [
            { greek: 'Πεθαίνω της πείνας!', english: 'I\'m dying of hunger!' },
            { greek: 'Πέθανε σε ηλικία 90 ετών.', english: 'He died at age 90.' },
            { greek: 'Θα πεθάνω από τη ζέστη!', english: 'I will die from the heat!' }
        ],
        conjugations: {
            present: ['πεθαίνω', 'πεθαίνεις', 'πεθαίνει', 'πεθαίνουμε', 'πεθαίνετε', 'πεθαίνουν'],
            past: ['πέθανα', 'πέθανες', 'πέθανε', 'πεθάναμε', 'πεθάνατε', 'πέθαναν'],
            imperfect: ['πέθαινα', 'πέθαινες', 'πέθαινε', 'πεθαίναμε', 'πεθαίνατε', 'πέθαιναν'],
            future: ['θα πεθάνω', 'θα πεθάνεις', 'θα πεθάνει', 'θα πεθάνουμε', 'θα πεθάνετε', 'θα πεθάνουν'],
            perfect: ['έχω πεθάνει', 'έχεις πεθάνει', 'έχει πεθάνει', 'έχουμε πεθάνει', 'έχετε πεθάνει', 'έχουν πεθάνει'],
            pastPerfect: ['είχα πεθάνει', 'είχες πεθάνει', 'είχε πεθάνει', 'είχαμε πεθάνει', 'είχατε πεθάνει', 'είχαν πεθάνει']
        }
    },

    // ===== ΦΟΒΑΜΑΙ (to fear/be afraid) =====
    {
        id: 'fovamai',
        infinitive: 'φοβάμαι',
        translation: 'to fear, to be afraid',
        category: 'state',
        difficulty: 2,
        examples: [
            { greek: 'Φοβάμαι το σκοτάδι.', english: 'I\'m afraid of the dark.' },
            { greek: 'Φοβήθηκα όταν άκουσα θόρυβο.', english: 'I got scared when I heard a noise.' },
            { greek: 'Μη φοβάσαι, είμαι εδώ.', english: 'Don\'t be afraid, I\'m here.' }
        ],
        conjugations: {
            present: ['φοβάμαι', 'φοβάσαι', 'φοβάται', 'φοβόμαστε', 'φοβάστε', 'φοβούνται'],
            past: ['φοβήθηκα', 'φοβήθηκες', 'φοβήθηκε', 'φοβηθήκαμε', 'φοβηθήκατε', 'φοβήθηκαν'],
            imperfect: ['φοβόμουν', 'φοβόσουν', 'φοβόταν', 'φοβόμασταν', 'φοβόσασταν', 'φοβούνταν'],
            future: ['θα φοβηθώ', 'θα φοβηθείς', 'θα φοβηθεί', 'θα φοβηθούμε', 'θα φοβηθείτε', 'θα φοβηθούν'],
            perfect: ['έχω φοβηθεί', 'έχεις φοβηθεί', 'έχει φοβηθεί', 'έχουμε φοβηθεί', 'έχετε φοβηθεί', 'έχουν φοβηθεί'],
            pastPerfect: ['είχα φοβηθεί', 'είχες φοβηθεί', 'είχε φοβηθεί', 'είχαμε φοβηθεί', 'είχατε φοβηθεί', 'είχαν φοβηθεί']
        }
    }
];

// Export for use in app.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { VERBS, TENSES, PERSONS, CATEGORIES };
}
