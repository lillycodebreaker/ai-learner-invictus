// Vocabulary words for 3rd graders
export type VocabWord = {
  word: string
  definition: string
  example: string
  emoji: string
  color: string
}

export const VOCAB_WORDS: VocabWord[] = [
  {
    word: 'Adventure',
    definition: 'An exciting and sometimes dangerous journey or experience',
    example: 'Going on a hike in the forest was a big adventure!',
    emoji: '🗺️',
    color: 'from-orange-400 to-pink-500',
  },
  {
    word: 'Curious',
    definition: 'Wanting to know or learn about something',
    example: 'The curious cat sniffed every corner of the room.',
    emoji: '🔍',
    color: 'from-blue-400 to-purple-500',
  },
  {
    word: 'Enormous',
    definition: 'Very, very large in size',
    example: 'The enormous elephant was bigger than a bus!',
    emoji: '🐘',
    color: 'from-green-400 to-teal-500',
  },
  {
    word: 'Grateful',
    definition: 'Feeling thankful for something kind someone did',
    example: 'She was grateful when her friend shared lunch with her.',
    emoji: '🙏',
    color: 'from-yellow-400 to-orange-500',
  },
  {
    word: 'Imagine',
    definition: 'To create a picture or idea in your mind',
    example: 'Can you imagine a world made of candy?',
    emoji: '💭',
    color: 'from-pink-400 to-rose-500',
  },
  {
    word: 'Brave',
    definition: 'Having courage to do something scary or difficult',
    example: 'The brave firefighter ran into the burning building.',
    emoji: '🦁',
    color: 'from-red-400 to-orange-500',
  },
  {
    word: 'Discover',
    definition: 'To find or learn something for the very first time',
    example: 'Scientists discover new animals in the ocean every year.',
    emoji: '⭐',
    color: 'from-indigo-400 to-blue-500',
  },
  {
    word: 'Peaceful',
    definition: 'Calm, quiet, and without any trouble or fighting',
    example: 'The library is a peaceful place to read books.',
    emoji: '🕊️',
    color: 'from-cyan-400 to-blue-500',
  },
  {
    word: 'Brilliant',
    definition: 'Very, very smart or shining with a bright light',
    example: 'She had a brilliant idea to fix the broken toy.',
    emoji: '💡',
    color: 'from-yellow-300 to-amber-500',
  },
  {
    word: 'Joyful',
    definition: 'Feeling very happy and full of joy inside',
    example: 'The children were joyful when they saw the snow.',
    emoji: '😊',
    color: 'from-fuchsia-400 to-pink-500',
  },
]

export type UserPreferences = {
  name: string
  musicGenre: string
  singer: string
  learningStyle: 'visual' | 'audio'
}

export function generateLyrics(word: VocabWord, prefs: UserPreferences): string {
  const { word: w, definition, example } = word
  const { singer, musicGenre } = prefs

  const templates: Record<string, string> = {
    Pop: `🎵 Hey hey, it's a brand new day!
${singer} is here to help us play!
The word is "${w.toUpperCase()}" — remember it well,
It means: ${definition}.
Like in the sentence: "${example}"
Say it loud, sing it clear — "${w}"! 🎵`,

    'Hip-Hop': `🎤 Yo yo, ${singer} on the mic!
The word is "${w.toUpperCase()}", it's feelin' right!
${definition} — that's the meaning, don't you know?
Let the word flow, let it grow!
"${example}"
Drop it: "${w}"! 🎤`,

    Rock: `🎸 ROCK ON with ${singer}!
Here comes the power word: "${w.toUpperCase()}"!
It MEANS: ${definition}!
Picture this: "${example}"
YEAH! Say it LOUD: "${w}"! 🎸`,

    Country: `🤠 Well howdy, ${singer} here to say,
There's a brand new word to learn today!
"${w.toUpperCase()}" — now what does it mean?
${definition} — the best word you've seen!
Out in the fields of green:
"${example}" 🤠`,

    Classical: `🎻 Maestro ${singer} begins to play,
A beautiful word for you today.
"${w.toUpperCase()}" — how wonderful it sounds!
${definition}, as joy abounds.
Listen closely: "${example}" 🎻`,

    'K-Pop': `✨ Annyeong! ${singer} is here!
The word "${w.toUpperCase()}" — let's make it clear!
${definition} — aigoo, so cool!
Remember this golden rule!
"${example}" — saranghae! ✨`,
  }

  return templates[musicGenre] || templates['Pop']
}

export const MUSIC_GENRES = ['Pop', 'Hip-Hop', 'Rock', 'Country', 'Classical', 'K-Pop']
export const GENRE_EMOJIS: Record<string, string> = {
  Pop: '🎵',
  'Hip-Hop': '🎤',
  Rock: '🎸',
  Country: '🤠',
  Classical: '🎻',
  'K-Pop': '✨',
}
