# arabic-party-utils

Small, dependency-free utilities for building Arabic party games,
extracted from the patterns behind [Lamma Waraq](https://lamma-waraq.onrender.com),
a party-game platform for gatherings.

## Install

```bash
npm install arabic-party-utils
```

## Usage

```js
import {
  normalizeArabicAnswer,
  answersMatch,
  generateRoomCode,
  createTurnRotation,
  shuffle,
} from "arabic-party-utils";

// Accept spelling variants of the same answer
answersMatch("الإجابة", "الاجابه"); // true
normalizeArabicAnswer("مـــدرسة!"); // "مدرسه"

// Short, easy-to-read-aloud room codes
generateRoomCode(); // "4827-KM"

// Fair turns: everyone plays once before anyone plays twice
const turns = createTurnRotation(["sara", "omar", "noura"]);
turns.next(); // "sara"

// Shuffle questions or cards
shuffle(["a", "b", "c"]);
```

## Why

Arabic party games live or die on forgiving input: players type
answers fast, on phones, with every spelling variant imaginable.
`normalizeArabicAnswer` unifies alef/ya/ta-marbuta forms, strips
diacritics and tatweel, and removes punctuation so a correct answer
is never rejected for how it was typed.

## License

MIT
