const pool = [
  'I played 3 different instruments in grade school band',
  'I once built a bench out of two Mac Pro Towers',
  'I think David Tennant is the best Doctor',
  'I think FF6 is the best FF',
  "I've become obsessed with getting tattoos",
  "I'm terrified of public speaking",
  'I try to watch every Godzilla movie every year',
  // Already used in a talk:
  // 'I have visited the Jedi Temple Island',
  // 'I think MM3 is superior to MM2',
  // "I'm a cat person... now",
  // Benched:
  // 'Wife & I born 12-ish hours apart',
  // 'Own 455 LEGO Sets and 95K bricks',
  // 'Founding member of U of A Paintball Team',
]

function pickTwo(items: string[]) {
  const first = Math.floor(Math.random() * items.length)
  const rest = items.filter((_, i) => i !== first)
  return [items[first], rest[Math.floor(Math.random() * rest.length)]]
}

/** Two random facts, picked once per page load so they stay put while navigating. */
export const facts = pickTwo(pool)
