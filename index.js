const ARABIC_DIACRITICS = /[\u064B-\u065F\u0670]/g;
const TATWEEL = /\u0640/g;

/**
 * Normalize an Arabic answer so spelling variants compare equal:
 * strips diacritics and tatweel, unifies alef/ya/ta-marbuta forms,
 * removes punctuation, and collapses whitespace.
 */
export function normalizeArabicAnswer(text) {
  return String(text ?? "")
    .normalize("NFKC")
    .replace(ARABIC_DIACRITICS, "")
    .replace(TATWEEL, "")
    .replace(/[إأآٱ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/ؤ/g, "و")
    .replace(/ئ/g, "ي")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

/** True when two answers match after Arabic normalization. */
export function answersMatch(a, b) {
  const na = normalizeArabicAnswer(a);
  return na.length > 0 && na === normalizeArabicAnswer(b);
}

const CODE_LETTERS = "ABCDEFGHJKMNPQRSTUVWXYZ"; // no I, L, O: easy to read aloud

/**
 * Generate a short room code like "4827-KM": digits plus two letters,
 * avoiding characters people mishear or misread.
 */
export function generateRoomCode({ digits = 4, letters = 2, random = Math.random } = {}) {
  let code = "";
  for (let i = 0; i < digits; i++) code += Math.floor(random() * 10);
  if (letters > 0) {
    code += "-";
    for (let i = 0; i < letters; i++) {
      code += CODE_LETTERS[Math.floor(random() * CODE_LETTERS.length)];
    }
  }
  return code;
}

/**
 * Fair turn rotation: yields player ids in order, skipping anyone
 * who has already had a turn this round, then starts a new round.
 */
export function createTurnRotation(playerIds) {
  const players = [...playerIds];
  let queue = [...players];
  return {
    next() {
      if (players.length === 0) return null;
      if (queue.length === 0) queue = [...players];
      return queue.shift();
    },
    remainingThisRound() {
      return [...queue];
    },
    addPlayer(id) {
      if (!players.includes(id)) {
        players.push(id);
        queue.push(id);
      }
    },
    removePlayer(id) {
      const i = players.indexOf(id);
      if (i >= 0) players.splice(i, 1);
      queue = queue.filter((p) => p !== id);
    },
  };
}

/** Shuffle a copy of an array (Fisher-Yates). */
export function shuffle(items, random = Math.random) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
