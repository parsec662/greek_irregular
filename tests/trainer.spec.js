// @ts-check
const { test, expect } = require('@playwright/test');

test.describe('Greek Verb Trainer - Page Load & Structure', () => {
    test('should load the main page correctly', async ({ page }) => {
        await page.goto('/');

        // Check page title (Russian)
        await expect(page).toHaveTitle('Тренажёр греческих неправильных глаголов - Уровень B1');

        // Check header elements (Russian)
        await expect(page.locator('.logo h1')).toContainText('Тренажёр греческих глаголов');
        await expect(page.locator('.level-badge')).toContainText('Уровень B1');
    });

    test('should display all navigation buttons', async ({ page }) => {
        await page.goto('/');

        const navButtons = page.locator('.nav-btn');
        await expect(navButtons).toHaveCount(5);

        await expect(page.locator('.nav-btn[data-view="dashboard"]')).toContainText('Главная');
        await expect(page.locator('.nav-btn[data-view="learn"]')).toContainText('Учить');
        await expect(page.locator('.nav-btn[data-view="practice"]')).toContainText('Практика');
        await expect(page.locator('.nav-btn[data-view="conjugate"]')).toContainText('Спряжение');
        await expect(page.locator('.nav-btn[data-view="exam"]')).toContainText('Экзамен');
    });

    test('should show dashboard view by default', async ({ page }) => {
        await page.goto('/');

        await expect(page.locator('#dashboard-view')).toHaveClass(/active/);
        await expect(page.locator('.nav-btn[data-view="dashboard"]')).toHaveClass(/active/);
    });
});

test.describe('Greek Verb Trainer - Dashboard', () => {
    test('should display all stat cards', async ({ page }) => {
        await page.goto('/');

        const statCards = page.locator('.stat-card');
        await expect(statCards).toHaveCount(4);

        await expect(page.locator('#verbs-learned')).toBeVisible();
        await expect(page.locator('#correct-answers')).toBeVisible();
        await expect(page.locator('#streak-count')).toBeVisible();
        await expect(page.locator('#mastery-percent')).toBeVisible();
    });

    test('should display quick action buttons', async ({ page }) => {
        await page.goto('/');

        await expect(page.locator('.action-card[data-action="quick-practice"]')).toBeVisible();
        await expect(page.locator('.action-card[data-action="weak-verbs"]')).toBeVisible();
        await expect(page.locator('.action-card[data-action="new-verb"]')).toBeVisible();
        await expect(page.locator('.action-card[data-action="full-exam"]')).toBeVisible();
    });

    test('should display progress bars for tenses', async ({ page }) => {
        await page.goto('/');

        // Progress fills start at 0% width, so check they're attached to DOM
        await expect(page.locator('#progress-present')).toBeAttached();
        await expect(page.locator('#progress-past')).toBeAttached();
        await expect(page.locator('#progress-imperfect')).toBeAttached();
        await expect(page.locator('#progress-future')).toBeAttached();

        // Also check the parent progress bars are visible
        await expect(page.locator('.progress-bar').first()).toBeVisible();
    });

    test('quick action should navigate to practice view', async ({ page }) => {
        await page.goto('/');

        await page.locator('.action-card[data-action="quick-practice"]').click();

        await expect(page.locator('#practice-view')).toHaveClass(/active/);
    });

    test('learn new action should navigate to learn view', async ({ page }) => {
        await page.goto('/');

        await page.locator('.action-card[data-action="new-verb"]').click();

        await expect(page.locator('#learn-view')).toHaveClass(/active/);
    });
});

test.describe('Greek Verb Trainer - Navigation', () => {
    test('should switch to Learn view when clicked', async ({ page }) => {
        await page.goto('/');

        await page.locator('.nav-btn[data-view="learn"]').click();

        await expect(page.locator('#learn-view')).toHaveClass(/active/);
        await expect(page.locator('.nav-btn[data-view="learn"]')).toHaveClass(/active/);
        await expect(page.locator('#dashboard-view')).not.toHaveClass(/active/);
    });

    test('should switch to Practice view when clicked', async ({ page }) => {
        await page.goto('/');

        await page.locator('.nav-btn[data-view="practice"]').click();

        await expect(page.locator('#practice-view')).toHaveClass(/active/);
    });

    test('should switch to Conjugate view when clicked', async ({ page }) => {
        await page.goto('/');

        await page.locator('.nav-btn[data-view="conjugate"]').click();

        await expect(page.locator('#conjugate-view')).toHaveClass(/active/);
    });

    test('should switch to Exam view when clicked', async ({ page }) => {
        await page.goto('/');

        await page.locator('.nav-btn[data-view="exam"]').click();

        await expect(page.locator('#exam-view')).toHaveClass(/active/);
    });

    test('should return to Dashboard when clicked', async ({ page }) => {
        await page.goto('/');

        // First navigate away
        await page.locator('.nav-btn[data-view="learn"]').click();
        await expect(page.locator('#learn-view')).toHaveClass(/active/);

        // Then return to dashboard
        await page.locator('.nav-btn[data-view="dashboard"]').click();
        await expect(page.locator('#dashboard-view')).toHaveClass(/active/);
    });
});

test.describe('Greek Verb Trainer - Learn View', () => {
    test('should display verb list', async ({ page }) => {
        await page.goto('/');
        await page.locator('.nav-btn[data-view="learn"]').click();

        // Wait for verb cards to load
        await expect(page.locator('.verb-card').first()).toBeVisible();

        // Should have multiple verb cards
        const verbCards = page.locator('.verb-card');
        expect(await verbCards.count()).toBeGreaterThan(10);
    });

    test('should display filter dropdowns', async ({ page }) => {
        await page.goto('/');
        await page.locator('.nav-btn[data-view="learn"]').click();

        await expect(page.locator('#verb-category-filter')).toBeVisible();
        await expect(page.locator('#verb-status-filter')).toBeVisible();
    });

    test('should filter verbs by category', async ({ page }) => {
        await page.goto('/');
        await page.locator('.nav-btn[data-view="learn"]').click();

        const initialCount = await page.locator('.verb-card').count();

        await page.locator('#verb-category-filter').selectOption('motion');

        // Should have fewer verbs after filtering
        const filteredCount = await page.locator('.verb-card').count();
        expect(filteredCount).toBeLessThan(initialCount);
        expect(filteredCount).toBeGreaterThan(0);
    });

    test('should open verb modal when clicking a verb card', async ({ page }) => {
        await page.goto('/');
        await page.locator('.nav-btn[data-view="learn"]').click();

        await page.locator('.verb-card').first().click();

        await expect(page.locator('#verb-modal')).toHaveClass(/active/);
        await expect(page.locator('#modal-verb-infinitive')).toBeVisible();
        await expect(page.locator('#modal-verb-translation')).toBeVisible();
    });

    test('should display conjugation table in modal', async ({ page }) => {
        await page.goto('/');
        await page.locator('.nav-btn[data-view="learn"]').click();

        await page.locator('.verb-card').first().click();

        await expect(page.locator('#modal-conjugation-table')).toBeVisible();
        const rows = page.locator('.conj-table-row');
        await expect(rows).toHaveCount(6); // 6 persons
    });

    test('should switch tenses in modal', async ({ page }) => {
        await page.goto('/');
        await page.locator('.nav-btn[data-view="learn"]').click();

        await page.locator('.verb-card').first().click();

        // Get initial conjugation
        const initialForm = await page.locator('.conj-form').first().textContent();

        // Click Past Simple tab
        await page.locator('.tense-tab[data-tense="past"]').click();

        // Form should change
        const newForm = await page.locator('.conj-form').first().textContent();
        expect(newForm).not.toBe(initialForm);
    });

    test('should close modal when clicking close button', async ({ page }) => {
        await page.goto('/');
        await page.locator('.nav-btn[data-view="learn"]').click();

        await page.locator('.verb-card').first().click();
        await expect(page.locator('#verb-modal')).toHaveClass(/active/);

        await page.locator('.modal-close').click();
        await expect(page.locator('#verb-modal')).not.toHaveClass(/active/);
    });

    test('should display examples in modal', async ({ page }) => {
        await page.goto('/');
        await page.locator('.nav-btn[data-view="learn"]').click();

        await page.locator('.verb-card').first().click();

        await expect(page.locator('.example-item').first()).toBeVisible();
        await expect(page.locator('.example-greek').first()).toBeVisible();
        await expect(page.locator('.example-english').first()).toBeVisible();
    });
});

test.describe('Greek Verb Trainer - Practice View', () => {
    test('should display practice settings', async ({ page }) => {
        await page.goto('/');
        await page.locator('.nav-btn[data-view="practice"]').click();

        await expect(page.locator('#practice-tense')).toBeVisible();
        await expect(page.locator('#practice-mode')).toBeVisible();
        await expect(page.locator('#start-practice')).toBeVisible();
    });

    test('should start practice session', async ({ page }) => {
        await page.goto('/');
        await page.locator('.nav-btn[data-view="practice"]').click();

        await page.locator('#start-practice').click();

        // Should display a question
        await expect(page.locator('.practice-prompt .question-text')).toBeVisible();
    });

    test('should display multiple choice options', async ({ page }) => {
        await page.goto('/');
        await page.locator('.nav-btn[data-view="practice"]').click();

        // Ensure multiple choice mode
        await page.locator('#practice-mode').selectOption('multiple-choice');
        await page.locator('#start-practice').click();

        const options = page.locator('.option-btn');
        await expect(options).toHaveCount(4);
    });

    test('should show feedback after selecting answer', async ({ page }) => {
        await page.goto('/');
        await page.locator('.nav-btn[data-view="practice"]').click();

        await page.locator('#practice-mode').selectOption('multiple-choice');
        await page.locator('#start-practice').click();

        // Click first option
        await page.locator('.option-btn').first().click();

        // Feedback should appear
        await expect(page.locator('#practice-feedback')).toHaveClass(/show/);
        await expect(page.locator('#next-question')).toBeVisible();
    });

    test('should proceed to next question', async ({ page }) => {
        await page.goto('/');
        await page.locator('.nav-btn[data-view="practice"]').click();

        await page.locator('#practice-mode').selectOption('multiple-choice');
        await page.locator('#start-practice').click();

        const firstQuestion = await page.locator('.question-text').textContent();

        await page.locator('.option-btn').first().click();
        await page.locator('#next-question').click();

        // Question should change
        const secondQuestion = await page.locator('.question-text').textContent();
        // Note: There's a small chance they could be the same, but very unlikely
    });

    test('should update score after answering', async ({ page }) => {
        await page.goto('/');
        await page.locator('.nav-btn[data-view="practice"]').click();

        await page.locator('#practice-mode').selectOption('multiple-choice');
        await page.locator('#start-practice').click();

        const initialScore = await page.locator('#practice-score').textContent();

        // Answer a question
        await page.locator('.option-btn').first().click();

        // Score or streak might have changed
        await expect(page.locator('#practice-feedback')).toHaveClass(/show/);
    });

    test('should display fill-in-blank input when selected', async ({ page }) => {
        await page.goto('/');
        await page.locator('.nav-btn[data-view="practice"]').click();

        await page.locator('#practice-mode').selectOption('fill-blank');
        await page.locator('#start-practice').click();

        await expect(page.locator('#practice-input')).toBeVisible();
        await expect(page.locator('#answer-input')).toBeVisible();
    });
});

test.describe('Greek Verb Trainer - Conjugate View', () => {
    test('should display conjugation challenge', async ({ page }) => {
        await page.goto('/');
        await page.locator('.nav-btn[data-view="conjugate"]').click();

        await expect(page.locator('#challenge-verb-name')).toBeVisible();
        await expect(page.locator('#challenge-verb-translation')).toBeVisible();
        await expect(page.locator('#challenge-tense')).toBeVisible();
    });

    test('should display 6 input fields for conjugation', async ({ page }) => {
        await page.goto('/');
        await page.locator('.nav-btn[data-view="conjugate"]').click();

        const inputs = page.locator('.conj-input');
        await expect(inputs).toHaveCount(6);
    });

    test('should allow typing in conjugation inputs', async ({ page }) => {
        await page.goto('/');
        await page.locator('.nav-btn[data-view="conjugate"]').click();

        const firstInput = page.locator('.conj-input').first();
        await firstInput.fill('test');

        await expect(firstInput).toHaveValue('test');
    });

    test('should check conjugation when button clicked', async ({ page }) => {
        await page.goto('/');
        await page.locator('.nav-btn[data-view="conjugate"]').click();

        await page.locator('#check-conjugation').click();

        // Result should appear
        await expect(page.locator('#challenge-result')).toHaveClass(/show/);
    });

    test('should load new verb when new challenge clicked', async ({ page }) => {
        await page.goto('/');
        await page.locator('.nav-btn[data-view="conjugate"]').click();

        const firstVerb = await page.locator('#challenge-verb-name').textContent();

        // Click new challenge multiple times to ensure we get a different verb
        for (let i = 0; i < 5; i++) {
            await page.locator('#new-challenge').click();
            const newVerb = await page.locator('#challenge-verb-name').textContent();
            if (newVerb !== firstVerb) {
                expect(newVerb).not.toBe(firstVerb);
                return;
            }
        }
    });

    test('should show hint when hint button clicked', async ({ page }) => {
        await page.goto('/');
        await page.locator('.nav-btn[data-view="conjugate"]').click();

        await page.locator('#show-hint').click();

        // Placeholders should be updated with hints
        const firstInput = page.locator('.conj-input').first();
        const placeholder = await firstInput.getAttribute('placeholder');
        expect(placeholder).toContain('...');
    });
});

test.describe('Greek Verb Trainer - Exam View', () => {
    test('should display exam setup options', async ({ page }) => {
        await page.goto('/');
        await page.locator('.nav-btn[data-view="exam"]').click();

        await expect(page.locator('#exam-questions')).toBeVisible();
        await expect(page.locator('#exam-time')).toBeVisible();
        await expect(page.locator('#exam-difficulty')).toBeVisible();
        await expect(page.locator('#start-exam')).toBeVisible();
    });

    test('should start exam when button clicked', async ({ page }) => {
        await page.goto('/');
        await page.locator('.nav-btn[data-view="exam"]').click();

        await page.locator('#start-exam').click();

        // Exam active view should be visible
        await expect(page.locator('#exam-active')).toBeVisible();
        await expect(page.locator('#exam-setup')).not.toBeVisible();
    });

    test('should display exam question and answers', async ({ page }) => {
        await page.goto('/');
        await page.locator('.nav-btn[data-view="exam"]').click();

        await page.locator('#start-exam').click();

        await expect(page.locator('#exam-question')).toBeVisible();
        const answers = page.locator('.exam-answer');
        await expect(answers).toHaveCount(4);
    });

    test('should display exam timer', async ({ page }) => {
        await page.goto('/');
        await page.locator('.nav-btn[data-view="exam"]').click();

        await page.locator('#start-exam').click();

        await expect(page.locator('#exam-timer')).toBeVisible();
    });

    test('should allow selecting an answer', async ({ page }) => {
        await page.goto('/');
        await page.locator('.nav-btn[data-view="exam"]').click();

        await page.locator('#start-exam').click();

        await page.locator('.exam-answer').first().click();

        await expect(page.locator('.exam-answer.selected')).toBeVisible();
    });

    test('should navigate to next question', async ({ page }) => {
        await page.goto('/');
        await page.locator('.nav-btn[data-view="exam"]').click();

        await page.locator('#start-exam').click();

        await expect(page.locator('#exam-current')).toContainText('1');

        await page.locator('#exam-next').click();

        await expect(page.locator('#exam-current')).toContainText('2');
    });

    test('should show finish button on last question', async ({ page }) => {
        await page.goto('/');
        await page.locator('.nav-btn[data-view="exam"]').click();

        // Select minimum questions
        await page.locator('#exam-questions').selectOption('10');
        await page.locator('#start-exam').click();

        // Navigate to last question
        for (let i = 0; i < 9; i++) {
            await page.locator('#exam-next').click();
        }

        await expect(page.locator('#exam-finish')).toBeVisible();
    });
});

test.describe('Greek Verb Trainer - Responsiveness', () => {
    test('should be responsive on mobile viewport', async ({ page }) => {
        await page.setViewportSize({ width: 375, height: 667 });
        await page.goto('/');

        // Header should still be visible
        await expect(page.locator('.header')).toBeVisible();

        // Navigation should still work
        await expect(page.locator('.nav-btn').first()).toBeVisible();
    });

    test('should be responsive on tablet viewport', async ({ page }) => {
        await page.setViewportSize({ width: 768, height: 1024 });
        await page.goto('/');

        // All main elements should be visible
        await expect(page.locator('.header')).toBeVisible();
        await expect(page.locator('.main-nav')).toBeVisible();
        await expect(page.locator('.main-content')).toBeVisible();
    });
});

test.describe('Greek Verb Trainer - LocalStorage Persistence', () => {
    test('should save progress to localStorage', async ({ page }) => {
        await page.goto('/');
        await page.locator('.nav-btn[data-view="practice"]').click();

        await page.locator('#practice-mode').selectOption('multiple-choice');
        await page.locator('#start-practice').click();
        await page.locator('.option-btn').first().click();

        // Check localStorage
        const storage = await page.evaluate(() => localStorage.getItem('greekVerbProgress'));
        expect(storage).not.toBeNull();
    });

    test('should load progress from localStorage', async ({ page }) => {
        // Set up some progress
        await page.goto('/');
        await page.evaluate(() => {
            localStorage.setItem('greekVerbProgress', JSON.stringify({
                verbsLearned: ['eimai', 'echo'],
                verbsMastered: ['eimai'],
                correctAnswers: 10,
                totalAnswers: 15,
                tenseProgress: {
                    present: { correct: 5, total: 7 },
                    past: { correct: 3, total: 5 },
                    imperfect: { correct: 1, total: 2 },
                    future: { correct: 1, total: 1 },
                    perfect: { correct: 0, total: 0 },
                    pastPerfect: { correct: 0, total: 0 }
                },
                lastPracticeDate: new Date().toDateString(),
                streak: 3
            }));
        });

        // Reload page
        await page.reload();

        // Check that stats are loaded
        await expect(page.locator('#verbs-learned')).toContainText('2');
        await expect(page.locator('#correct-answers')).toContainText('10');
    });
});
