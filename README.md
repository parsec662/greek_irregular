# Greek Irregular Verbs Trainer - B1 Level

A comprehensive web-based trainer for Modern Greek irregular verbs, designed for B1 level exam preparation.

## Features

### Learning Modes

- **Dashboard**: Track your progress with statistics, streak counter, and mastery percentage
- **Learn**: Browse all irregular verbs with full conjugation tables and example sentences
- **Practice**: Multiple choice, fill-in-the-blank, and translation exercises
- **Conjugate**: Full conjugation challenge for all 6 persons
- **Exam Mode**: Timed mock exams simulating real B1 exam conditions

### Verb Coverage

Includes 35+ essential B1-level irregular verbs:
- State verbs: eimai, echo, xero, thelo, mboro, meno, agapao, fovamai
- Motion verbs: pao/pigaino, erchomai, fevgo, vgaino, baino, anevaino, katevaino
- Action verbs: pairno, dino, troo, pino, vazo, vrisko, kano, mathaino, grafo, diavazo
- Communication: leo, milao, rotao, apantao
- Perception: vlepo, akouo, katalavaino

### Tenses Covered

Each verb includes full conjugations for:
- Present (Enestotas)
- Past Simple (Aoristos)
- Imperfect (Paratatikos)
- Future Simple (Mellontas Stigmiaios)
- Perfect (Parakeimenos)
- Past Perfect (Ypersyntelikos)

### Progress Tracking

- LocalStorage persistence for progress
- Track verbs learned and mastered
- Per-tense accuracy statistics
- Daily practice streak

## Live Demo

Visit the GitHub Pages site: `https://[username].github.io/greek_irregular`

## Local Development

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
npm install
```

### Running Locally

```bash
npm start
```

Then open http://localhost:8080

### Running Tests

```bash
npm test
```

Tests use Playwright for comprehensive UI/UX testing across:
- Page load and structure
- Navigation
- Learn view functionality
- Practice mode
- Conjugation challenges
- Exam mode
- Responsive design
- LocalStorage persistence

## Project Structure

```
greek_irregular/
  index.html        # Main HTML structure
  styles.css        # Dark theme styles
  verbs.js          # Comprehensive verb database
  app.js            # Application logic
  tests/
    trainer.spec.js # Playwright tests
  playwright.config.js
  package.json
```

## Technologies

- Vanilla JavaScript (no frameworks)
- CSS3 with CSS Variables
- LocalStorage for persistence
- Playwright for testing

## License

MIT
