// Greek Irregular Verbs Trainer - Main Application

class GreekVerbTrainer {
    constructor() {
        this.currentView = 'dashboard';
        this.currentVerb = null;
        this.currentTense = 'present';
        this.practiceScore = 0;
        this.practiceStreak = 0;
        this.practiceQuestions = [];
        this.practiceIndex = 0;
        this.examQuestions = [];
        this.examAnswers = [];
        this.examIndex = 0;
        this.examTimer = null;
        this.examTimeRemaining = 0;

        // Load progress from localStorage
        this.progress = this.loadProgress();

        this.init();
    }

    init() {
        this.setupNavigation();
        this.setupDashboard();
        this.setupLearnView();
        this.setupPracticeView();
        this.setupConjugateView();
        this.setupExamView();
        this.updateDashboardStats();
    }

    // ==================== NAVIGATION ====================
    setupNavigation() {
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const view = btn.dataset.view;
                this.switchView(view);
            });
        });
    }

    switchView(viewName) {
        // Update nav buttons
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.view === viewName);
        });

        // Update views
        document.querySelectorAll('.view').forEach(view => {
            view.classList.remove('active');
        });
        document.getElementById(`${viewName}-view`).classList.add('active');

        this.currentView = viewName;

        // Initialize view-specific content
        if (viewName === 'learn') {
            this.renderVerbList();
        } else if (viewName === 'conjugate') {
            this.startConjugationChallenge();
        } else if (viewName === 'dashboard') {
            this.updateDashboardStats();
        }
    }

    // ==================== PROGRESS MANAGEMENT ====================
    loadProgress() {
        const saved = localStorage.getItem('greekVerbProgress');
        if (saved) {
            return JSON.parse(saved);
        }
        return {
            verbsLearned: [],
            verbsMastered: [],
            correctAnswers: 0,
            totalAnswers: 0,
            tenseProgress: {
                present: { correct: 0, total: 0 },
                past: { correct: 0, total: 0 },
                imperfect: { correct: 0, total: 0 },
                future: { correct: 0, total: 0 },
                perfect: { correct: 0, total: 0 },
                pastPerfect: { correct: 0, total: 0 }
            },
            lastPracticeDate: null,
            streak: 0
        };
    }

    saveProgress() {
        localStorage.setItem('greekVerbProgress', JSON.stringify(this.progress));
    }

    updateDashboardStats() {
        document.getElementById('verbs-learned').textContent = this.progress.verbsLearned.length;
        document.getElementById('correct-answers').textContent = this.progress.correctAnswers;
        document.getElementById('streak-count').textContent = this.progress.streak;

        const totalVerbs = VERBS.length;
        const mastery = totalVerbs > 0 ? Math.round((this.progress.verbsMastered.length / totalVerbs) * 100) : 0;
        document.getElementById('mastery-percent').textContent = `${mastery}%`;

        // Update progress bars
        ['present', 'past', 'imperfect', 'future'].forEach(tense => {
            const data = this.progress.tenseProgress[tense];
            const percent = data.total > 0 ? Math.round((data.correct / data.total) * 100) : 0;
            document.getElementById(`progress-${tense}`).style.width = `${percent}%`;
            document.getElementById(`percent-${tense}`).textContent = `${percent}%`;
        });

        // Update streak
        this.checkStreak();
    }

    checkStreak() {
        const today = new Date().toDateString();
        const lastDate = this.progress.lastPracticeDate;

        if (lastDate !== today) {
            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);

            if (lastDate === yesterday.toDateString()) {
                // Continue streak
            } else if (lastDate !== null) {
                // Reset streak
                this.progress.streak = 0;
            }
        }
    }

    recordPractice(tense, correct) {
        const today = new Date().toDateString();

        if (this.progress.lastPracticeDate !== today) {
            this.progress.streak++;
            this.progress.lastPracticeDate = today;
        }

        this.progress.totalAnswers++;
        this.progress.tenseProgress[tense].total++;

        if (correct) {
            this.progress.correctAnswers++;
            this.progress.tenseProgress[tense].correct++;
        }

        this.saveProgress();
    }

    markVerbLearned(verbId) {
        if (!this.progress.verbsLearned.includes(verbId)) {
            this.progress.verbsLearned.push(verbId);
            this.saveProgress();
        }
    }

    // ==================== DASHBOARD ====================
    setupDashboard() {
        document.querySelectorAll('.action-card').forEach(card => {
            card.addEventListener('click', () => {
                const action = card.dataset.action;
                this.handleQuickAction(action);
            });
        });
    }

    handleQuickAction(action) {
        switch (action) {
            case 'quick-practice':
                this.switchView('practice');
                setTimeout(() => this.startPractice(), 100);
                break;
            case 'weak-verbs':
                this.switchView('practice');
                setTimeout(() => this.startWeakVerbsPractice(), 100);
                break;
            case 'new-verb':
                this.switchView('learn');
                break;
            case 'full-exam':
                this.switchView('exam');
                break;
        }
    }

    // ==================== LEARN VIEW ====================
    setupLearnView() {
        document.getElementById('verb-category-filter').addEventListener('change', () => this.renderVerbList());
        document.getElementById('verb-status-filter').addEventListener('change', () => this.renderVerbList());

        // Modal close
        document.querySelector('.modal-close').addEventListener('click', () => this.closeModal());
        document.getElementById('verb-modal').addEventListener('click', (e) => {
            if (e.target.id === 'verb-modal') this.closeModal();
        });

        // Tense tabs
        document.querySelectorAll('.tense-tab').forEach(tab => {
            tab.addEventListener('click', () => {
                document.querySelectorAll('.tense-tab').forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                this.currentTense = tab.dataset.tense;
                this.renderConjugationTable();
            });
        });

        // Modal actions
        document.getElementById('mark-learned').addEventListener('click', () => {
            if (this.currentVerb) {
                this.markVerbLearned(this.currentVerb.id);
                this.renderVerbList();
                this.updateDashboardStats();
            }
        });

        document.getElementById('practice-verb').addEventListener('click', () => {
            if (this.currentVerb) {
                this.closeModal();
                this.switchView('practice');
                setTimeout(() => this.startPracticeWithVerb(this.currentVerb), 100);
            }
        });
    }

    renderVerbList() {
        const container = document.getElementById('verb-list');
        const categoryFilter = document.getElementById('verb-category-filter').value;
        const statusFilter = document.getElementById('verb-status-filter').value;

        let filteredVerbs = VERBS;

        if (categoryFilter !== 'all') {
            filteredVerbs = filteredVerbs.filter(v => v.category === categoryFilter);
        }

        if (statusFilter !== 'all') {
            filteredVerbs = filteredVerbs.filter(v => {
                const isLearned = this.progress.verbsLearned.includes(v.id);
                const isMastered = this.progress.verbsMastered.includes(v.id);

                if (statusFilter === 'new') return !isLearned;
                if (statusFilter === 'learning') return isLearned && !isMastered;
                if (statusFilter === 'mastered') return isMastered;
                return true;
            });
        }

        container.innerHTML = filteredVerbs.map(verb => {
            const isLearned = this.progress.verbsLearned.includes(verb.id);
            const isMastered = this.progress.verbsMastered.includes(verb.id);
            const statusClass = isMastered ? 'mastered' : (isLearned ? 'learning' : '');

            return `
                <div class="verb-card" data-verb-id="${verb.id}">
                    <div class="verb-card-header">
                        <span class="verb-infinitive">${verb.infinitive}</span>
                        <span class="verb-status ${statusClass}"></span>
                    </div>
                    <div class="verb-translation">${verb.translation}</div>
                    <div class="verb-preview">${verb.examples[0].greek}</div>
                </div>
            `;
        }).join('');

        // Add click handlers
        container.querySelectorAll('.verb-card').forEach(card => {
            card.addEventListener('click', () => {
                const verbId = card.dataset.verbId;
                const verb = VERBS.find(v => v.id === verbId);
                this.showVerbDetail(verb);
            });
        });
    }

    showVerbDetail(verb) {
        this.currentVerb = verb;
        this.currentTense = 'present';

        document.getElementById('modal-verb-infinitive').textContent = verb.infinitive;
        document.getElementById('modal-verb-translation').textContent = verb.translation;
        document.getElementById('modal-verb-category').textContent = CATEGORIES[verb.category];

        // Render examples
        const examplesContainer = document.getElementById('modal-verb-examples');
        examplesContainer.innerHTML = `
            <h4>Examples</h4>
            ${verb.examples.map(ex => `
                <div class="example-item">
                    <div class="example-greek">${ex.greek}</div>
                    <div class="example-english">${ex.english}</div>
                </div>
            `).join('')}
        `;

        // Reset tense tabs
        document.querySelectorAll('.tense-tab').forEach(tab => {
            tab.classList.toggle('active', tab.dataset.tense === 'present');
        });

        this.renderConjugationTable();

        // Update button text
        const isLearned = this.progress.verbsLearned.includes(verb.id);
        document.getElementById('mark-learned').textContent = isLearned ? 'Learned!' : 'Mark as Learned';

        document.getElementById('verb-modal').classList.add('active');
    }

    renderConjugationTable() {
        const container = document.getElementById('modal-conjugation-table');
        const conjugations = this.currentVerb.conjugations[this.currentTense];

        container.innerHTML = PERSONS.map((person, i) => `
            <div class="conj-table-row">
                <div class="conj-person">${person.greek}</div>
                <div class="conj-form">${conjugations[i]}</div>
            </div>
        `).join('');
    }

    closeModal() {
        document.getElementById('verb-modal').classList.remove('active');
        this.currentVerb = null;
    }

    // ==================== PRACTICE VIEW ====================
    setupPracticeView() {
        document.getElementById('start-practice').addEventListener('click', () => this.startPractice());
        document.getElementById('submit-answer').addEventListener('click', () => this.submitFillBlank());
        document.getElementById('next-question').addEventListener('click', () => this.nextPracticeQuestion());

        document.getElementById('answer-input').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.submitFillBlank();
        });
    }

    startPractice() {
        const tense = document.getElementById('practice-tense').value;
        const mode = document.getElementById('practice-mode').value;

        this.practiceQuestions = this.generatePracticeQuestions(tense, mode, 10);
        this.practiceIndex = 0;
        this.practiceScore = 0;
        this.practiceStreak = 0;

        this.showPracticeQuestion();
    }

    startPracticeWithVerb(verb) {
        const tense = document.getElementById('practice-tense').value;
        const mode = document.getElementById('practice-mode').value;

        this.practiceQuestions = this.generatePracticeQuestionsForVerb(verb, tense, mode, 6);
        this.practiceIndex = 0;
        this.practiceScore = 0;
        this.practiceStreak = 0;

        this.showPracticeQuestion();
    }

    startWeakVerbsPractice() {
        // Focus on verbs with lower success rates
        const weakVerbs = VERBS.filter(v => {
            const data = this.progress.tenseProgress;
            return Object.values(data).some(t => t.total > 0 && (t.correct / t.total) < 0.7);
        });

        const verbsToUse = weakVerbs.length > 0 ? weakVerbs : VERBS.slice(0, 5);

        this.practiceQuestions = [];
        verbsToUse.forEach(verb => {
            this.practiceQuestions.push(...this.generatePracticeQuestionsForVerb(verb, 'all', 'multiple-choice', 2));
        });

        this.practiceQuestions = this.shuffleArray(this.practiceQuestions).slice(0, 10);
        this.practiceIndex = 0;
        this.practiceScore = 0;
        this.practiceStreak = 0;

        this.showPracticeQuestion();
    }

    generatePracticeQuestions(tense, mode, count) {
        const questions = [];
        const tensesToUse = tense === 'all' ? Object.keys(TENSES) : [tense];

        for (let i = 0; i < count; i++) {
            const verb = VERBS[Math.floor(Math.random() * VERBS.length)];
            const selectedTense = tensesToUse[Math.floor(Math.random() * tensesToUse.length)];
            const person = Math.floor(Math.random() * 6);

            questions.push(this.createQuestion(verb, selectedTense, person, mode));
        }

        return questions;
    }

    generatePracticeQuestionsForVerb(verb, tense, mode, count) {
        const questions = [];
        const tensesToUse = tense === 'all' ? Object.keys(TENSES) : [tense];

        for (let i = 0; i < count; i++) {
            const selectedTense = tensesToUse[Math.floor(Math.random() * tensesToUse.length)];
            const person = Math.floor(Math.random() * 6);

            questions.push(this.createQuestion(verb, selectedTense, person, mode));
        }

        return questions;
    }

    createQuestion(verb, tense, person, mode) {
        const correctAnswer = verb.conjugations[tense][person];
        const personLabel = PERSONS[person].greek;
        const tenseLabel = TENSES[tense].name;

        if (mode === 'multiple-choice') {
            const options = this.generateWrongOptions(verb, tense, person, correctAnswer);
            options.push(correctAnswer);

            return {
                type: 'multiple-choice',
                verb: verb,
                tense: tense,
                person: person,
                question: `What is "${verb.infinitive}" (${verb.translation}) in ${tenseLabel} for ${personLabel}?`,
                context: verb.examples[0].greek,
                correctAnswer: correctAnswer,
                options: this.shuffleArray(options)
            };
        } else if (mode === 'fill-blank') {
            return {
                type: 'fill-blank',
                verb: verb,
                tense: tense,
                person: person,
                question: `Conjugate "${verb.infinitive}" (${verb.translation}) in ${tenseLabel} for ${personLabel}`,
                context: `Example: ${verb.examples[0].greek}`,
                correctAnswer: correctAnswer
            };
        } else {
            // Translation mode
            return {
                type: 'translate',
                verb: verb,
                tense: tense,
                person: person,
                question: `Translate to Greek: "${PERSONS[person].english} ${this.getEnglishConjugation(verb, tense)}"`,
                context: `Verb: ${verb.infinitive} - ${verb.translation}`,
                correctAnswer: correctAnswer
            };
        }
    }

    getEnglishConjugation(verb, tense) {
        const baseTranslation = verb.translation.replace('to ', '');
        switch (tense) {
            case 'past': return `${baseTranslation}ed (past)`;
            case 'imperfect': return `was ${baseTranslation}ing`;
            case 'future': return `will ${baseTranslation}`;
            case 'perfect': return `have ${baseTranslation}ed`;
            case 'pastPerfect': return `had ${baseTranslation}ed`;
            default: return baseTranslation;
        }
    }

    generateWrongOptions(verb, tense, person, correctAnswer) {
        const options = [];
        const allConjugations = verb.conjugations[tense];

        // Add conjugations from other persons
        for (let i = 0; i < 6; i++) {
            if (i !== person && allConjugations[i] !== correctAnswer) {
                options.push(allConjugations[i]);
            }
        }

        // Add conjugations from other tenses
        Object.keys(verb.conjugations).forEach(t => {
            if (t !== tense && verb.conjugations[t][person] !== correctAnswer) {
                options.push(verb.conjugations[t][person]);
            }
        });

        // Shuffle and take 3
        return this.shuffleArray(options).slice(0, 3);
    }

    showPracticeQuestion() {
        if (this.practiceIndex >= this.practiceQuestions.length) {
            this.showPracticeResults();
            return;
        }

        const question = this.practiceQuestions[this.practiceIndex];
        const promptContainer = document.getElementById('practice-prompt');
        const optionsContainer = document.getElementById('practice-options');
        const inputContainer = document.getElementById('practice-input');
        const feedbackContainer = document.getElementById('practice-feedback');

        // Update score display
        document.getElementById('practice-score').textContent = this.practiceScore;
        document.getElementById('practice-streak').textContent = this.practiceStreak;

        // Reset state
        feedbackContainer.classList.remove('show', 'correct', 'incorrect');
        document.getElementById('next-question').style.display = 'none';

        promptContainer.innerHTML = `
            <div class="question-type">${TENSES[question.tense].name} - ${PERSONS[question.person].greek}</div>
            <div class="question-text">${question.question}</div>
            <div class="question-context">${question.context}</div>
        `;

        if (question.type === 'multiple-choice') {
            inputContainer.style.display = 'none';
            optionsContainer.style.display = 'grid';
            optionsContainer.innerHTML = question.options.map(opt => `
                <button class="option-btn" data-answer="${opt}">${opt}</button>
            `).join('');

            optionsContainer.querySelectorAll('.option-btn').forEach(btn => {
                btn.addEventListener('click', () => this.checkMultipleChoice(btn, question));
            });
        } else {
            optionsContainer.style.display = 'none';
            inputContainer.style.display = 'flex';
            document.getElementById('answer-input').value = '';
            document.getElementById('answer-input').focus();
        }
    }

    checkMultipleChoice(selectedBtn, question) {
        const selected = selectedBtn.dataset.answer;
        const correct = selected === question.correctAnswer;

        // Disable all buttons
        document.querySelectorAll('.option-btn').forEach(btn => {
            btn.classList.add('disabled');
            if (btn.dataset.answer === question.correctAnswer) {
                btn.classList.add('correct');
            } else if (btn === selectedBtn && !correct) {
                btn.classList.add('incorrect');
            }
        });

        this.showFeedback(correct, question.correctAnswer, question);
        this.recordPractice(question.tense, correct);
    }

    submitFillBlank() {
        const input = document.getElementById('answer-input');
        const answer = input.value.trim().toLowerCase();
        const question = this.practiceQuestions[this.practiceIndex];

        // Handle multiple correct answers (e.g., "είστε/είσαστε")
        const correctAnswers = question.correctAnswer.toLowerCase().split('/').map(a => a.trim());
        const correct = correctAnswers.includes(answer);

        input.disabled = true;
        this.showFeedback(correct, question.correctAnswer, question);
        this.recordPractice(question.tense, correct);
    }

    showFeedback(correct, correctAnswer, question) {
        const feedbackContainer = document.getElementById('practice-feedback');

        if (correct) {
            this.practiceScore++;
            this.practiceStreak++;
            feedbackContainer.innerHTML = `
                <div class="feedback-icon">&#9989;</div>
                <div class="feedback-text">Correct!</div>
                <div class="feedback-explanation">${question.verb.examples[0].greek}</div>
            `;
            feedbackContainer.classList.add('correct');
        } else {
            this.practiceStreak = 0;
            feedbackContainer.innerHTML = `
                <div class="feedback-icon">&#10060;</div>
                <div class="feedback-text">Incorrect</div>
                <div class="feedback-explanation">The correct answer is: <strong>${correctAnswer}</strong></div>
            `;
            feedbackContainer.classList.add('incorrect');
        }

        feedbackContainer.classList.add('show');
        document.getElementById('next-question').style.display = 'block';
        document.getElementById('practice-score').textContent = this.practiceScore;
        document.getElementById('practice-streak').textContent = this.practiceStreak;
    }

    nextPracticeQuestion() {
        this.practiceIndex++;
        document.getElementById('answer-input').disabled = false;
        this.showPracticeQuestion();
    }

    showPracticeResults() {
        const promptContainer = document.getElementById('practice-prompt');
        const optionsContainer = document.getElementById('practice-options');
        const inputContainer = document.getElementById('practice-input');
        const feedbackContainer = document.getElementById('practice-feedback');

        const percentage = Math.round((this.practiceScore / this.practiceQuestions.length) * 100);

        promptContainer.innerHTML = `
            <div class="question-text">Practice Complete!</div>
            <div class="question-context">You scored ${this.practiceScore} out of ${this.practiceQuestions.length} (${percentage}%)</div>
        `;

        optionsContainer.innerHTML = '';
        inputContainer.style.display = 'none';
        feedbackContainer.classList.remove('show');
        document.getElementById('next-question').style.display = 'none';

        optionsContainer.style.display = 'grid';
        optionsContainer.innerHTML = `
            <button class="option-btn" onclick="app.startPractice()">Practice Again</button>
            <button class="option-btn" onclick="app.switchView('dashboard')">Back to Dashboard</button>
        `;
    }

    // ==================== CONJUGATE VIEW ====================
    setupConjugateView() {
        document.getElementById('check-conjugation').addEventListener('click', () => this.checkConjugation());
        document.getElementById('new-challenge').addEventListener('click', () => this.startConjugationChallenge());
        document.getElementById('show-hint').addEventListener('click', () => this.showConjugationHint());
    }

    startConjugationChallenge() {
        const verb = VERBS[Math.floor(Math.random() * VERBS.length)];
        const tenses = Object.keys(TENSES);
        const tense = tenses[Math.floor(Math.random() * tenses.length)];

        this.currentChallengeVerb = verb;
        this.currentChallengeTense = tense;

        document.getElementById('challenge-verb-name').textContent = verb.infinitive;
        document.getElementById('challenge-verb-translation').textContent = verb.translation;
        document.getElementById('challenge-tense').textContent = TENSES[tense].name;

        // Reset inputs
        document.querySelectorAll('.conj-input').forEach(input => {
            input.value = '';
            input.classList.remove('correct', 'incorrect');
            input.disabled = false;
        });

        document.querySelectorAll('.conj-feedback').forEach(fb => {
            fb.textContent = '';
        });

        document.getElementById('challenge-result').classList.remove('show', 'success', 'partial');
    }

    showConjugationHint() {
        if (!this.currentChallengeVerb) return;

        const inputs = document.querySelectorAll('.conj-input');
        const conjugations = this.currentChallengeVerb.conjugations[this.currentChallengeTense];

        // Show first letter of each empty input
        inputs.forEach((input, i) => {
            if (!input.value) {
                const hint = conjugations[i].charAt(0) + '...';
                input.placeholder = hint;
            }
        });
    }

    checkConjugation() {
        if (!this.currentChallengeVerb) return;

        const inputs = document.querySelectorAll('.conj-input');
        const feedbacks = document.querySelectorAll('.conj-feedback');
        const conjugations = this.currentChallengeVerb.conjugations[this.currentChallengeTense];

        let correctCount = 0;

        inputs.forEach((input, i) => {
            const userAnswer = input.value.trim().toLowerCase();
            const correctAnswers = conjugations[i].toLowerCase().split('/').map(a => a.trim());
            const isCorrect = correctAnswers.includes(userAnswer);

            input.classList.remove('correct', 'incorrect');
            input.disabled = true;

            if (isCorrect) {
                input.classList.add('correct');
                feedbacks[i].textContent = '&#10003;';
                feedbacks[i].style.color = 'var(--success)';
                correctCount++;
            } else {
                input.classList.add('incorrect');
                feedbacks[i].textContent = '&#10007;';
                feedbacks[i].style.color = 'var(--danger)';
                input.value = conjugations[i]; // Show correct answer
            }

            this.recordPractice(this.currentChallengeTense, isCorrect);
        });

        const resultContainer = document.getElementById('challenge-result');
        resultContainer.classList.add('show');

        if (correctCount === 6) {
            resultContainer.classList.add('success');
            resultContainer.innerHTML = `
                <div class="feedback-icon">&#127881;</div>
                <div class="feedback-text">Perfect! All 6 forms correct!</div>
            `;
            this.markVerbLearned(this.currentChallengeVerb.id);
        } else {
            resultContainer.classList.add('partial');
            resultContainer.innerHTML = `
                <div class="feedback-text">${correctCount}/6 correct</div>
                <div class="feedback-explanation">Keep practicing this verb!</div>
            `;
        }

        this.updateDashboardStats();
    }

    // ==================== EXAM VIEW ====================
    setupExamView() {
        document.getElementById('start-exam').addEventListener('click', () => this.startExam());
        document.getElementById('exam-prev').addEventListener('click', () => this.prevExamQuestion());
        document.getElementById('exam-next').addEventListener('click', () => this.nextExamQuestion());
        document.getElementById('exam-finish').addEventListener('click', () => this.finishExam());
        document.getElementById('retry-exam').addEventListener('click', () => this.resetExam());
        document.getElementById('review-answers').addEventListener('click', () => this.reviewExamAnswers());
    }

    startExam() {
        const numQuestions = parseInt(document.getElementById('exam-questions').value);
        const timeLimit = parseInt(document.getElementById('exam-time').value);
        const difficulty = document.getElementById('exam-difficulty').value;

        this.examQuestions = this.generateExamQuestions(numQuestions, difficulty);
        this.examAnswers = new Array(numQuestions).fill(null);
        this.examIndex = 0;

        document.getElementById('exam-setup').style.display = 'none';
        document.getElementById('exam-active').style.display = 'block';
        document.getElementById('exam-results').style.display = 'none';

        document.getElementById('exam-total').textContent = numQuestions;

        if (timeLimit > 0) {
            this.examTimeRemaining = timeLimit * 60;
            this.startExamTimer();
        } else {
            document.getElementById('exam-timer').textContent = '--:--';
        }

        this.showExamQuestion();
    }

    generateExamQuestions(count, difficulty) {
        const questions = [];
        let tensesToUse;

        switch (difficulty) {
            case 'easy':
                tensesToUse = ['present', 'past'];
                break;
            case 'hard':
                tensesToUse = Object.keys(TENSES);
                break;
            default:
                tensesToUse = ['present', 'past', 'imperfect', 'future'];
        }

        for (let i = 0; i < count; i++) {
            const verb = VERBS[Math.floor(Math.random() * VERBS.length)];
            const tense = tensesToUse[Math.floor(Math.random() * tensesToUse.length)];
            const person = Math.floor(Math.random() * 6);
            const correctAnswer = verb.conjugations[tense][person];

            const options = this.generateWrongOptions(verb, tense, person, correctAnswer);
            options.push(correctAnswer);

            questions.push({
                verb: verb,
                tense: tense,
                person: person,
                question: `Conjugate "${verb.infinitive}" in ${TENSES[tense].name} for ${PERSONS[person].greek}`,
                context: verb.translation,
                correctAnswer: correctAnswer,
                options: this.shuffleArray(options)
            });
        }

        return questions;
    }

    startExamTimer() {
        this.examTimer = setInterval(() => {
            this.examTimeRemaining--;

            const minutes = Math.floor(this.examTimeRemaining / 60);
            const seconds = this.examTimeRemaining % 60;
            const timerEl = document.getElementById('exam-timer');
            timerEl.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

            if (this.examTimeRemaining <= 60) {
                timerEl.classList.add('danger');
            } else if (this.examTimeRemaining <= 180) {
                timerEl.classList.add('warning');
            }

            if (this.examTimeRemaining <= 0) {
                this.finishExam();
            }
        }, 1000);
    }

    showExamQuestion() {
        const question = this.examQuestions[this.examIndex];

        document.getElementById('exam-current').textContent = this.examIndex + 1;

        document.getElementById('exam-question').innerHTML = `
            <div class="q-number">Question ${this.examIndex + 1}</div>
            <div class="q-text">${question.question}</div>
            <div class="q-context">${question.context}</div>
        `;

        const answersContainer = document.getElementById('exam-answers');
        answersContainer.innerHTML = question.options.map((opt, i) => `
            <button class="exam-answer ${this.examAnswers[this.examIndex] === opt ? 'selected' : ''}"
                    data-answer="${opt}">${opt}</button>
        `).join('');

        answersContainer.querySelectorAll('.exam-answer').forEach(btn => {
            btn.addEventListener('click', () => this.selectExamAnswer(btn));
        });

        // Update navigation
        document.getElementById('exam-prev').disabled = this.examIndex === 0;

        const isLast = this.examIndex === this.examQuestions.length - 1;
        document.getElementById('exam-next').style.display = isLast ? 'none' : 'block';
        document.getElementById('exam-finish').style.display = isLast ? 'block' : 'none';
    }

    selectExamAnswer(btn) {
        document.querySelectorAll('.exam-answer').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        this.examAnswers[this.examIndex] = btn.dataset.answer;
    }

    prevExamQuestion() {
        if (this.examIndex > 0) {
            this.examIndex--;
            this.showExamQuestion();
        }
    }

    nextExamQuestion() {
        if (this.examIndex < this.examQuestions.length - 1) {
            this.examIndex++;
            this.showExamQuestion();
        }
    }

    finishExam() {
        if (this.examTimer) {
            clearInterval(this.examTimer);
            this.examTimer = null;
        }

        let correct = 0;
        this.examQuestions.forEach((q, i) => {
            if (this.examAnswers[i] === q.correctAnswer) {
                correct++;
                this.recordPractice(q.tense, true);
            } else {
                this.recordPractice(q.tense, false);
            }
        });

        const percentage = Math.round((correct / this.examQuestions.length) * 100);
        let grade;
        let gradeClass;

        if (percentage >= 90) { grade = 'Excellent!'; gradeClass = 'excellent'; }
        else if (percentage >= 75) { grade = 'Good!'; gradeClass = 'good'; }
        else if (percentage >= 60) { grade = 'Pass'; gradeClass = 'pass'; }
        else { grade = 'Need Practice'; gradeClass = 'fail'; }

        document.getElementById('exam-active').style.display = 'none';
        document.getElementById('exam-results').style.display = 'block';

        document.getElementById('exam-score-value').textContent = correct;
        document.getElementById('exam-score-total').textContent = this.examQuestions.length;
        document.getElementById('exam-percentage').textContent = `${percentage}%`;

        const gradeEl = document.getElementById('exam-grade');
        gradeEl.textContent = grade;
        gradeEl.className = `score-grade ${gradeClass}`;

        this.renderExamBreakdown();
        this.updateDashboardStats();
    }

    renderExamBreakdown() {
        const container = document.getElementById('results-breakdown');
        container.innerHTML = this.examQuestions.map((q, i) => {
            const userAnswer = this.examAnswers[i] || 'No answer';
            const isCorrect = userAnswer === q.correctAnswer;

            return `
                <div class="result-item ${isCorrect ? 'correct' : 'incorrect'}">
                    <div class="result-question">
                        <strong>${q.verb.infinitive}</strong> (${TENSES[q.tense].name}, ${PERSONS[q.person].greek})
                    </div>
                    <div class="result-answer">
                        ${isCorrect ? userAnswer : `${userAnswer} → ${q.correctAnswer}`}
                    </div>
                </div>
            `;
        }).join('');
    }

    reviewExamAnswers() {
        // Scroll to breakdown
        document.getElementById('results-breakdown').scrollIntoView({ behavior: 'smooth' });
    }

    resetExam() {
        document.getElementById('exam-setup').style.display = 'block';
        document.getElementById('exam-active').style.display = 'none';
        document.getElementById('exam-results').style.display = 'none';

        document.getElementById('exam-timer').classList.remove('warning', 'danger');
    }

    // ==================== UTILITIES ====================
    shuffleArray(array) {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    }
}

// Initialize the app
const app = new GreekVerbTrainer();
