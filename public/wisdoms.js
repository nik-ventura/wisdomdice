// Коллекция мудростей. У каждой статьи в SOURCES есть added — дата добавления (по ней работает метка «Новое»). Новые статьи добавляются сюда: источник в SOURCES, мудрости в WISDOMS, связи в RELATED_PAIRS, новые темы в TAGS.

// Книжная полка: книги, на которые опираются статьи (SOURCES[x].refs, kind "book", поле book → ключ здесь).
// q — запрос для поиска обложки в Open Library (через Worker /api/cover/<ключ>); hue — цвет запасной обложки.
const BOOKS = {
  "bhagavad-gita":   { ru: "Бхагавадгита", en: "Bhagavad Gita", authorRu: "Древнеиндийский эпос", authorEn: "Ancient Indian scripture", q: "Bhagavad Gita", hue: 28 },
  "think-grow-rich": { ru: "Думай и богатей", en: "Think and Grow Rich", authorRu: "Наполеон Хилл", authorEn: "Napoleon Hill", q: "Think and Grow Rich Napoleon Hill", hue: 140 },
  "dhammapada":      { ru: "Дхаммапада", en: "Dhammapada", authorRu: "Буддийский канон", authorEn: "Buddhist canon", q: "Dhammapada", hue: 42 },
  "notes-underground": { ru: "Записки из подполья", en: "Notes from Underground", authorRu: "Фёдор Достоевский", authorEn: "Fyodor Dostoevsky", q: "Notes from Underground Dostoevsky", hue: 210 },
  "brothers-karamazov": { ru: "Братья Карамазовы", en: "The Brothers Karamazov", authorRu: "Фёдор Достоевский", authorEn: "Fyodor Dostoevsky", q: "The Brothers Karamazov Dostoevsky", hue: 350 },
  "crime-punishment": { ru: "Преступление и наказание", en: "Crime and Punishment", authorRu: "Фёдор Достоевский", authorEn: "Fyodor Dostoevsky", q: "Crime and Punishment Dostoevsky", hue: 0 },
  "tao-te-ching":    { ru: "Дао дэ цзин", en: "Tao Te Ching", authorRu: "Лао-цзы", authorEn: "Laozi", q: "Tao Te Ching", hue: 165 },
  "gulag-archipelago": { ru: "Архипелаг ГУЛАГ", en: "The Gulag Archipelago", authorRu: "Александр Солженицын", authorEn: "Aleksandr Solzhenitsyn", q: "The Gulag Archipelago Solzhenitsyn", hue: 220 },
  "wherever-you-go": { ru: "Куда бы ты ни шёл — ты уже там", en: "Wherever You Go, There You Are", authorRu: "Джон Кабат-Зинн", authorEn: "Jon Kabat-Zinn", q: "Wherever You Go There You Are Jon Kabat Zinn", isbn: ["9781401307783", "1401307787", "0786860707", "9780786860708"], hue: 190 },
  "extreme-ownership": { ru: "Экстремальная воля", en: "Extreme Ownership", authorRu: "Джоко Виллинк, Лейф Бабин", authorEn: "Jocko Willink, Leif Babin", q: "Extreme Ownership Willink Babin", isbn: ["9781250067050", "9781250183866", "9785041132590"], hue: 12 },
  "scarcity":        { ru: "Дефицит", en: "Scarcity", authorRu: "Сендхил Муллайнатан, Эльдар Шафир", authorEn: "Sendhil Mullainathan, Eldar Shafir", q: "Scarcity Mullainathan Shafir", hue: 270 },
  "meditations": { ru: "Размышления", en: "Meditations", authorRu: "Марк Аврелий", authorEn: "Marcus Aurelius", q: "Meditations Marcus Aurelius", isbn: ["9780812968255"], hue: 35 },
  "psychology-of-money": { ru: "Психология денег", en: "The Psychology of Money", authorRu: "Морган Хаусел", authorEn: "Morgan Housel", q: "The Psychology of Money Morgan Housel", isbn: ["9780857197689"], hue: 150 },
  "nonviolent-communication": { ru: "Ненасильственное общение", en: "Nonviolent Communication", authorRu: "Маршалл Розенберг", authorEn: "Marshall B. Rosenberg", q: "Nonviolent Communication Rosenberg", isbn: ["9781892005281"], hue: 200 },
  "four-thousand-weeks": { ru: "Четыре тысячи недель", en: "Four Thousand Weeks", authorRu: "Оливер Буркеман", authorEn: "Oliver Burkeman", q: "Four Thousand Weeks Burkeman", isbn: ["9780374159122"], hue: 320 },
  "how-to-talk-kids": { ru: "Как говорить, чтобы дети слушали, и как слушать, чтобы дети говорили", en: "How to Talk So Kids Will Listen & Listen So Kids Will Talk", authorRu: "Адель Фабер, Элейн Мазлиш", authorEn: "Adele Faber, Elaine Mazlish", q: "How to Talk So Kids Will Listen Faber Mazlish", isbn: ["9781451663884"], hue: 95 },
  "platonic": { ru: "Platonic. Как заводить и сохранять друзей", en: "Platonic", authorRu: "Мариса Франко", authorEn: "Marisa G. Franco", q: "Platonic Marisa Franco", hue: 185 },
  "seven-principles": { ru: "Семь принципов счастливого брака", en: "The Seven Principles for Making Marriage Work", authorRu: "Джон Готтман, Нэн Сильвер", authorEn: "John Gottman, Nan Silver", q: "Seven Principles for Making Marriage Work Gottman", isbn: ["9780553447712"], hue: 0 },
  "hold-me-tight": { ru: "Обними меня крепче", en: "Hold Me Tight", authorRu: "Сью Джонсон", authorEn: "Sue Johnson", q: "Hold Me Tight Sue Johnson", isbn: ["9780316113007"], hue: 340 },
  "all-about-love": { ru: "Всё о любви", en: "All About Love", authorRu: "Белл Хукс", authorEn: "Bell Hooks", q: "All About Love bell hooks", isbn: ["9780060959470"], hue: 300 },
  "friends-dunbar": { ru: "Друзья", en: "Friends: Understanding the Power of our Most Important Relationships", authorRu: "Робин Данбар", authorEn: "Robin Dunbar", q: "Friends Robin Dunbar", isbn: ["9780349143576"], hue: 45 },
  "plays-well": { ru: "Ладить с людьми", en: "Plays Well with Others", authorRu: "Эрик Баркер", authorEn: "Eric Barker", q: "Plays Well with Others Eric Barker", hue: 265 },
  "letters-stoic": { ru: "Нравственные письма к Луцилию", en: "Letters from a Stoic", authorRu: "Сенека", authorEn: "Seneca", q: "Letters from a Stoic Seneca", hue: 25 },
  "franklin-autobiography": { ru: "Автобиография", en: "The Autobiography of Benjamin Franklin", authorRu: "Бенджамин Франклин", authorEn: "Benjamin Franklin", q: "Autobiography of Benjamin Franklin", hue: 210 },
  "nicomachean-ethics": { ru: "Никомахова этика", en: "Nicomachean Ethics", authorRu: "Аристотель", authorEn: "Aristotle", q: "Nicomachean Ethics Aristotle", hue: 40 },
  "mans-search-for-meaning": { ru: "Человек в поисках смысла", en: "Man's Search for Meaning", authorRu: "Виктор Франкл", authorEn: "Viktor E. Frankl", q: "Man's Search for Meaning Frankl", isbn: ["9780807014295"], hue: 15 },
  "myth-of-sisyphus": { ru: "Миф о Сизифе", en: "The Myth of Sisyphus", authorRu: "Альбер Камю", authorEn: "Albert Camus", q: "The Myth of Sisyphus Camus", hue: 190 },
  "apology-plato": { ru: "Апология Сократа", en: "Apology", authorRu: "Платон", authorEn: "Plato", q: "Apology of Socrates Plato", hue: 55 }
};

const SOURCES = {
  cheatcodes: {
    title: "12 Cheatcodes That Make It Impossible To Fail At Life",
    author: "Godfrey The Great",
    url: "https://medium.com/@godfreythegreat/12-cheatcodes-that-make-it-impossible-to-fail-at-life-015aafe4bf9e",
    added: "2026-11-18"
  },
  rules20: {
    title: "20 Tiny Rules I Follow That Quietly Make Life 10x Easier",
    author: "Olly Jay",
    url: "https://medium.com/change-your-mind/20-tiny-rules-i-follow-that-quietly-make-life-10x-easier-d39191a13225",
    added: "2026-11-18"
  },
  gita: {
    title: "The Bhagavad Gita’s Most Powerful Secrets For Life",
    author: "Thomas Oppong",
    url: "https://medium.com/personal-growth/the-bhagavad-gitas-most-powerful-secrets-for-life-aa2370ccad37",
    refs: [
      { kind: "book", ru: "Бхагавадгита", en: "Bhagavad Gita", book: "bhagavad-gita" }
    ],
    added: "2026-11-18"
  },
  nietzsche: {
    title: "This is Nietzsche’s Best Life Advice I Ever Read",
    author: "Thomas Oppong",
    url: "https://medium.com/personal-growth/this-is-nietzsches-best-life-advice-i-ever-read-0ca8aeeefde2",
    refs: [
      { kind: "person", ru: "Фридрих Ницше", en: "Friedrich Nietzsche" }
    ],
    added: "2026-11-28"
  },
  unfair: {
    title: "Nine unusual things you can do to gain a significant ‘unfair’ life advantage",
    author: "Alex Mathers",
    url: "https://medium.com/@iamalexmathers/nine-unusual-things-you-can-do-to-gain-a-significant-unfair-life-advantage-44d076948d82",
    added: "2026-11-28"
  },
  excitement: {
    title: "11 unconventional ideas for injecting more excitement into your monotonous day",
    author: "Alex Mathers",
    url: "https://medium.com/@iamalexmathers/11-unconventional-ideas-for-injecting-more-excitement-into-your-monotonous-day-df3f01204d10",
    added: "2026-11-28"
  },
  hill: {
    title: "Why “How to Think and Grow Rich” by Napoleon Hill, Actually Makes you Rich",
    author: "Max Matsinger",
    url: "https://medium.com/illumination/why-how-to-think-and-grow-rich-by-napoleon-hill-actually-makes-you-rich-403fb1012001",
    refs: [
      { kind: "book", ru: "«Думай и богатей»", en: "Think and Grow Rich", book: "think-grow-rich" },
      { kind: "person", ru: "Наполеон Хилл", en: "Napoleon Hill" }
    ],
    added: "2026-11-28"
  },
  psy20: {
    title: "All the Best-Selling Psychology Books, Boiled Down to 20 Simple Rules",
    author: "Thomas Oppong",
    url: "https://medium.com/personal-growth/all-the-best-selling-psychology-books-boiled-down-to-20-simple-rules-345a21437b6f",
    added: "2026-11-18"
  },
  placethem: {
    title: "accept people as they are, but place them where they belong.",
    author: "cher",
    url: "https://medium.com/@cherylkoo/accept-people-as-they-are-but-place-them-where-they-belong-d36087f4c28f",
    added: "2026-11-18"
  },
  happy7: {
    title: "7 Proven Habits of The Happiest People (That You Can Start Today)",
    author: "Utsuk Agarwal",
    url: "https://medium.com/write-a-catalyst/7-proven-habits-of-the-happiest-people-that-you-can-start-today-25378d260e35",
    added: "2026-11-28"
  },
  surrender: {
    title: "When I Surrendered These Things to the Universe, Everything Fell Into Place",
    author: "Katarzyna Portka",
    url: "https://medium.com/change-your-mind/when-i-surrendered-these-things-to-the-universe-everything-fell-into-place-d774aa8a4f82",
    added: "2026-11-28"
  },
  buddha: {
    title: "5 Most Powerful Buddha Quotes That Sum Up His Teachings",
    author: "Thomas Oppong",
    url: "https://thomas-oppong.medium.com/5-most-powerful-buddha-quotes-that-sum-up-his-teachings-781e97021349",
    refs: [
      { kind: "book", ru: "Дхаммапада", en: "Dhammapada", book: "dhammapada" },
      { kind: "person", ru: "Марк Аврелий", en: "Marcus Aurelius" },
      { kind: "person", ru: "Эпиктет", en: "Epictetus" },
      { kind: "person", ru: "Джеймс Доти", en: "James R. Doty" }
    ],
    added: "2026-12-01"
  },
  dostoevsky: {
    title: "The Genius of Dostoevsky. These Are His 7 Rules For Your Best Life Right Now",
    author: "Thomas Oppong",
    url: "https://thomas-oppong.medium.com/the-genius-of-dostoevsky-these-are-his-7-rules-for-your-best-life-right-now-780a2187cd09",
    refs: [
      { kind: "person", ru: "Фёдор Достоевский", en: "Fyodor Dostoevsky" },
      { kind: "book", ru: "«Записки из подполья»", en: "Notes from Underground", book: "notes-underground" },
      { kind: "book", ru: "«Братья Карамазовы»", en: "The Brothers Karamazov", book: "brothers-karamazov" },
      { kind: "book", ru: "«Преступление и наказание»", en: "Crime and Punishment", book: "crime-punishment" },
      { kind: "person", ru: "Сёрен Кьеркегор", en: "Søren Kierkegaard" }
    ],
    added: "2026-12-01"
  },
  laotzu: {
    title: "Lao Tzu’s Forgotten Secrets For Life That 99% of People Never Discover",
    author: "Thomas Oppong",
    url: "https://thomas-oppong.medium.com/lao-tzus-forgotten-secrets-for-life-that-99-of-people-never-discover-fb41253de568",
    refs: [
      { kind: "person", ru: "Лао-цзы", en: "Laozi" },
      { kind: "book", ru: "«Дао дэ цзин»", en: "Tao Te Ching", book: "tao-te-ching" },
      { kind: "idea", ru: "У-вэй", en: "Wu wei" },
      { kind: "person", ru: "Рабиндранат Тагор", en: "Rabindranath Tagore" },
      { kind: "person", ru: "Генри Дэвид Торо", en: "Henry David Thoreau" },
      { kind: "person", ru: "Марк Аврелий", en: "Marcus Aurelius" }
    ],
    added: "2026-12-02"
  },
  oneskill: {
    title: "You’re One Skill (or One Habit) Away From a Completely Different Life",
    author: "Thomas Oppong",
    url: "https://medium.com/personal-growth/youre-one-skill-or-one-habit-away-from-a-completely-different-life-4da828e984de",
    refs: [
      { kind: "person", ru: "Александр Солженицын", en: "Aleksandr Solzhenitsyn" },
      { kind: "book", ru: "«Архипелаг ГУЛАГ»", en: "The Gulag Archipelago", book: "gulag-archipelago" },
      { kind: "idea", ru: "Кайдзен", en: "Kaizen" },
      { kind: "person", ru: "Джеймс Клир", en: "James Clear" },
      { kind: "person", ru: "Архимед", en: "Archimedes" },
      { kind: "person", ru: "Аристотель", en: "Aristotle" }
    ],
    added: "2026-12-02"
  },
  lead: {
    title: "99% of Women Love This, But They’ll Never Ask You | Deep Female Psychology",
    author: "Benny Rose",
    url: "https://medium.com/@bennyrose_83213/99-of-women-love-this-but-theyll-never-ask-you-deep-female-psychology-de5a0a2048e7",
    refs: [
      { kind: "person", ru: "Эпиктет", en: "Epictetus" },
      { kind: "person", ru: "Марк Аврелий", en: "Marcus Aurelius" },
      { kind: "person", ru: "Сенека", en: "Seneca the Younger" },
      { kind: "idea", ru: "Усталость от решений", en: "Decision fatigue" },
      { kind: "idea", ru: "Иллюзия прозрачности", en: "Illusion of transparency" },
      { kind: "idea", ru: "Эмоциональное заражение", en: "Emotional contagion" },
      { kind: "idea", ru: "Теория самодетерминации", en: "Self-determination theory" },
      { kind: "idea", ru: "Теория привязанности", en: "Attachment theory" }
    ],
    added: "2026-12-04"
  },
  quiet: {
    title: "The Quiet Life Is the Most Underrated Path to Success",
    author: "Darius Foroux",
    url: "https://dariusforoux.medium.com/the-quiet-life-is-the-most-underrated-path-to-success-6ca119163c6b",
    refs: [
      { kind: "person", ru: "Сенека", en: "Seneca the Younger" },
      { kind: "idea", ru: "Гедонистическая адаптация", en: "Hedonic treadmill" },
      { kind: "person", ru: "Энтони де Мелло", en: "Anthony de Mello" },
      { kind: "person", ru: "Марк Аврелий", en: "Marcus Aurelius" }
    ],
    added: "2026-12-04"
  },
  abundance: {
    title: "When you settle into the frequency of abundance, you stop rushing to meet life",
    author: "Sadhvi Pharasi",
    url: "https://medium.com/readers-club/when-you-settle-into-the-frequency-of-abundance-you-stop-rushing-to-meet-life-a601c446778b",
    refs: [
      { kind: "book", ru: "«Дефицит» (Муллайнатан, Шафир)", en: "Scarcity (Mullainathan, Shafir)", book: "scarcity" },
      { kind: "idea", ru: "У-вэй", en: "Wu wei" },
      { kind: "person", ru: "Уоррен Баффет", en: "Warren Buffett" }
    ],
    added: "2026-12-05"
  },
  kabatzinn: {
    kind: "book", book: "wherever-you-go",
    title: "Wherever You Go, There You Are", titleRu: "Куда бы ты ни шёл — ты уже там",
    author: "Jon Kabat-Zinn", authorRu: "Джон Кабат-Зинн",
    refs: [
      { kind: "book", ru: "«Куда бы ты ни шёл — ты уже там»", en: "Wherever You Go, There You Are", book: "wherever-you-go" },
      { kind: "person", ru: "Джон Кабат-Зинн", en: "Jon Kabat-Zinn" },
      { kind: "idea", ru: "Осознанность", en: "Mindfulness" },
      { kind: "person", ru: "Генри Дэвид Торо", en: "Henry David Thoreau" }
    ],
    added: "2026-12-06"
  },
  undergoing: {
    title: "This is True Happiness",
    author: "Thomas Oppong",
    url: "https://thomas-oppong.medium.com/this-is-true-happiness-8e906677c352",
    refs: [
      { kind: "person", ru: "Дэвид Герберт Лоуренс", en: "D. H. Lawrence" },
      { kind: "person", ru: "Анаис Нин", en: "Anaïs Nin" },
      { kind: "person", ru: "Эрнест Хемингуэй", en: "Ernest Hemingway" },
      { kind: "person", ru: "Виктор Франкл", en: "Viktor Frankl" }
    ],
    added: "2026-12-10"
  },
  sixmonths: {
    title: "This Can Change Your Life in 6 Months",
    author: "Thomas Oppong",
    url: "https://thomas-oppong.medium.com/this-can-change-your-life-in-6-months-832e1a661d57",
    refs: [
      { kind: "person", ru: "Уильям Джеймс", en: "William James" },
      { kind: "person", ru: "Шарль Ренувье", en: "Charles Renouvier" },
      { kind: "idea", ru: "Когнитивный диссонанс", en: "Cognitive dissonance" }
    ],
    added: "2026-12-09"
  },
  lastman: {
    title: "Nietzsche Warned Us. This Way of Life is Making People Miserable",
    author: "Thomas Oppong",
    url: "https://thomas-oppong.medium.com/nietzsche-warned-us-this-way-of-life-is-making-people-miserable-e961876eac92",
    refs: [
      { kind: "person", ru: "Фридрих Ницше", en: "Friedrich Nietzsche" },
      { kind: "idea", ru: "Последний человек", en: "Last man" },
      { kind: "idea", ru: "Сверхчеловек", en: "Übermensch" },
      { kind: "person", ru: "Виктор Франкл", en: "Viktor Frankl" }
    ],
    added: "2026-12-07"
  },
  ownership: {
    kind: "book", book: "extreme-ownership",
    title: "Extreme Ownership", titleRu: "Экстремальная воля",
    author: "Jocko Willink, Leif Babin", authorRu: "Джоко Виллинк, Лейф Бабин",
    refs: [
      { kind: "book", ru: "«Экстремальная воля»", en: "Extreme Ownership", book: "extreme-ownership" },
      { kind: "person", ru: "Джоко Виллинк", en: "Jocko Willink" },
      { kind: "idea", ru: "Лидерство", en: "Leadership" }
    ],
    added: "2026-12-06"
  },
  aurelius: {
    kind: "book", book: "meditations",
    title: "Meditations", titleRu: "Размышления",
    author: "Marcus Aurelius", authorRu: "Марк Аврелий",
    refs: [
      { kind: "book", ru: "«Размышления»", en: "Meditations", book: "meditations" },
      { kind: "person", ru: "Марк Аврелий", en: "Marcus Aurelius" },
      { kind: "idea", ru: "Стоицизм", en: "Stoicism" },
      { kind: "idea", ru: "Memento mori", en: "Memento mori" }
    ],
    added: "2026-12-13"
  },
  housel: {
    kind: "book", book: "psychology-of-money",
    title: "The Psychology of Money", titleRu: "Психология денег",
    author: "Morgan Housel", authorRu: "Морган Хаусел",
    refs: [
      { kind: "book", ru: "«Психология денег»", en: "The Psychology of Money", book: "psychology-of-money" },
      { kind: "person", ru: "Морган Хаусел", en: "Morgan Housel" },
      { kind: "idea", ru: "Сложный процент", en: "Compound interest" }
    ],
    added: "2026-12-13"
  },
  nvc: {
    kind: "book", book: "nonviolent-communication",
    title: "Nonviolent Communication", titleRu: "Ненасильственное общение",
    author: "Marshall B. Rosenberg", authorRu: "Маршалл Розенберг",
    refs: [
      { kind: "book", ru: "«Ненасильственное общение»", en: "Nonviolent Communication", book: "nonviolent-communication" },
      { kind: "person", ru: "Маршалл Розенберг", en: "Marshall Rosenberg" },
      { kind: "idea", ru: "Ненасильственное общение", en: "Nonviolent communication" }
    ],
    added: "2026-12-13"
  },
  weeks: {
    kind: "book", book: "four-thousand-weeks",
    title: "Four Thousand Weeks", titleRu: "Четыре тысячи недель",
    author: "Oliver Burkeman", authorRu: "Оливер Буркеман",
    refs: [
      { kind: "book", ru: "«Четыре тысячи недель»", en: "Four Thousand Weeks", book: "four-thousand-weeks" },
      { kind: "person", ru: "Оливер Буркеман", en: "Oliver Burkeman" },
      { kind: "person", ru: "Сенека", en: "Seneca" }
    ],
    added: "2026-12-13"
  },
  faber: {
    kind: "book", book: "how-to-talk-kids",
    title: "How to Talk So Kids Will Listen & Listen So Kids Will Talk", titleRu: "Как говорить, чтобы дети слушали, и как слушать, чтобы дети говорили",
    author: "Adele Faber, Elaine Mazlish", authorRu: "Адель Фабер, Элейн Мазлиш",
    refs: [
      { kind: "book", ru: "«Как говорить, чтобы дети слушали, и как слушать, чтобы дети говорили»", en: "How to Talk So Kids Will Listen & Listen So Kids Will Talk", book: "how-to-talk-kids" },
      { kind: "person", ru: "Адель Фабер", en: "Adele Faber" },
      { kind: "person", ru: "Хаим Джинотт", en: "Haim Ginott" }
    ],
    added: "2026-12-13"
  },
  franco: {
    kind: "book", book: "platonic",
    title: "Platonic", titleRu: "Platonic",
    author: "Marisa G. Franco", authorRu: "Мариса Франко",
    refs: [
      { kind: "book", ru: "«Platonic»", en: "Platonic", book: "platonic" },
      { kind: "person", ru: "Мариса Франко", en: "Marisa G. Franco" },
      { kind: "idea", ru: "Теория привязанности", en: "Attachment theory" }
    ],
    added: "2026-12-13"
  },
  gottman: {
    kind: "book", book: "seven-principles",
    title: "The Seven Principles for Making Marriage Work", titleRu: "Семь принципов счастливого брака",
    author: "John Gottman, Nan Silver", authorRu: "Джон Готтман, Нэн Сильвер",
    refs: [
      { kind: "book", ru: "«Семь принципов счастливого брака»", en: "The Seven Principles for Making Marriage Work", book: "seven-principles" },
      { kind: "person", ru: "Джон Готтман", en: "John Gottman" }
    ],
    added: "2026-12-13"
  },
  johnson: {
    kind: "book", book: "hold-me-tight",
    title: "Hold Me Tight", titleRu: "Обними меня крепче",
    author: "Sue Johnson", authorRu: "Сью Джонсон",
    refs: [
      { kind: "book", ru: "«Обними меня крепче»", en: "Hold Me Tight", book: "hold-me-tight" },
      { kind: "person", ru: "Сью Джонсон", en: "Sue Johnson" },
      { kind: "idea", ru: "Эмоционально-фокусированная терапия", en: "Emotionally focused therapy" },
      { kind: "idea", ru: "Теория привязанности", en: "Attachment theory" }
    ],
    added: "2026-12-13"
  },
  hooks: {
    kind: "book", book: "all-about-love",
    title: "All About Love", titleRu: "Всё о любви",
    author: "Bell Hooks", authorRu: "Белл Хукс",
    refs: [
      { kind: "book", ru: "«Всё о любви»", en: "All About Love", book: "all-about-love" },
      { kind: "person", ru: "Белл Хукс", en: "bell hooks" },
      { kind: "person", ru: "Скотт Пек", en: "M. Scott Peck" },
      { kind: "person", ru: "Эрих Фромм", en: "Erich Fromm" }
    ],
    added: "2026-12-13"
  },
  dunbar: {
    kind: "book", book: "friends-dunbar",
    title: "Friends", titleRu: "Друзья",
    author: "Robin Dunbar", authorRu: "Робин Данбар",
    refs: [
      { kind: "book", ru: "«Друзья»", en: "Friends", book: "friends-dunbar" },
      { kind: "person", ru: "Робин Данбар", en: "Robin Dunbar" },
      { kind: "idea", ru: "Число Данбара", en: "Dunbar's number" }
    ],
    added: "2026-12-13"
  },
  barker: {
    kind: "book", book: "plays-well",
    title: "Plays Well with Others", titleRu: "Ладить с людьми",
    author: "Eric Barker", authorRu: "Эрик Баркер",
    refs: [
      { kind: "book", ru: "«Ладить с людьми»", en: "Plays Well with Others", book: "plays-well" },
      { kind: "person", ru: "Джон Качиоппо", en: "John Cacioppo" },
      { kind: "person", ru: "Артур Арон", en: "Arthur Aron" }
    ],
    added: "2026-12-13"
  },
  evenings: {
    title: "The Most Profitable Things You Can Do After 6 PM",
    author: "Thomas Oppong",
    url: "https://medium.com/personal-growth/the-most-profitable-things-you-can-do-after-6-pm-e6c568f07393",
    refs: [
      { kind: "person", ru: "Бенджамин Франклин", en: "Benjamin Franklin" },
      { kind: "person", ru: "Сенека", en: "Seneca the Younger" },
      { kind: "person", ru: "Марк Аврелий", en: "Marcus Aurelius" },
      { kind: "book", ru: "«Нравственные письма к Луцилию»", en: "Letters from a Stoic", book: "letters-stoic" },
      { kind: "book", ru: "«Автобиография» Франклина", en: "The Autobiography of Benjamin Franklin", book: "franklin-autobiography" },
      { kind: "idea", ru: "Хунто", en: "Junto (club)" }
    ],
    added: "2026-12-18"
  },
  regret: {
    title: "A Paragraph That Rivals Any Self-Help Book On the Market",
    author: "Andy Murphy",
    url: "https://medium.com/zenite/a-paragraph-that-rivals-any-self-help-book-on-the-market-18822ef67962",
    refs: [
      { kind: "person", ru: "Сёрен Кьеркегор", en: "Søren Kierkegaard" },
      { kind: "person", ru: "Марк Твен", en: "Mark Twain" }
    ],
    added: "2026-12-20"
  },
  jung: {
    title: "There Are Only Five Rules In Life (According to Carl Jung)",
    author: "Andy Murphy",
    url: "https://andycmurphy1.medium.com/there-are-only-five-rules-in-life-according-to-carl-jung-e9c740d8ee1a",
    refs: [
      { kind: "person", ru: "Карл Юнг", en: "Carl Jung" },
      { kind: "idea", ru: "Тень (психология)", en: "Shadow (psychology)" },
      { kind: "idea", ru: "Персона (психология)", en: "Persona (psychology)" },
      { kind: "idea", ru: "Индивидуация", en: "Individuation" }
    ],
    added: "2026-12-22"
  },
  dispenza: {
    title: "8 Dr. Joe Dispenza Quotes That Get Harder and Harder to Believe",
    author: "Andy Murphy",
    url: "https://medium.com/zenite/8-dr-joe-dispenza-quotes-that-get-harder-and-harder-to-believe-0ad56839c833",
    refs: [
      { kind: "person", ru: "Джо Диспенза", en: "Joe Dispenza" },
      { kind: "person", ru: "Карл Юнг", en: "Carl Jung" }
    ],
    added: "2026-12-23"
  },
  wiselife: {
    title: "What Should I Do With My Life? The Wisest Humans In History Had Surprising Answers",
    author: "Thomas Oppong",
    url: "https://thomas-oppong.medium.com/what-should-i-do-with-my-life-the-wisest-humans-in-history-had-surprising-answers-92204589d25f",
    refs: [
      { kind: "person", ru: "Сократ", en: "Socrates" },
      { kind: "book", ru: "«Апология Сократа»", en: "Apology (Plato)", book: "apology-plato" },
      { kind: "person", ru: "Аристотель", en: "Aristotle" },
      { kind: "book", ru: "«Никомахова этика»", en: "Nicomachean Ethics", book: "nicomachean-ethics" },
      { kind: "idea", ru: "Эвдемония", en: "Eudaimonia" },
      { kind: "person", ru: "Сёрен Кьеркегор", en: "Søren Kierkegaard" },
      { kind: "person", ru: "Виктор Франкл", en: "Viktor Frankl" },
      { kind: "book", ru: "«Человек в поисках смысла»", en: "Man's Search for Meaning", book: "mans-search-for-meaning" },
      { kind: "person", ru: "Альбер Камю", en: "Albert Camus" },
      { kind: "book", ru: "«Миф о Сизифе»", en: "The Myth of Sisyphus", book: "myth-of-sisyphus" }
    ],
    added: "2026-12-26"
  }
};

const WISDOMS = [
  {
    id: "cheatcodes-1", source: "cheatcodes", tags: ["health","energy","productivity"],
    ru: {
      title: "Спи как лев",
      essence: "Сон не лень, а топливо для больших усилий.",
      why: "Лев спит до двадцати часов в сутки — и это не лень: охота отнимает так много сил, что без такого отдыха он бы её не выдержал. Люди часто гордятся, что обходятся шестью часами, и не связывают это с туманом в голове, срывами и простудами. Во сне мозг закрепляет выученное и разбирает пережитое, а тело восстанавливается; недосып незаметно отнимает внимание, терпение и способность решать. Ловушка в том, что уставший человек хуже всего замечает собственную усталость и уверен, что «нормально справляется». Чем серьёзнее твоя «охота», тем важнее сон — это не награда за сделанное, а условие, чтобы сделать.",
      example: "Перед важной встречей или запуском лучше лечь вовремя, чем доделывать слайды до 2 ночи. Свежая голова за час сделает больше, чем уставшая за вечер.",
      exampleTeen: "Перед контрольной лучше выспаться, чем зубрить до двух ночи. Свежая голова вспомнит больше, чем уставшая."
    },
    en: {
      title: "Sleep like a lion",
      essence: "Sleep isn't laziness. It's fuel for big efforts.",
      why: "A lion sleeps up to twenty hours a day — and it isn't laziness: the hunt takes so much energy that it couldn't manage without that rest. People are often proud of getting by on six hours and don't connect it with brain fog, outbursts and colds. In sleep the brain consolidates what you learned and sorts through what happened, and the body recovers; too little sleep quietly takes away attention, patience and the ability to decide. The trap is that a tired person is the worst judge of their own tiredness and is sure they're 'coping fine'. The bigger your 'hunt', the more sleep matters — it isn't a reward for the work, it's what makes the work possible.",
      example: "Before an important meeting or a launch, go to bed on time instead of polishing slides until 2 a.m. A fresh mind gets more done in an hour than a tired one does in an evening.",
      exampleTeen: "Before a test, sleep instead of cramming until 2 a.m. A rested head remembers more than a tired one."
    }
  },
  {
    id: "placethem-1", source: "placethem", tags: ["relationships","love","boundaries"],
    ru: {
      title: "Пусть показывают, кто они",
      essence: "Верь поступкам людей, а не своему представлению о них.",
      why: "Мы часто спорим с реальностью: человек раз за разом показывает, что ему всё равно, а мы придумываем ему оправдания. Принцип «пусть» (Let Them) предлагает перестать бороться: если тебя неправильно поняли, принимают как должное или возвращаются с извинениями после того, как бросили, просто дай этому случиться и прими поведение за чистую монету.",
      example: "Знакомый в третий раз отменяет встречу в последний момент. Не нужно гадать, что у него «тяжёлый период». Он уже показал, сколько для него значат ваши планы.",
      exampleTeen: "Друг в третий раз не приходит на договорённую встречу и не предупреждает. Не придумывай ему оправданий: он уже показал, сколько для него значат ваши планы."
    },
    en: {
      title: "Let them show you who they are",
      essence: "Trust what people do, not your picture of them.",
      why: "We often argue with reality: someone shows again and again that they don't care, and we invent excuses for them. The 'Let Them' idea says stop fighting it. If people misread you, take you for granted, or come back begging after leaving, let them, and take their behavior at face value.",
      example: "A friend cancels at the last minute for the third time. No need to guess they're 'going through a lot'. They've already shown how much your plans matter to them.",
      exampleTeen: "A friend skips your plans for the third time without a word. Don't invent excuses for him: he's already shown how much your plans matter."
    }
  },
  {
    id: "placethem-2", source: "placethem", tags: ["relationships","boundaries","work"],
    ru: {
      title: "Прими, но размести по местам",
      essence: "Принять человека не значит пустить его близко.",
      why: "Одного «пусть» мало. Когда человек показал себя, следующий шаг — решить, где ему место в твоей жизни. Принимать можно всех, но близкий круг не обязан быть открыт каждому. Если с тобой обращаются плохо, понизь приоритет этого человека, а иногда и вовсе убери его из жизни.",
      example: "Коллега, который присваивает твои идеи, может оставаться приятным собеседником на кухне. Но черновики и планы ты ему больше не показываешь.",
      exampleTeen: "Одноклассник, который пересказывает твои секреты, может оставаться нормальным соседом по парте. Но личное ты ему больше не рассказываешь."
    },
    en: {
      title: "Accept them, then place them",
      essence: "Accepting someone doesn't mean letting them close.",
      why: "'Let them' isn't enough on its own. Once someone has shown who they are, the next step is deciding where they belong in your life. You can accept everyone, but your inner circle doesn't have to be open to all. If someone treats you badly, lower their priority, and sometimes remove them altogether.",
      example: "A coworker who takes credit for your ideas can still be pleasant company in the kitchen. You just stop showing them your drafts and plans.",
      exampleTeen: "A classmate who spreads your secrets can still be a fine desk neighbor. You just stop telling them personal things."
    }
  },
  {
    id: "placethem-3", source: "placethem", tags: ["love","self-worth","energy"],
    ru: {
      title: "Перестань оправдываться",
      essence: "Силы на защиту себя лучше вложить в свою жизнь.",
      why: "Доказывать человеку, который тебя ранил, что ты не такой, почти всегда бесполезно: он уже сделал выводы. Автор однажды написала длинное письмо-оправдание мужчине, который её обидел. Она его так и не отправила и теперь вспоминает о нём со стыдом. Время, которое уходило на объяснения, теперь уходит на важные для неё дела.",
      example: "Вместо длинного сообщения бывшему партнёру с разбором «кто был прав» потрать этот вечер на свой проект или встречу с друзьями.",
      exampleTeen: "Поругался с другом в чате. Вместо пятого длинного сообщения «кто был прав» закрой переписку и займись своими делами."
    },
    en: {
      title: "Stop explaining yourself",
      essence: "Put the energy you spend defending yourself into your own life.",
      why: "Proving to someone who hurt you that you're not who they think is almost always pointless: they've already decided. The author once wrote a long essay defending herself to a man who hurt her. She never sent it and now looks back on it with embarrassment. The time she used to spend explaining herself now goes to things that matter to her.",
      example: "Instead of a long message to an ex about who was right, spend that evening on your own project or with friends.",
      exampleTeen: "You fell out with a friend in a chat. Instead of a fifth long message about who was right, close the chat and get on with your day."
    }
  },
  {
    id: "placethem-4", source: "placethem", tags: ["relationships","boundaries","work"],
    ru: {
      title: "Управляй реакцией, а не людьми",
      essence: "Других не изменить. В твоей власти только твой ответ.",
      why: "Люди не любят, когда их контролируют, а попытки «починить» кого-то только портят отношения. Полезный вопрос к себе: хочу ли я рядом человека, которого нужно специально учить, как со мной обращаться? Если ответ «нет», дело не в том, чтобы переделать его, а в том, чтобы выбрать свою дистанцию.",
      example: "Партнёр по проекту постоянно срывает сроки. Вместо пятого разговора «ну ты же обещал» поменяй процесс: дай ему задачи без жёстких дедлайнов или найди другого исполнителя.",
      exampleTeen: "В групповом проекте один всё время ничего не делает. Вместо очередного «ну ты же обещал» договоритесь, кто за что отвечает, и скажите учителю, если не сработает."
    },
    en: {
      title: "Manage your response, not people",
      essence: "You can't change others. Your response is the only thing you control.",
      why: "People resent being controlled, and trying to 'fix' someone only damages the relationship. A useful question: do I want someone around whom I have to explicitly teach how to treat me? If the answer is no, the job isn't to remake them but to choose your distance.",
      example: "A project partner keeps missing deadlines. Instead of a fifth 'but you promised' talk, change the setup: give them tasks without hard deadlines, or find someone else.",
      exampleTeen: "In a group project, one person never does their part. Instead of another 'but you promised', split tasks clearly and tell the teacher if it still fails."
    }
  },
  {
    id: "placethem-5", source: "placethem", tags: ["self-worth","relationships","communication","friendship"],
    ru: {
      title: "Тишина не значит ненависть",
      essence: "Долгий ответ — это чаще занятость, чем отношение к тебе.",
      why: "Автор признаётся: когда ей несколько дней не отвечали, она накручивала себя, что её ненавидят, хотя сама иногда поступала так же. Желание, чтобы все тебя любили и оставались рядом, превращает любую паузу в катастрофу. Чужое молчание — не приговор твоей ценности.",
      example: "Отправил предложение партнёру, а он молчит три дня. Вспомни, сколько непрочитанных сообщений висит у тебя самого, и займись следующим делом.",
      exampleTeen: "Написал другу, а он не отвечает полдня. Скорее всего, у него тренировка или садится телефон, а не обида на тебя."
    },
    en: {
      title: "Silence isn't hatred",
      essence: "A slow reply is usually about their busyness, not about you.",
      why: "The author admits that when people took days to reply, she spiraled into thinking they hated her, even though she has done the same to others. Needing everyone to like you and stay turns every pause into a disaster. Someone else's silence is no verdict on your worth.",
      example: "You sent a proposal to a partner and three days later there's no reply. Remember how many unread messages you have yourself, and move on to the next task.",
      exampleTeen: "You texted a friend and got no reply for half a day. Most likely they're at practice or their phone died, not mad at you."
    }
  },
  {
    id: "cheatcodes-2", source: "cheatcodes", tags: ["productivity","habits"],
    ru: {
      title: "Минимальный зачётный день",
      essence: "Поставь планку победы так низко, чтобы взять её даже в плохой день.",
      why: "Большие планы ломаются в плохие дни: не выспался, заболел, всё пошло не так — и день списан, а за ним часто и неделя. Минимальный день устроен иначе: ты заранее решаешь, какой крошечный шаг считается победой, такой, что его можно сделать даже в худшем состоянии. Смысл не в том, чтобы делать мало, а в том, чтобы не рвать цепочку: регулярность в долгую побеждает рывки. Часто, сделав минимум, ты продолжаешь — начать было самым трудным. Ловушка — сделать минимум планкой на каждый день: он страховка для плохих дней, а не потолок для хороших.",
      example: "Для автора: «Написал хоть строчку — победил». Для проекта: «Сделал одно действие по продукту — день засчитан», даже если это одно письмо.",
      exampleTeen: "Плохой день, ничего не хочется? Реши хоть одну задачу по математике или выучи пять слов. День засчитан."
    },
    en: {
      title: "Minimum viable day",
      essence: "Set the bar for a win so low you can clear it even on a bad day.",
      why: "Big plans break on bad days: no sleep, feeling ill, everything going wrong — and the day is written off, often the week with it. A minimum viable day works differently: you decide in advance which tiny step counts as a win, small enough to do even in your worst state. The point isn't doing little; it's not breaking the chain: consistency beats bursts in the long run. Often, once you've done the minimum, you keep going — starting was the hardest part. The trap is making the minimum the bar for every day: it's insurance for bad days, not a ceiling for good ones.",
      example: "For a writer: 'If I wrote a line, I won.' For a project: 'One action on the product and the day counts', even if it's a single email.",
      exampleTeen: "Bad day, no energy? Solve one math problem or learn five words. The day counts."
    }
  },
  {
    id: "cheatcodes-3", source: "cheatcodes", tags: ["focus","habits"],
    ru: {
      title: "Убери дешёвый дофамин",
      essence: "Получай удовольствие от того, что приближает к целям, а не от ленты.",
      why: "Дофамин — не «гормон удовольствия», а сигнал «это стоит повторить». Мозг тянется туда, где награда быстрая и лёгкая: лента, сладкое, сплетни, уведомления. Если с утра получить много таких наград, обычные дела — работа, учёба, тренировка — кажутся пресными, и браться за них нет сил. Это не слабость характера, а настройка, которую можно изменить. Убери самые дешёвые источники хотя бы на время, и через пару недель удовольствие снова начнёт приносить то, что требует усилий. Цель не жить без удовольствий, а получать их от того, что двигает тебя вперёд.",
      example: "Удали TikTok с телефона на месяц, а освободившиеся вечерние полчаса отдай прототипу или спорту. Награда «сделал» постепенно станет приятнее, чем «досмотрел».",
      exampleTeen: "Поставь лимит в 30 минут в день на короткие видео, а освободившееся время отдай тренировке или своему проекту."
    },
    en: {
      title: "Cut cheap dopamine",
      essence: "Get your rewards from what moves you toward your goals, not from the feed.",
      why: "Dopamine isn't the 'pleasure hormone' — it's the signal 'this is worth repeating'. The brain is drawn to quick, easy rewards: the feed, sweets, gossip, notifications. Load up on those in the morning, and ordinary things — work, study, training — feel flat, and you can't make yourself start. That isn't weak character; it's a setting you can change. Remove the cheapest sources, even temporarily, and within a couple of weeks things that take effort start feeling rewarding again. The aim isn't a life without pleasure but getting it from what moves you forward.",
      example: "Delete TikTok for a month and give the freed-up half hour each evening to your prototype or a workout. Over time, 'I made it' starts to feel better than 'I finished watching'.",
      exampleTeen: "Set a 30-minute daily limit on short videos and give the freed-up time to practice or your own project."
    }
  },
  {
    id: "cheatcodes-4", source: "cheatcodes", tags: ["growth","focus","habits"],
    ru: {
      title: "Создавай больше, чем потребляешь",
      essence: "Потребляй с целью, а не чтобы убить скуку.",
      why: "Потреблять приятно и легко: сериалы, ролики, ленты не требуют усилий и дают ощущение, что время прошло не зря. Но через год от них почти ничего не остаётся — ни навыка, ни результата, ни истории. Создание труднее: текст, проект, поделка, песня сначала получаются плохо, и это неприятно. Зато именно они копятся и меняют жизнь: каждая сделанная вещь учит и открывает новые возможности. Это не призыв отказаться от фильмов и книг — хорошее потребление питает творчество. Вопрос в балансе и в намерении: смотришь, чтобы что-то взять, или чтобы не встречаться со скукой?",
      example: "Вместо вечера на YouTube напиши пост о том, чему научился за неделю. Смотришь видео — потому что ищешь решение конкретной задачи, а не «просто так».",
      exampleTeen: "Вместо ещё одного стрима сними своё короткое видео, нарисуй комикс или собери что-то своё."
    },
    en: {
      title: "Create more than you consume",
      essence: "Consume with a purpose, not to kill boredom.",
      why: "Consuming is pleasant and easy: shows, clips and feeds take no effort and feel like time well spent. But a year later almost nothing is left of them — no skill, no result, no story. Creating is harder: a piece of writing, a project, a craft, a song comes out badly at first, and that's uncomfortable. Yet these are what add up and change your life: each thing you make teaches you something and opens doors. It isn't a call to give up films and books — good consumption feeds creation. It's about balance and intent: are you watching to take something away, or to avoid facing boredom?",
      example: "Instead of an evening on YouTube, write a post about what you learned this week. You watch a video because you need it to solve a specific problem, not 'just because'.",
      exampleTeen: "Instead of one more stream, film your own short video, draw a comic or build something of your own."
    }
  },
  {
    id: "cheatcodes-5", source: "cheatcodes", tags: ["work","money"],
    ru: {
      title: "Следуй любопытству, а не моде на деньги",
      essence: "Искренний интерес — лучший фундамент для карьеры, чем то, что сейчас приносит деньги.",
      why: "Денежные тренды меняются быстро: то, что выгодно сейчас, через пару лет делают все, и преимущество исчезает. Любопытство работает дольше: когда тебе правда интересно, ты копаешь глубже, не замечая усилий, и годами накапливаешь знания, которые трудно скопировать. Наваль Равикант говорит, что лучшая работа — та, которая для тебя похожа на игру, а для других на труд. Ловушка — считать, что интерес должен сразу приносить деньги: часто глубина появляется раньше, а доход позже. Это не значит игнорировать деньги, а значит не выбирать дорогу только по ним.",
      example: "Выбирая следующий проект из нескольких идей, спроси себя: о какой из них мне интересно думать даже без гарантии дохода? С неё и начни.",
      exampleTeen: "Выбирая кружок или профиль в школе, спроси себя не «что престижнее», а «о чём мне интересно думать даже без оценок»."
    },
    en: {
      title: "Follow curiosity, not the money trend",
      essence: "Genuine interest is a better career foundation than whatever pays right now.",
      why: "Money trends change fast: what pays now, everyone does in a couple of years, and the advantage disappears. Curiosity lasts longer: when you're genuinely interested, you dig deeper without noticing the effort and build up, over years, knowledge that's hard to copy. Naval Ravikant says the best work feels like play to you and like work to others. The trap is expecting interest to pay off immediately: often depth comes first and income later. It doesn't mean ignoring money — it means not choosing your path by money alone.",
      example: "When choosing your next project from several ideas, ask: which one would I enjoy thinking about even with no guaranteed income? Start there.",
      exampleTeen: "When picking a club or school track, ask not 'what's more prestigious' but 'what would I enjoy thinking about even without grades'."
    }
  },
  {
    id: "cheatcodes-6", source: "cheatcodes", tags: ["health","relationships"],
    ru: {
      title: "Фильтруй то, что впускаешь",
      essence: "Ты то, что потребляешь: еда, контент и люди.",
      why: "Мы привыкли думать, что сами формируем свои мысли и настроение. Но многое приходит снаружи: что ешь, что смотришь, кого слушаешь, с кем обедаешь. Злые комментарии делают тебя раздражённее, бесконечные жалобы коллеги — мрачнее, хорошие книги и вдохновлённые люди — смелее. Это происходит незаметно, поэтому и кажется, что «это просто мой характер». Отбор не значит закрыться от всего неприятного или жить в пузыре: трудные разговоры и разные мнения тоже нужны. Но то, что регулярно делает тебе хуже и ничего не даёт взамен, можно и нужно убирать.",
      example: "Отпишись от пяти аккаунтов, после которых чувствуешь себя хуже, и реже ходи на обеды с коллегой, который только жалуется.",
      exampleTeen: "Отпишись от аккаунтов, после которых чувствуешь себя хуже, и меньше времени проводи с теми, кто всё время всех обсуждает."
    },
    en: {
      title: "Curate your inputs",
      essence: "You are what you consume: food, content and people.",
      why: "We like to think we shape our own thoughts and moods. But much of it comes from outside: what you eat, what you watch, who you listen to, who you have lunch with. Angry comments make you more irritable, a colleague's endless complaints make you gloomier, good books and inspired people make you braver. It happens quietly, which is why it feels like 'just my personality'. Curating doesn't mean shutting out everything unpleasant or living in a bubble: hard conversations and different views matter too. But whatever regularly makes you worse and gives nothing back can and should go.",
      example: "Unfollow five accounts that leave you feeling worse, and have fewer lunches with the coworker who only complains.",
      exampleTeen: "Unfollow accounts that leave you feeling worse, and spend less time with people who gossip about everyone."
    }
  },
  {
    id: "cheatcodes-7", source: "cheatcodes", tags: ["growth","work","habits"],
    ru: {
      title: "Правило ста",
      essence: "Сделай что-то 100 раз, прежде чем судить или бросать.",
      why: "Мы бросаем новое после нескольких попыток — ровно тогда, когда результата ещё и не могло быть. Первые десятки раз уходят на то, чтобы перестать путаться, бояться и делать грубые ошибки; настоящая обратная связь появляется позже. Правило ста повторений защищает от раннего приговора: ты заранее решаешь, что оценивать будешь только после сотни. К тому моменту ты либо видишь прогресс, либо честно знаешь, что это не твоё, — и это тоже ценный ответ. Ловушка — повторять сто раз одно и то же без изменений: каждое повторение должно чуть отличаться и чему-то учить.",
      example: "100 холодных писем потенциальным клиентам, 100 постов, 100 звонков. Только после этого делай выводы, работает ли канал.",
      exampleTeen: "100 бросков в кольцо, 100 рисунков, 100 попыток трюка на скейте. Только после этого решай, твоё это или нет."
    },
    en: {
      title: "The rule of 100",
      essence: "Do something 100 times before judging it or quitting.",
      why: "We drop new things after a few tries — exactly when no result could have shown up yet. The first few dozen attempts go into getting less confused, less scared and making fewer crude mistakes; real feedback comes later. The rule of 100 protects you from an early verdict: you decide in advance that you'll judge only after a hundred. By then you'll either see progress or honestly know it's not for you — and that's a valuable answer too. The trap is repeating the same thing a hundred times without change: each repetition should be a little different and teach you something.",
      example: "100 cold emails to prospects, 100 posts, 100 calls. Only then decide whether the channel works.",
      exampleTeen: "100 free throws, 100 drawings, 100 tries of a skateboard trick. Only then decide whether it's for you."
    }
  },
  {
    id: "cheatcodes-8", source: "cheatcodes", tags: ["productivity","energy"],
    ru: {
      title: "Закрывай открытые петли",
      essence: "Если дело занимает пару минут, сделай его сразу.",
      why: "Каждая отложенная мелочь — неотвеченное сообщение, незаписанный звонок, гора посуды — остаётся в голове фоном: ум периодически к ней возвращается, даже если ты этого не замечаешь. Десяток таких хвостов создаёт ощущение, что дел много и ты не успеваешь, хотя каждое заняло бы пару минут. Закрыть сразу — значит освободить внимание для главного. Это не значит бросаться на всё, что прилетает: правило работает для мелочей, а не для каждой задачи. Если дело большое — его не нужно делать немедленно, но стоит записать, чтобы голова перестала его держать.",
      example: "Пришло письмо, на которое можно ответить в две строки, — ответь сейчас, а не ставь звёздочку «на потом».",
      exampleTeen: "Учитель попросил сдать подписанный листок — отдай его сразу, а не таскай в рюкзаке неделю."
    },
    en: {
      title: "Close open loops",
      essence: "If something takes a couple of minutes, do it now.",
      why: "Every little thing you put off — an unanswered message, a call not made, a pile of dishes — stays in your head as background: the mind keeps returning to it even if you don't notice. A dozen such loose ends create the feeling that there's too much and you're falling behind, though each would take a couple of minutes. Closing them right away frees your attention for what matters. It doesn't mean jumping on everything that comes in: the rule is for small things, not every task. If something is big, it doesn't need doing now — but write it down so your head can stop holding it.",
      example: "An email you can answer in two lines arrives. Answer it now instead of starring it 'for later'.",
      exampleTeen: "The teacher asked for a signed form: hand it in right away instead of carrying it in your bag for a week."
    }
  },
  {
    id: "cheatcodes-9", source: "cheatcodes", tags: ["mindset"],
    ru: {
      title: "Задавай лучшие вопросы",
      essence: "Вместо «почему я?» спроси «чему это меня учит?».",
      why: "Вопрос, который ты себе задаёшь, решает, куда пойдёт мысль. «Почему со мной всегда так?» ищет доказательства, что ты жертва, и находит их. «Чему это меня учит?» или «что я могу сделать сейчас?» заставляет мозг искать выход — и он тоже находит. Это не самообман и не запрет расстраиваться: сначала можно честно огорчиться, а потом сменить вопрос. Хорошие вопросы конкретны и обращены к тому, что в твоих силах. Ловушка — задавать «правильный» вопрос для галочки, не собираясь отвечать: работает только тот, на который ты действительно ищешь ответ.",
      example: "Инвестор отказал. Вместо «почему мне не везёт» спроси: «Какой вопрос он задал, на который у меня не было сильного ответа?»",
      exampleTeen: "Не взяли в команду. Вместо «почему мне не везёт» спроси: «Что мне подтянуть к следующему отбору?»"
    },
    en: {
      title: "Ask better questions",
      essence: "Instead of 'why me?', ask 'what is this teaching me?'",
      why: "The question you ask yourself decides where your thinking goes. 'Why does this always happen to me?' looks for proof that you're a victim — and finds it. 'What is this teaching me?' or 'what can I do now?' makes the brain look for a way out — and it finds that too. It isn't self-deception or a ban on being upset: you can be honestly disappointed first and then change the question. Good questions are specific and aimed at what's in your control. The trap is asking the 'right' question for show without meaning to answer it: only a question you really try to answer works.",
      example: "An investor said no. Instead of 'why am I so unlucky', ask: 'Which of his questions didn't I have a strong answer to?'",
      exampleTeen: "You didn't make the team. Instead of 'why am I so unlucky', ask: 'What should I improve before the next tryout?'"
    }
  },
  {
    id: "cheatcodes-10", source: "cheatcodes", tags: ["health","energy"],
    ru: {
      title: "Ходи пешком",
      essence: "Тело — часть тебя, двигай его каждый день.",
      why: "Тело — не транспорт для головы: настроение, ясность мысли и сон во многом зависят от того, двигался ли ты сегодня. Ходьба — самый доступный способ: не нужен зал, форма и мотивация, и почти всегда после неё становится лучше. На ходу лучше думается: многие трудные решения приходят именно на прогулке, а не за столом. Ещё ходьба снимает напряжение после трудного дня — тело заканчивает реакцию на стресс. Не нужно гнаться за рекордами шагов: важнее ходить каждый день, а не много раз в неделю. Лучше всего — на улице, при дневном свете.",
      example: "Созвон, где не нужен экран, проведи на прогулке. Или выходи из дома на 20 минут раньше и иди часть пути пешком.",
      exampleTeen: "Выйди на одну остановку раньше и пройдись до школы пешком, а вечером погуляй с другом вместо игр в телефоне."
    },
    en: {
      title: "Walk",
      essence: "Your body is part of you. Move it every day.",
      why: "The body isn't just transport for the head: mood, clear thinking and sleep depend a lot on whether you moved today. Walking is the most accessible way: no gym, kit or motivation needed, and you almost always feel better afterwards. Thinking flows better on the move: many hard decisions come on a walk rather than at a desk. Walking also drains tension after a hard day — the body completes its stress response. No need to chase step records: walking every day matters more than walking a lot now and then. Best of all outdoors, in daylight.",
      example: "Take a call that doesn't need a screen as a walk. Or leave home 20 minutes earlier and walk part of the way.",
      exampleTeen: "Get off the bus one stop early and walk to school, and in the evening take a walk with a friend instead of phone games."
    }
  },
  {
    id: "cheatcodes-11", source: "cheatcodes", tags: ["growth"],
    ru: {
      title: "Будь человеком действия",
      essence: "Меньше сомнений, больше дела.",
      why: "Сомнения забирают больше сил, чем кажется: вопрос, который неделю крутится в голове, утомляет сильнее, чем час работы. Тот, кто делает — пусть неидеально, — получает обратную связь, исправляет и учится; тот, кто ждёт идеального момента, остаётся с той же неопределённостью. Большинство решений обратимы: сообщение можно уточнить, черновик переписать, план поменять. Быть деятелем не значит действовать бездумно: подумать стоит, но в какой-то момент обдумывание превращается в способ не начинать. Признак — когда новых мыслей уже нет, а ты всё ещё «думаешь».",
      example: "Неделю думаешь, писать ли человеку, с которым хочешь сотрудничать? Отправь сообщение сегодня до обеда. Худшее, что случится, — тебе не ответят.",
      exampleTeen: "Давно хочешь в секцию, но стесняешься? Сегодня же спроси тренера, когда можно прийти на пробное занятие."
    },
    en: {
      title: "Be a doer",
      essence: "Less hesitation, more action.",
      why: "Hesitation costs more energy than it seems: a question spinning in your head for a week is more draining than an hour of work. Someone who acts — even imperfectly — gets feedback, corrects and learns; someone waiting for the perfect moment stays stuck in the same uncertainty. Most decisions can be undone: a message can be clarified, a draft rewritten, a plan changed. Being a doer doesn't mean acting thoughtlessly: thinking matters, but at some point thinking becomes a way of not starting. The sign is when there are no new thoughts left and you're still 'thinking'.",
      example: "Been wondering for a week whether to message someone you'd like to work with? Send it before lunch today. The worst case is no reply.",
      exampleTeen: "Been wanting to join a team but feel shy? Ask the coach today when you can come to a trial practice."
    }
  },
  {
    id: "cheatcodes-12", source: "cheatcodes", tags: ["time"],
    ru: {
      title: "Живи уже сейчас так, как хочешь жить потом",
      essence: "Сегодняшние привычки и есть твоё будущее.",
      why: "Будущее не наступает однажды, а складывается из обычных дней: того, как ты проводишь вечера, с кем общаешься, что делаешь, когда никто не видит. Поэтому лучший прогноз твоей жизни через пять лет — посмотреть на свой сегодняшний вторник. Многие откладывают желаемую жизнь «на потом» — когда будет время, деньги, уверенность. Но привычки откладывания тоже укрепляются, и «потом» не приходит. Это не значит жить так, будто цель уже достигнута, а значит уже сейчас делать маленькую версию того, кем хочешь быть: здоровым, творческим, добрым — понемногу, но сегодня.",
      example: "Хочешь в будущем быть человеком, который запускает продукты? Запусти маленький уже в этом месяце, пусть даже для десяти пользователей.",
      exampleTeen: "Хочешь потом быть человеком, который делает игры? Сделай первую простую игру уже в этом месяце."
    },
    en: {
      title: "Live now the way you want to live later",
      essence: "Today's habits are your future.",
      why: "The future doesn't arrive one day — it's built from ordinary days: how you spend evenings, who you talk to, what you do when nobody's watching. So the best forecast of your life in five years is a look at today's Tuesday. Many people put off the life they want 'until later' — when there's time, money, confidence. But the habit of postponing strengthens too, and 'later' never comes. It doesn't mean living as if you'd already reached the goal; it means doing a small version now of who you want to be: healthy, creative, kind — a little, but today.",
      example: "Want to be someone who launches products? Launch a small one this month, even if it's for ten users.",
      exampleTeen: "Want to be someone who makes games one day? Make your first simple game this month."
    }
  },
  {
    id: "rules20-1", source: "rules20", tags: ["focus","energy","habits"],
    ru: {
      title: "Утро без чужих задач",
      essence: "Первые 30–60 минут дня — твои: без почты, сообщений и чужих решений.",
      why: "Тот, кто первым делом открывает почту или чаты, с первой минуты живёт по чужому списку: каждое сообщение — маленькая просьба, срочность или тревога, и весь день превращается в ответы на них. Утро — время, когда ты ещё не потратил внимание и силу воли, и именно его легче всего отдать впустую. Короткий отрезок только для себя — прогулка, тишина, записи, взгляд на главное за день — создаёт буфер: ты входишь в день со своим направлением, а не с чужими пожарами. Это не значит игнорировать срочное: если ждут важного, проверь именно это. Главное — чтобы первым решением дня было твоё, а не чужое.",
      example: "Автор раньше открывал почту и соцсети, едва проснувшись, и считал это проактивностью. Теперь он пьёт воду, сидит в тишине, пишет — и только потом открывает рабочий чат. Его календарь стал отражать его приоритеты, а не чужие пожары.",
      exampleTeen: "Не хватай телефон, как только прозвенел будильник: вода, душ, завтрак — чаты потом."
    },
    en: {
      title: "A morning free of other people's tasks",
      essence: "The first 30–60 minutes of the day are yours: no email, no messages, no other people's decisions.",
      why: "If you open email or chats first thing, you live by someone else's list from the first minute: every message is a small request, urgency or worry, and the whole day turns into replying to them. Morning is when your attention and willpower are still unspent, and it's the easiest time to give away for nothing. A short stretch just for yourself — a walk, silence, writing, a look at what matters today — creates a buffer: you enter the day with your own direction, not other people's fires. It doesn't mean ignoring the urgent: if you're waiting on something important, check exactly that. The point is that the day's first decision is yours, not someone else's.",
      example: "The author used to check email and social media as soon as he woke up, thinking it was proactive. Now he drinks water, sits in silence, writes, and only then opens the work chat. His calendar now reflects his priorities, not everyone else's fires.",
      exampleTeen: "Don't grab your phone the moment the alarm goes off: water, shower, breakfast first, chats after."
    }
  },
  {
    id: "rules20-3", source: "rules20", tags: ["productivity","work"],
    ru: {
      title: "Несколько главных целей на неделю",
      essence: "В начале недели выбери три цели для работы и три для жизни — и меряй неделю ими.",
      why: "Неделя без выбранных целей заполняется сама: чужими просьбами, срочными мелочами и тем, что громче. В пятницу кажется, что ты много работал, но непонятно, что сдвинулось. Когда целей немного и они названы заранее, у каждого «да» появляется цена: оно либо помогает им, либо отнимает время. Три — не магическое число, а честный предел того, что можно реально довести до конца за неделю наряду с обычной жизнью. Личные цели стоят в списке наравне с рабочими, иначе их всегда будет вытеснять работа. А в конце недели полезно оценить, что получилось, — без самобичевания, чтобы следующий план был точнее.",
      example: "Работа: запустить лендинг, провести 5 интервью с пользователями, отправить отчёт инвесторам. Жизнь: две пробежки, ужин с семьёй, один вечер без экранов.",
      exampleTeen: "Учёба: сдать доклад, подтянуть алгебру, дочитать книгу. Жизнь: две тренировки, время с друзьями, один вечер без экранов."
    },
    en: {
      title: "A few main goals for the week",
      essence: "At the start of the week, pick three goals for work and three for life — and measure the week by them.",
      why: "A week without chosen goals fills itself: with other people's requests, urgent trifles and whatever is loudest. By Friday you feel you worked a lot, but it's unclear what actually moved. When there are only a few goals and they're named in advance, every 'yes' gets a price: it either serves them or takes time from them. Three isn't a magic number; it's an honest limit of what you can really finish in a week alongside normal life. Personal goals sit on the list next to work ones, or work will always crowd them out. And at the end of the week it helps to score what got done — not to punish yourself, but to make the next plan more accurate.",
      example: "Work: ship the landing page, run 5 user interviews, send an investor update. Life: two runs, dinner with family, one screen-free evening.",
      exampleTeen: "School: hand in the report, catch up on algebra, finish the book. Life: two practices, time with friends, one screen-free evening."
    }
  },
  {
    id: "rules20-4", source: "rules20", tags: ["productivity","work","time"],
    ru: {
      title: "Распоряжайся временем как финдиректор",
      essence: "Время — бюджет. Каждый отрезок должен работать на дело, восстановление или отношения.",
      why: "Деньги мы считаем, а время раздаём почти бездумно: встреча «на полчасика», «быстрый вопрос», лишний час в ленте. Но времени, в отличие от денег, нельзя заработать больше. Финдиректор не одобряет расходы, которые не работают на компанию; так же полезно смотреть на свой календарь. Три корзины помогают: дело (то, ради чего ты работаешь), восстановление (сон, движение, отдых) и отношения (семья, друзья, команда). Ловушка — считать полезным только первое: без двух других дело быстро начинает буксовать. А то, что не попадает ни в одну корзину, — первый кандидат на отказ.",
      example: "Раскрась календарь: синий — дело, зелёный — восстановление, жёлтый — отношения. Перед каждой новой встречей спроси: это двигает результат или просто создаёт движение?",
      exampleTeen: "Посмотри на свою неделю: сколько времени уходит на учёбу, на отдых и на друзей и семью? Убери то, что не подходит ни подо что."
    },
    en: {
      title: "Budget your time like a CFO",
      essence: "Time is a budget. Every block should serve your work, your recovery or your relationships.",
      why: "We count money, but hand out time almost without thinking: a 'quick half-hour' meeting, a 'quick question', an extra hour in the feed. Yet unlike money, you can't earn more time. A CFO doesn't approve spending that doesn't serve the company; it helps to look at your calendar the same way. Three buckets help: the work (what you're actually there to do), recovery (sleep, movement, rest) and relationships (family, friends, team). The trap is counting only the first as useful: without the other two, the work soon stalls. And whatever fits no bucket is the first candidate to drop.",
      example: "Color-code your calendar: blue for the work, green for recovery, yellow for relationships. Before each new meeting, ask: does this drive results or just create motion?",
      exampleTeen: "Look at your week: how much time goes to school, to rest, and to friends and family? Cut what fits none of them."
    }
  },
  {
    id: "rules20-5", source: "rules20", tags: ["productivity","focus","self-worth"],
    ru: {
      title: "Три победы в день — и записывай их",
      essence: "Планируй день вокруг трёх результатов, а не пятнадцати задач. И записывай, что получилось.",
      why: "Длинный список дел создаёт ощущение продуктивности, но гарантирует вечное отставание: к вечеру половина не сделана, и день кажется проигранным, даже если главное ты успел. Три победы меняют вопрос с «что сделать?» на «что сделает этот день удачным?». Хорошая тройка: шаг к большой цели, одно дело, которое предотвратит пожар, и одно — для своих сил. Вторая половина привычки — записывать сделанное: мозг замечает недостающее и быстро забывает достижения, поэтому без записей кажется, что ты топчешься на месте. Список побед — не хвастовство, а доказательства, на которые можно опереться в день сомнений.",
      example: "Основатель, с которым работал автор, каждый день писал список из 15 пунктов и всегда чувствовал, что отстаёт. Он перешёл на три победы и стал в конце недели записывать 3–5 сделанных вещей. Через месяц команда сказала, что он кажется спокойнее и увереннее.",
      exampleTeen: "Утром реши, какие три вещи сделают день удачным: сдать проект, сходить на тренировку, позвонить другу. А в конце недели запиши 3–5 побед: хорошая оценка, помирился с другом, получился новый трюк."
    },
    en: {
      title: "Three wins a day — and write them down",
      essence: "Plan the day around three outcomes, not fifteen tasks. And write down what you got done.",
      why: "A long to-do list feels productive but guarantees you're always behind: by evening half of it is undone, and the day feels lost even if you did the important part. Three wins change the question from 'what do I need to do?' to 'what would make today a success?'. A good trio: a step toward a big goal, one thing that prevents a fire, and one that protects your energy. The other half of the habit is writing down what you did: the brain notices what's missing and quickly forgets achievements, so without a record it feels like you're standing still. A list of wins isn't bragging; it's evidence you can lean on on a day of doubt.",
      example: "A founder the author worked with wrote a 15-item list every day and always felt behind. He switched to three wins and started writing down 3–5 things he got done at the end of each week. A month later his team said he seemed calmer and more confident.",
      exampleTeen: "In the morning, decide which three things would make the day a win: hand in a project, go to practice, call a friend. At the end of the week, write down 3–5 wins: a good grade, making up with a friend, landing a new trick."
    }
  },
  {
    id: "rules20-6", source: "rules20", tags: ["productivity","habits"],
    ru: {
      title: "10 минут на сброс",
      essence: "Закончи рабочий день: убери стол и оставь записку себе на завтра.",
      why: "То, как заканчивается день, определяет, как начнётся следующий. Незакрытые вкладки, хаос на столе и мысли о недоделанном переносят вчерашнюю суету в завтрашнее утро — и в вечер, который должен был быть отдыхом. Короткий ритуал завершения делает две вещи: даёт голове сигнал «на сегодня всё» и оставляет чистую стартовую линию. Особенно помогает записать первый шаг на завтра: мозгу проще отпустить задачу, когда он знает, что она не потеряется. Ловушка — «ещё одно дело» вместо ритуала: граница работает, только если её соблюдать.",
      example: "Будильник за 10 минут до конца работы: закрой вкладки, разбери стол, запиши первую задачу на завтра на стикер. Никаких «ещё одно дело».",
      exampleTeen: "Перед сном собери рюкзак и приготовь одежду на завтра. Утро начнётся без спешки."
    },
    en: {
      title: "The 10-minute reset",
      essence: "End the workday by clearing your desk and leaving a note for tomorrow.",
      why: "How you end the day shapes how you start the next one. Open tabs, a cluttered desk and thoughts of unfinished work carry today's chaos into tomorrow morning — and into an evening that was meant for rest. A short closing ritual does two things: it signals to your head that you're done for today, and it leaves a clean starting line. Writing down tomorrow's first step helps most: the brain lets go of a task more easily when it knows it won't get lost. The trap is 'just one more thing' instead of the ritual: a boundary only works if you keep it.",
      example: "An alarm 10 minutes before you stop: close tabs, clear the desk, write tomorrow's first task on a sticky note. No 'just one more thing'.",
      exampleTeen: "Before bed, pack your bag and lay out tomorrow's clothes. The morning starts without a rush."
    }
  },
  {
    id: "rules20-7", source: "rules20", tags: ["health","energy","relationships"],
    ru: {
      title: "Вечер без телефона",
      essence: "Последний час перед сном — без ленты, а телефон ночует не в спальне.",
      why: "Экран перед сном мешает уснуть дважды: яркий свет сбивает внутренние часы, а лента и сообщения держат мозг в режиме «что там ещё?». Даже если засыпаешь, сон получается поверхностнее, и утром нет ощущения отдыха. Если телефон — последнее, что видишь вечером, и первое утром, нервная система почти не выходит из режима ожидания. Вечерний час без него освобождает место для того, что действительно восстанавливает: книги, разговора, музыки, записей. Важна и вторая часть — убрать телефон из спальни: пока он рядом, рука тянется сама, и никакая сила воли не помогает.",
      example: "Руководительница, с которой работал автор, просыпалась вымотанной из-за ночных рабочих чатов. Она стала оставлять телефон на кухне в 21:00 — и спала лучше, чем за многие годы. Отношения в семье тоже стали теплее: по вечерам она наконец была рядом по-настоящему.",
      exampleTeen: "Заряжай телефон на кухне, а не у кровати. Засыпать станет легче, и утро не начнётся с ленты."
    },
    en: {
      title: "A phone-free evening",
      essence: "No feed in the last hour before bed, and the phone sleeps outside the bedroom.",
      why: "A screen before bed gets in the way of sleep twice: bright light upsets your internal clock, and the feed and messages keep the brain in 'what else is there?' mode. Even if you fall asleep, sleep is shallower and you don't wake up rested. If your phone is the last thing you see at night and the first in the morning, your nervous system barely leaves waiting mode. An evening hour without it makes room for what really restores you: a book, a conversation, music, writing. The second part matters too — keep the phone out of the bedroom: while it's within reach, your hand goes to it by itself, and willpower doesn't help.",
      example: "A leader the author coached kept waking up exhausted because of late-night work chats. She started leaving her phone in the kitchen at 9 p.m. and slept better than she had in years. Things at home got warmer too: in the evenings she was finally really present.",
      exampleTeen: "Charge your phone in the kitchen, not by your bed. Falling asleep gets easier and the morning doesn't start with the feed."
    }
  },
  {
    id: "rules20-9", source: "rules20", tags: ["focus","productivity"],
    ru: {
      title: "Режим без уведомлений",
      essence: "Береги внимание, как самый ценный актив: пусть оно не прыгает за каждым сигналом.",
      why: "Каждый звук и красный кружок — маленькое прерывание, и цена его не в секунде на просмотр, а в возвращении: после переключения требуется заметное время, чтобы снова глубоко погрузиться в дело. Даже уведомление, которое ты не открыл, держит часть внимания в ожидании. В итоге день состоит из обрывков, и ни одно трудное дело не получает полной сосредоточенности. Режим без уведомлений не значит быть недоступным: ты сам решаешь, когда проверять сообщения, и предупреждаешь об этом людей. Срочное всё равно дозвонится, а остальное прекрасно подождёт час.",
      example: "Отключи все уведомления, кроме календаря и звонков от ключевых людей. Проверяй почту и чаты 2–3 раза в день в определённое время и предупреди об этом команду.",
      exampleTeen: "Пока делаешь уроки, включи режим «Не беспокоить», а чаты проверь потом."
    },
    en: {
      title: "Zero-notification mode",
      essence: "Guard your attention like your most valuable asset: don't let it jump at every ping.",
      why: "Every sound and red dot is a small interruption, and the cost isn't the second you spend looking but the way back: after a switch it takes real time to get deep into the work again. Even a notification you don't open keeps part of your attention waiting. The day ends up made of fragments, and no hard task gets your full focus. Zero-notification mode doesn't mean being unreachable: you decide when to check messages and tell people so. The urgent will still get through, and the rest can wait an hour just fine.",
      example: "Turn off every notification except calendar reminders and calls from key people. Check email and chat 2–3 times a day at set times, and tell your team.",
      exampleTeen: "While doing homework, turn on Do Not Disturb and check chats afterward."
    }
  },
  {
    id: "rules20-10", source: "rules20", tags: ["productivity","relationships"],
    ru: {
      title: "Еженедельный разбор с напарником",
      essence: "Полчаса в неделю с тем, кому доверяешь: что сработало, где застрял, что дальше.",
      why: "В одиночку мы плохие судьи себе: переоцениваем то, что получилось, не замечаем, где буксуем, и легко находим оправдания. Регулярный разговор с человеком, которому доверяешь, превращает смутное «вроде старался» в конкретные выводы. Второй человек видит то, что тебе не видно изнутри, и задаёт неудобные вопросы, которые сам себе не задашь. Важна регулярность: разовая беседа быстро забывается, а еженедельная создаёт ритм и мягкую ответственность — неловко прийти с пустыми руками. Это не экзамен и не давление, а возможность вовремя поправить курс.",
      example: "Каждое воскресенье — созвон с другом или партнёром по трём вопросам: «Что сработало?», «Где было трудно?», «Какие 3 рабочих и 3 личных приоритета на этой неделе?». Записывай ответы и оценивай неделю от 1 до 10.",
      exampleTeen: "Раз в неделю поговори с другом или с родителем: что получилось, где было трудно, что важно на следующей неделе."
    },
    en: {
      title: "A weekly review with a partner",
      essence: "Half an hour a week with someone you trust: what worked, where you got stuck, what's next.",
      why: "Alone, we're poor judges of ourselves: we overestimate what went well, miss where we're stuck and easily find excuses. A regular conversation with someone you trust turns a vague 'I think I tried' into concrete conclusions. The other person sees what you can't see from inside and asks the awkward questions you wouldn't ask yourself. Regularity matters: a one-off chat is quickly forgotten, while a weekly one creates rhythm and gentle accountability — it's awkward to turn up empty-handed. It isn't an exam or pressure; it's a chance to correct course in time.",
      example: "Every Sunday, a call with a friend or partner around three questions: 'What worked?', 'Where was it hard?', 'Which 3 work and 3 life priorities matter this week?' Write down the answers and rate the week from 1 to 10.",
      exampleTeen: "Once a week, talk with a friend or a parent: what went well, where it was hard, what matters next week."
    }
  },
  {
    id: "rules20-13", source: "rules20", tags: ["work","productivity","leadership","communication"],
    ru: {
      title: "Береги чужое время и внимание",
      essence: "У встречи должна быть цель, ты должен прийти собранным, а между встречами нужен воздух.",
      why: "Встречи съедают время сразу нескольких людей, поэтому их цена выше, чем кажется. Без ясной цели разговор расплывается, люди изображают участие, и через час никто не знает, что решили. Вторая беда — входить на встречу, ещё прокручивая предыдущую: ты приносишь её напряжение и слушаешь вполуха, а настроение одного быстро становится общим. Третья — календарь без зазоров: когда встречи идут вплотную, не остаётся времени подумать, записать решения и подготовиться к следующей. Уважение к чужому времени складывается из трёх простых вещей: понятная цель, пара минут, чтобы собраться, и небольшой запас между встречами.",
      example: "Пиши цель в каждом приглашении: «Нужно решение: выбираем CRM». Ставь встречи по 25 и 55 минут вместо 30 и 60. А перед звонком встань, сделай три медленных вдоха и проговори себе, ради чего он.",
      exampleTeen: "Перед созвоном по групповому проекту договоритесь, что нужно решить, — например, кто что делает. А перед выступлением в классе встань ровно, сделай три медленных вдоха и вспомни первую фразу."
    },
    en: {
      title: "Respect people's time and attention",
      essence: "A meeting needs a goal, you need to arrive focused, and there needs to be air between meetings.",
      why: "Meetings consume several people's time at once, so they cost more than they seem. Without a clear goal the conversation drifts, people perform participation, and an hour later nobody knows what was decided. The second problem is walking into a meeting still replaying the last one: you bring its tension and half-listen, and one person's mood quickly becomes everyone's. The third is a calendar with no gaps: when meetings run back to back, there's no time to think, write down decisions or prepare for the next. Respecting other people's time comes down to three simple things: a clear goal, a couple of minutes to collect yourself, and a small buffer between meetings.",
      example: "Put the goal in every invite: 'Decision needed: choose a CRM'. Make meetings 25 and 55 minutes instead of 30 and 60. And before a call, stand up, take three slow breaths and remind yourself what it's for.",
      exampleTeen: "Before a group project call, agree what you need to decide — like who does what. And before presenting in class, stand tall, take three slow breaths and remember your opening line."
    }
  },
  {
    id: "rules20-17", source: "rules20", tags: ["health","energy"],
    ru: {
      title: "Активное восстановление",
      essence: "Не просто отдыхай, а восстанавливайся.",
      why: "Обычно мы выбираем одну из двух крайностей: рухнуть перед сериалом или тренироваться так, будто готовимся к соревнованиям. Первое не восстанавливает — тело и голова остаются вялыми, — а второе в усталом состоянии добавляет нагрузки. Между ними есть третий путь: лёгкое движение, которое возвращает силы, не требуя результата, — прогулка, растяжка, плавание, спокойная езда на велосипеде, дыхательные упражнения. Оно разгоняет кровь, снимает напряжение и улучшает сон. Ловушка — считать такое восстановление необязательным: оно работает, только если стоит в расписании так же твёрдо, как важная встреча.",
      example: "Раз в неделю выдели 30 минут на прогулку, йогу, дыхание или растяжку под музыку и относись к этому как к важной встрече.",
      exampleTeen: "В выходной вместо целого дня за играми выдели час на велосипед или прогулку в парке. Вернёшься бодрее."
    },
    en: {
      title: "Active recovery",
      essence: "Don't just rest — recover.",
      why: "We usually pick one of two extremes: collapse in front of a show, or train as if preparing for a competition. The first doesn't restore — body and head stay sluggish — and the second adds strain when you're already tired. There's a third way in between: gentle movement that gives energy back without demanding results — a walk, stretching, a swim, an easy bike ride, breathing exercises. It gets the blood moving, releases tension and improves sleep. The trap is treating this kind of recovery as optional: it only works if it's in your schedule as firmly as an important meeting.",
      example: "Once a week, block 30 minutes for a walk, yoga, breathwork or stretching to music, and treat it like an important meeting.",
      exampleTeen: "On a day off, instead of gaming all day, take an hour on your bike or a walk in the park. You'll come back fresher."
    }
  },
  {
    id: "rules20-18", source: "rules20", tags: ["habits","productivity","focus"],
    ru: {
      title: "Решай заранее то, что не важно",
      essence: "Каждое решение тратит силы. Мелкие выбери один раз — и не возвращайся к ним.",
      why: "За день мы принимаем сотни мелких решений: что надеть, что съесть, куда положить, когда ответить. Каждое по отдельности ничего не стоит, но вместе они утомляют, и к вечеру важные решения даются хуже, а импульсивные — легче. Поэтому полезно заранее решить то, что повторяется и не особенно важно: один и тот же завтрак, привычный набор одежды, постоянное время для спорта. Освободившиеся силы уходят на то, где выбор правда имеет значение. Ловушка — превратить всю жизнь в автомат: новизна и спонтанность нужны, просто не в мелочах, которые лишь отнимают внимание.",
      example: "Выбери один сытный завтрак — например, яйца со шпинатом или йогурт с ягодами — и ешь его по будням. Покупай продукты раз в неделю, и утром не останется ничего, о чём нужно думать.",
      exampleTeen: "Выбери один любимый быстрый завтрак и собирай одежду с вечера. Утром не придётся тратить время и силы на выбор."
    },
    en: {
      title: "Decide the unimportant in advance",
      essence: "Every decision costs energy. Make the small ones once — and don't come back to them.",
      why: "Every day we make hundreds of small decisions: what to wear, what to eat, where to put things, when to reply. Each one costs nothing on its own, but together they wear you out, and by evening important decisions get harder while impulsive ones get easier. So it helps to decide in advance what repeats and doesn't much matter: the same breakfast, a familiar set of clothes, a fixed time for exercise. The energy you save goes where the choice really counts. The trap is turning your whole life into autopilot: novelty and spontaneity matter — just not in the small things that only eat attention.",
      example: "Pick one filling breakfast — say, eggs with spinach or yogurt with berries — and have it on weekdays. Shop once a week, and there's nothing left to think about in the morning.",
      exampleTeen: "Pick one favourite quick breakfast and lay out your clothes the night before. No time or energy wasted on choosing in the morning."
    }
  },
  {
    id: "gita-1", source: "gita", tags: ["spirit","work","focus"],
    ru: {
      title: "Делай дело, отпусти результат",
      essence: "В твоей власти действие, а не его плоды.",
      why: "Главное учение Гиты (стих 2.47). Когда зацикливаешься на исходе, появляется страх, и ты начинаешь делать хуже: теннисист, думающий только о победе, нервничает и чаще ошибается. Вкладывай все силы в то, что делаешь сейчас, а результат отпусти. Поэтому «а вдруг не получится?» — не повод не начинать: результат и так тебе не принадлежит, тебе принадлежит усилие.",
      example: "Выпускаешь книгу или продукт: ты не решаешь, станет ли он хитом, но решаешь, сделаешь ли всё, чтобы о нём узнали. Займись этим, а проверять цифры каждый час перестань.",
      exampleTeen: "Готовишься к соревнованию: ты не решаешь, займёшь ли первое место, но решаешь, как тренируешься. Сосредоточься на тренировке."
    },
    en: {
      title: "Do the work, release the result",
      essence: "You control the action, not its fruits.",
      why: "This is the Gita's key teaching (verse 2.47). Obsessing over outcomes invites fear, and fear makes you perform worse: a tennis player fixated on winning is anxious and makes more mistakes. Pour everything into what you're doing now and let the result go. That's why 'what if it fails?' is no reason not to start: the result was never yours to own, the effort is.",
      example: "You launch a book or a product. You don't decide whether it becomes a hit, but you do decide whether you do everything to get the word out. Do that, and stop checking the numbers every hour.",
      exampleTeen: "Preparing for a competition: you don't decide whether you win, but you decide how you train. Focus on the training."
    }
  },
  {
    id: "gita-2", source: "gita", tags: ["spirit","focus"],
    ru: {
      title: "Управляй умом, или он управляет тобой",
      essence: "Ты не пассажир своих мыслей, а тот, кто их замечает.",
      why: "Гита сравнивает ум с колесницей, которую тянут пять диких коней — твои чувства. Видят соблазн и несутся к нему. Если возничий (разум) не держит поводья, колесница разбивается. Бороться с умом бесполезно, его можно только учить, раз за разом возвращая внимание к делу. И важный сдвиг: не «я тревожный», а «я замечаю тревогу». Это даёт немного воздуха.",
      example: "Во время работы мысль улетает в старую обиду или в «а что если». Не ругай себя, просто мягко верни внимание к задаче. Каждое такое возвращение тренирует мышцу.",
      exampleTeen: "На уроке мысли улетают в ссору с другом. Не ругай себя, просто мягко верни внимание к заданию."
    },
    en: {
      title: "Master your mind, or it runs your life",
      essence: "You're not your thoughts' passenger. You're the one who notices them.",
      why: "The Gita compares the mind to a chariot pulled by five wild horses, your senses. They see something tempting and bolt toward it. If the driver (your intellect) loses the reins, the chariot crashes. You can't fight the mind, only teach it, by bringing attention back to the task again and again. And a key shift: not 'I am anxious' but 'I notice anxiety'. That gives you room to breathe.",
      example: "While working, your mind drifts to an old grievance or a 'what if'. Don't scold yourself, just gently bring your attention back. Every return trains the muscle.",
      exampleTeen: "In class your mind drifts to a fight with a friend. Don't scold yourself, just gently bring your attention back to the task."
    }
  },
  {
    id: "gita-3", source: "gita", tags: ["spirit","work","self-worth"],
    ru: {
      title: "Играй свою позицию",
      essence: "Лучше несовершенно жить своим путём, чем безупречно чужим.",
      why: "Дхарма — это не только долг, но и твоя природа, твой путь (стих 3.35). Сравнение быстрее всего уводит от себя: ты сравниваешь свою жизнь, которую видишь изнутри, с чужими, которые видишь только снаружи. Ты видишь чужой результат, но не цену. Определи свои стандарты и спроси: что значит для меня хорошо сделать свою работу сегодня? Оценивай себя только по этой мерке.",
      example: "Человек с природой художника, который пошёл в банкиры ради денег, будет чувствовать пустоту, даже став лучшим банкиром. Листаешь чужие успехи в соцсетях — вернись к вопросу, какое дело твоё.",
      exampleTeen: "Друзья идут в футбол, а тебя тянет к рисованию. Не обязательно делать как все: выбирай то, что твоё."
    },
    en: {
      title: "Play your own position",
      essence: "Better your own path done imperfectly than someone else's done well.",
      why: "Dharma means not just duty but your nature, your rightful path (verse 3.35). Comparison is the fastest way to lose yourself: you measure the life you know from the inside against lives you only see from the outside. You see their result, not their cost. Define your own standards and ask: what does it mean for me to do my work well today? Judge yourself by that alone.",
      example: "Someone wired to be an artist who becomes a banker for the money will feel empty even as the best banker in the world. Scrolling through other people's wins? Come back to the question of what your work is.",
      exampleTeen: "Your friends play football but you're drawn to drawing. You don't have to do what everyone does: pick what's yours."
    }
  },
  {
    id: "gita-4", source: "gita", tags: ["spirit","self-worth"],
    ru: {
      title: "Найди свою середину",
      essence: "Не взлетай от успеха и не ломайся от неудачи.",
      why: "Жизнь — это волны: сегодня хвалят, завтра критикуют. Если счастье зависит от этой погоды, тебя постоянно укачивает. Мудрец с устойчивым умом (стих 2.56) радуется хорошему, но не раздувает от него эго, а плохое признаёт и называет свои чувства, но не даёт ему себя сломать. Эта устойчивость и позволяет сохранять контроль под давлением.",
      example: "Большая сделка закрылась — отпразднуй, но не строй планы так, будто так будет всегда. Сорвалась — честно скажи себе «мне обидно» и спокойно разбери, что дальше.",
      exampleTeen: "Получил пятёрку — порадуйся, но не расслабляйся навсегда. Получил двойку — признай, что обидно, и спокойно реши, что подтянуть."
    },
    en: {
      title: "Find your steady middle",
      essence: "Don't soar on success or break on failure.",
      why: "Life comes in waves: praised today, criticized tomorrow. If your happiness depends on that weather, you'll always feel seasick. The sage of steady mind (verse 2.56) enjoys the good without letting it inflate the ego, and acknowledges the bad and names the feeling without letting it break them. That stability is what keeps you in control under pressure.",
      example: "A big deal closes: celebrate, but don't plan as if it'll always be like this. A deal falls through: honestly tell yourself 'I'm upset', then calmly work out what's next.",
      exampleTeen: "Got a top grade: enjoy it, but don't coast forever. Got a bad grade: admit it stings, then calmly work out what to improve."
    }
  },
  {
    id: "gita-5", source: "gita", tags: ["spirit","self-worth"],
    ru: {
      title: "В тебе есть то, что нельзя разрушить",
      essence: "Ты больше любой своей роли.",
      why: "Мы живём в страхе потерь: провала, чужого мнения, того, что мы недостаточно хороши. Но ты не только профессионал, родитель или друг. Есть часть тебя, которая наблюдает за всеми ролями и не определяется ни одной (стих 2.20). Её легко почувствовать в тишине или в полном погружении в дело, когда исчезает самокопание. Осознанность, которая замечает страх, сама не боится.",
      example: "Когда кажется, что провал проекта разрушит тебя целиком, напомни себе: рухнуть может проект или репутация, но не ты. Действуй из этого места, а не из паники.",
      exampleTeen: "Провалил выступление на концерте, и кажется, что это конец. Это был один концерт, а не вся твоя жизнь."
    },
    en: {
      title: "There's a part of you that can't be destroyed",
      essence: "You are more than any of your roles.",
      why: "We live in fear of loss: of failure, of what others think, of not being enough. But you're not only a professional, a parent or a friend. There's a part of you that watches all those roles without being defined by any of them (verse 2.20). You can feel it in stillness or deep absorption, when self-consciousness disappears. The awareness that notices fear is not itself afraid.",
      example: "When it feels like a failed project would destroy you entirely, remind yourself: the project or your reputation can fall, but not you. Act from that place, not from panic.",
      exampleTeen: "You messed up at the school concert and it feels like the end. It was one concert, not your whole life."
    }
  },
  {
    id: "gita-6", source: "gita", tags: ["spirit","relationships"],
    ru: {
      title: "Знание тоже бывает ловушкой",
      essence: "Мудрость, которая не меняет жизнь и ставит тебя выше других, бесполезна.",
      why: "У знания две ловушки (стих 3.26). Первая — гордыня: навязывать своё понимание тем, кто к нему не готов, и стать жёстким и осуждающим. Вторая — можно прочитать все правильные книги и так и не начать меняться. Не привязывайся к образу мудрого человека. Знание, которое остаётся в голове, не помогает ни тебе, ни близким.",
      example: "Прочитал книгу о привычках и тут же поучаешь друга — остановись. Лучше сам неделю поживи по одному правилу оттуда. Пусть видят результат, а не лекцию.",
      exampleTeen: "Узнал что-то новое и тут же поправляешь всех вокруг? Лучше сам примени это, и пусть другие увидят результат."
    },
    en: {
      title: "Even knowledge can be a trap",
      essence: "Wisdom that doesn't change your life, or sets you above others, is useless.",
      why: "Knowledge has two traps (verse 3.26). The first is pride: forcing your understanding on people who aren't ready for it and becoming rigid and judgmental. The second: you can read all the right books and still never start changing. Don't get attached to being seen as wise. Knowledge that stays in your head helps neither you nor the people you love.",
      example: "Read a book on habits and immediately lecturing a friend? Stop. Live by one rule from it for a week instead. Let people see results, not a lecture.",
      exampleTeen: "Learned something new and now correcting everyone? Better to use it yourself and let others see the result."
    }
  },
  {
    id: "gita-7", source: "gita", tags: ["spirit","habits","relationships"],
    ru: {
      title: "Охраняй три врата",
      essence: "Вожделение, гнев и жадность за один день разрушают месяцы работы.",
      why: "Гита называет три входа, через которые мы теряем контроль над собой (стих 16.21): жгучее желание обладать чем-то или кем-то, взрыв злости, когда не получаешь желаемого, и бездонный голод «ещё», даже когда всего хватает. Эти петли крадут время, рушат отношения и мутят разум. Настоящее счастье, по Гите, сначала горькое, как яд, а в конце сладкое, как нектар (стих 18.37). Умение заставить себя сделать трудное сейчас — первая свобода.",
      example: "Чувствуешь, что закипаешь в споре, — сделай паузу перед ответом. Хочешь купить ещё одну вещь, хотя всё есть, — подожди неделю и посмотри, останется ли желание.",
      exampleTeen: "Злишься в споре с братом или сестрой — досчитай до десяти, прежде чем ответить. Хочется новый гаджет, хотя старый работает, — подожди месяц."
    },
    en: {
      title: "Guard the three gates",
      essence: "Lust, anger and greed can wreck months of work in a single day.",
      why: "The Gita names three entry points where we lose control of ourselves (verse 16.21): the burning urge to possess something or someone, the explosion of anger when you don't get it, and the bottomless hunger for more even when you have enough. These loops steal time, ruin relationships and cloud judgment. True happiness, the Gita says, is like poison at first and nectar in the end (verse 18.37). Being able to make yourself do the hard thing now is the first freedom.",
      example: "Feel yourself boiling over in an argument? Pause before you answer. Want to buy one more thing though you have everything? Wait a week and see if the urge is still there.",
      exampleTeen: "Furious in an argument with a sibling? Count to ten before you answer. Want a new gadget though the old one works? Wait a month."
    }
  },
  {
    id: "psy-1", source: "psy20", tags: ["mindset","emotions"],
    ru: {
      title: "Мозг создан не для счастья",
      essence: "Он создан для выживания. Пойми, как он устроен, и обнови настройки.",
      why: "Мозг тысячи лет отбирался не на радость, а на то, чтобы ты не пропустил опасность. Поэтому плохое он замечает быстрее и помнит дольше хорошего: одна резкая фраза перевешивает десять добрых, одна ошибка — неделю удач. Это не поломка и не твой характер, а заводская настройка, которая когда-то спасала жизнь. Ловушка в том, чтобы верить каждой тревоге как правде о мире. Если знаешь, что сигнализация чувствительная, можно не выключать её, а проверять: это пожар — или просто тост подгорел? Счастье не включается само, его приходится замечать и удерживать сознательно: хорошее нужно прожить чуть дольше, чтобы оно успело запомниться.",
      example: "Резкое сообщение от клиента вызывает волну паники, будто всё рушится. Напомни себе: «Это включилась сигнализация, а не пожар», а потом спокойно ответь по делу.",
      exampleTeen: "Тебя не позвали на вечеринку, и кажется, что все тебя не любят. Напомни себе: мозг просто перестраховывается, это сигнализация, а не правда."
    },
    en: {
      title: "Your brain isn't built for happiness",
      essence: "It's built for survival. Learn the system, then update it.",
      why: "For thousands of years the brain was selected not for joy but for not missing danger. So it notices the bad faster and remembers it longer than the good: one sharp remark outweighs ten kind ones, one mistake outweighs a week of wins. That isn't a defect or your character — it's a factory setting that once kept people alive. The trap is believing every alarm as the truth about the world. If you know the alarm is oversensitive, you don't switch it off — you check it: is this a fire, or just burnt toast? Happiness doesn't switch on by itself; it has to be noticed and held on purpose: let a good moment last a little longer so it has time to stick.",
      example: "A curt message from a client sets off a wave of panic, as if everything is falling apart. Tell yourself: 'That's the alarm, not a fire', then calmly reply to the substance.",
      exampleTeen: "You weren't invited to a party and it feels like nobody likes you. Remind yourself: your brain is overreacting, it's an alarm, not the truth."
    }
  },
  {
    id: "psy-2", source: "psy20", tags: ["emotions"],
    ru: {
      title: "Назови — и приручишь",
      essence: "Говори «я чувствую тревогу», а не «я тревожный».",
      why: "Когда говоришь «я тревожный» или «я злой», эмоция становится тобой — и от неё некуда отойти. Когда говоришь «я замечаю тревогу», появляется наблюдатель, а с ним и выбор, что делать дальше. Исследования показывают: даже просто назвать чувство словом заметно снижает его накал. Важно называть точно: «раздражение, потому что меня перебили» работает лучше, чем «мне плохо», — точное слово подсказывает, что с этим делать. Это не значит подавить или отмахнуться: эмоция остаётся, просто перестаёт рулить. И не нужно спорить с чувством — достаточно его признать.",
      example: "Вместо «я в бешенстве» скажи себе: «Я замечаю злость, потому что меня перебили». Злость остаётся, но решать, что делать, теперь тебе.",
      exampleTeen: "Вместо «я в бешенстве» скажи себе: «Я злюсь, потому что брат взял мои вещи без спроса». Так проще решить, что делать дальше."
    },
    en: {
      title: "Name it to tame it",
      essence: "Say 'I feel anxious', not 'I am anxious'.",
      why: "When you say 'I'm anxious' or 'I'm angry', the emotion becomes you — there's nowhere to step back to. When you say 'I notice anxiety', an observer appears, and with it a choice about what to do next. Research shows that simply putting a feeling into words noticeably lowers its intensity. Precision matters: 'irritation because I was interrupted' works better than 'I feel bad' — the exact word hints at what to do about it. It isn't suppressing or brushing it off: the emotion stays, it just stops steering. And there's no need to argue with the feeling — acknowledging it is enough.",
      example: "Instead of 'I'm furious', tell yourself: 'I notice anger because I got interrupted.' The anger is still there, but now you decide what to do.",
      exampleTeen: "Instead of 'I'm furious', say: 'I'm angry because my brother took my stuff without asking.' Then it's easier to decide what to do."
    }
  },
  {
    id: "psy-3", source: "psy20", tags: ["emotions","health"],
    ru: {
      title: "Травма живёт в теле",
      essence: "Нельзя просто «додумать» себя до здоровья. Тело тоже помнит.",
      why: "Сильный стресс и тяжёлые события остаются не только в памяти, но и в теле: в зажатых плечах, сбитом дыхании, в том, как резко ты вздрагиваешь. Поэтому иногда всё понимаешь головой, а тело всё равно реагирует так, будто опасность рядом. Логикой это не отменить: нервной системе нужно на деле почувствовать, что сейчас безопасно. Помогает то, что действует через тело: движение, медленный выдох, прогулка, сон, спорт, объятия близкого человека. Подавленное чувство не исчезает, а копится — его нужно прожить, дать ему пройти. При серьёзной травме это стоит делать вместе со специалистом, а не в одиночку.",
      example: "После тяжёлого разговора тебя трясёт, а логика не помогает. Пройдись быстрым шагом, подыши медленно, потянись — дай телу закончить реакцию.",
      exampleTeen: "После ссоры дома трясёт, и успокоиться не получается. Выйди пройтись, подыши медленно или сделай пару упражнений."
    },
    en: {
      title: "Trauma lives in the body",
      essence: "You can't just think your way better. The body remembers too.",
      why: "Strong stress and hard events stay not only in memory but in the body: in tight shoulders, shallow breathing, in how sharply you startle. So sometimes your head understands everything, yet your body still reacts as if danger is near. Logic can't cancel that: the nervous system has to actually feel that it's safe now. What helps works through the body: movement, a slow exhale, a walk, sleep, sport, a hug from someone close. A suppressed feeling doesn't vanish, it builds up — it has to be lived through and allowed to pass. With serious trauma, that's worth doing with a professional, not alone.",
      example: "After a hard conversation you're shaking and logic isn't helping. Take a brisk walk, breathe slowly, stretch: let your body finish the reaction.",
      exampleTeen: "After a fight at home you're shaking and can't calm down. Go for a walk, breathe slowly or do a few exercises."
    }
  },
  {
    id: "psy-4", source: "psy20", tags: ["mindset","emotions"],
    ru: {
      title: "Мысли — не факты",
      essence: "Не верь всему, что думаешь.",
      why: "Ум не только думает, но и сочиняет: достраивает чужие мотивы, предсказывает провал, пересказывает прошлое в худшем свете. Эти истории звучат как правда, потому что звучат твоим голосом. Но мысль — это событие в голове, а не отчёт о реальности; и чувство «всё пропало» тоже не доказательство. Полезный приём — посмотреть на мысль со стороны: «я замечаю мысль, что меня не ценят», или поговорить с собой на «ты», как с другом. Это не значит считать все мысли ложью: некоторые точны. Значит — проверять, прежде чем действовать, особенно когда мысль драматична.",
      example: "Мысль «презентация провалилась, все решили, что я дилетант» — это гипотеза, а не факт. Проверь её: спроси у одного участника, что он вынес со встречи.",
      exampleTeen: "Мысль «все надо мной смеялись после ответа у доски» — это догадка, а не факт. Спроси у друга, как это выглядело со стороны."
    },
    en: {
      title: "Thoughts are not facts",
      essence: "Don't believe everything you think.",
      why: "The mind doesn't only think, it writes stories: it fills in other people's motives, predicts failure, retells the past in its worst light. These stories sound true because they sound like your own voice. But a thought is an event in your head, not a report on reality; and the feeling 'it's all ruined' isn't proof either. A useful move is to look at the thought from outside: 'I notice the thought that I'm not valued', or talk to yourself by name, as you would to a friend. It doesn't mean every thought is false: some are accurate. It means checking before acting, especially when the thought is dramatic.",
      example: "'The pitch flopped, everyone thinks I'm an amateur' is a hypothesis, not a fact. Test it: ask one attendee what they took away from the meeting.",
      exampleTeen: "'Everyone laughed at me after my answer in class' is a guess, not a fact. Ask a friend how it looked from outside."
    }
  },
  {
    id: "psy-5", source: "psy20", tags: ["relationships","love","family"],
    ru: {
      title: "Что не исцелишь, то повторишь",
      essence: "Непрожитые сценарии повторяются, пока ты их не заметишь.",
      why: "Если что-то в детстве или в прошлых отношениях осталось непрожитым, мы бессознательно воссоздаём похожие ситуации — выбираем похожих людей, играем ту же роль, — как будто пытаемся наконец закончить старую историю. Но пока сценарий не замечен, он заканчивается так же, как всегда. Первый шаг — увидеть повтор: что происходит снова и снова, независимо от людей и мест. Ловушка — застрять в поиске виноватых, в родителях или бывших: это объясняет, но не меняет. Меняет другое: заметить момент, когда сценарий начинается, и хотя бы раз сделать в нём другой ход.",
      example: "Замечаешь, что третьи отношения подряд заканчиваются одинаково? Выпиши, что повторялось в начале каждых. Повторяющийся пункт и есть твой сценарий.",
      exampleTeen: "Замечаешь, что с разными друзьями ссоришься по одной и той же причине? Подумай, что повторяется именно с твоей стороны."
    },
    en: {
      title: "What you don't repair, you repeat",
      essence: "Unhealed patterns repeat until you notice them.",
      why: "When something from childhood or past relationships is left unresolved, we unconsciously recreate similar situations — choose similar people, play the same role — as if trying to finally finish the old story. But until the script is noticed, it ends the way it always has. The first step is to see the repeat: what happens again and again, regardless of people and places. The trap is getting stuck on who's to blame, parents or exes: that explains, but doesn't change. What changes it is noticing the moment the script begins and, at least once, making a different move inside it.",
      example: "Notice your third relationship in a row ending the same way? Write down what repeated at the start of each one. The recurring item is your pattern.",
      exampleTeen: "Notice you fall out with different friends for the same reason? Think about what keeps repeating on your side."
    }
  },
  {
    id: "psy-6", source: "psy20", tags: ["love","relationships"],
    ru: {
      title: "Надёжные отношения перестраивают мозг",
      essence: "Безопасность лечит, а близость меняет всё.",
      why: "Наша нервная система настраивается по людям рядом. С надёжным человеком — который приходит, когда обещал, слушает и не наказывает за слабость — тело успокаивается, и в этом спокойствии появляются силы на рост и риск. С непредсказуемым человеком мы живём настороже, даже если он яркий и интересный. Многие путают тревожное волнение с любовью или дружбой: качели «то близко, то холодно» затягивают сильнее, чем ровное тепло. Но лечит именно ровное. Безопасность в отношениях строится не большими жестами, а присутствием: быть рядом, когда трудно, и держать слово в мелочах.",
      example: "После встречи с одним другом ты спокоен и полон сил, после другого — вымотан и на взводе. Чаще выбирай первого.",
      exampleTeen: "После встречи с одним другом тебе спокойно и весело, а после другого ты весь на нервах. Проводи больше времени с первым."
    },
    en: {
      title: "Secure relationships rewire your brain",
      essence: "Safety heals, and connection changes everything.",
      why: "Our nervous system tunes itself to the people around us. With someone reliable — who shows up when promised, listens and doesn't punish weakness — the body calms down, and in that calm there's energy for growth and risk. With someone unpredictable we live on guard, even if they're bright and exciting. Many people mistake anxious excitement for love or friendship: a hot-and-cold swing pulls you in harder than steady warmth. But it's the steady kind that heals. Safety in a relationship isn't built with grand gestures but with presence: being there when it's hard and keeping your word in small things.",
      example: "After seeing one friend you feel calm and energized, after another you're drained and on edge. Choose the first one more often.",
      exampleTeen: "After hanging out with one friend you feel calm and happy, after another you're on edge. Spend more time with the first."
    }
  },
  {
    id: "psy-7", source: "psy20", tags: ["self-worth","emotions"],
    ru: {
      title: "Самосострадание сильнее самокритики",
      essence: "Обращайся с собой так, как с человеком, которым дорожишь.",
      why: "Многие уверены, что жёсткость к себе — двигатель: если себя не пинать, расслабишься и ничего не добьёшься. Исследования говорят обратное: самокритика включает стыд и страх, а с ними — желание спрятаться, оправдаться или бросить. Самосострадание — это не жалость к себе и не снижение планки, а отношение к себе как к другу, у которого не получилось: признать, что больно, вспомнить, что ошибаются все, и спросить, что поможет дальше. Такой человек легче признаёт ошибки, потому что они его не уничтожают, — и поэтому быстрее их исправляет. Сначала поддержка, потом высокая планка.",
      example: "Сорвал дедлайн. Вместо «я ни на что не способен» скажи себе то, что сказал бы другу: «Неделя была тяжёлая. Что поможет в следующий раз?»",
      exampleTeen: "Завалил контрольную. Вместо «я тупой» скажи себе то, что сказал бы другу: «Неудачный день. Что подтянуть к следующей?»"
    },
    en: {
      title: "Self-compassion beats self-criticism",
      essence: "Treat yourself like someone you care about.",
      why: "Many people believe harshness toward themselves is the engine: stop kicking yourself and you'll go soft and achieve nothing. Research says the opposite: self-criticism triggers shame and fear, and with them the urge to hide, make excuses or quit. Self-compassion isn't self-pity or lowering the bar; it's treating yourself like a friend who didn't make it this time: admit it hurts, remember everyone fails, and ask what would help next. Someone like that admits mistakes more easily because mistakes don't destroy them — and so fixes them faster. Support first, then a high bar.",
      example: "You missed a deadline. Instead of 'I'm useless', say what you'd tell a friend: 'Rough week. What would help next time?'",
      exampleTeen: "Failed a test. Instead of 'I'm stupid', say what you'd tell a friend: 'Bad day. What should I work on for the next one?'"
    }
  },
  {
    id: "psy-8", source: "psy20", tags: ["emotions"],
    ru: {
      title: "Тревога — не опасность, а подготовка",
      essence: "Это тело готовится к действию. Не бойся сигнала, используй его.",
      why: "Учащённое сердце, напряжение, быстрые мысли — это тело поднимает энергию для действия. Сам сигнал не означает, что случится плохое; он означает, что тебе что-то важно. Беда начинается, когда мы пугаемся самой тревоги: «со мной что-то не так» — и она растёт по кругу. Помогают две вещи. Первая — медленный, длинный выдох: он даёт телу знак, что можно сбавить обороты. Вторая — маленькое действие: тревога питается неопределённостью, а первый шаг её уменьшает. Это не про хроническую тревогу, которая мешает жить неделями, — с ней стоит идти к специалисту.",
      example: "Перед важным звонком колотится сердце. Скажи себе: «Тело готовится», сделай несколько медленных выдохов и набросай три пункта, с которых начнёшь.",
      exampleTeen: "Перед экзаменом колотится сердце. Это тело готовится. Сделай несколько медленных выдохов и начни с самого лёгкого задания."
    },
    en: {
      title: "Anxiety isn't danger, it's preparation",
      essence: "It's your body getting ready. Don't fear the signal, channel it.",
      why: "A racing heart, tension, fast thoughts — that's the body raising energy for action. The signal itself doesn't mean something bad will happen; it means something matters to you. Trouble starts when we get scared of the anxiety itself — 'something's wrong with me' — and it spirals. Two things help. First, a slow, long exhale: it tells the body it can ease off. Second, a small action: anxiety feeds on uncertainty, and a first step shrinks it. This isn't about chronic anxiety that disrupts life for weeks — that's worth taking to a professional.",
      example: "Your heart pounds before an important call. Tell yourself 'my body is getting ready', take a few slow exhales and jot down the three points you'll open with.",
      exampleTeen: "Your heart is pounding before an exam. That's your body getting ready. Take a few slow breaths and start with the easiest question."
    }
  },
  {
    id: "psy-9", source: "psy20", tags: ["self-worth","growth"],
    ru: {
      title: "Ненавистью к себе не вырастешь",
      essence: "Перемены из стыда не держатся. Перемены из любви остаются.",
      why: "Стыд — плохое топливо. Он может дать рывок, но перемены из «я ужасен» держатся недолго: при первом срыве стыд усиливается, и проще всё бросить, чем снова встретиться с собой. Перемены из заботы — «я хочу себе лучшего» — переживают срывы, потому что срыв не превращается в приговор. Принятие часто путают со смирением: «если я приму себя таким, то перестану стараться». Но принятие — это стартовая точка, а не финиш: трудно изменить то, на что не можешь честно смотреть. Можно одновременно быть в порядке и хотеть большего.",
      example: "Начинаешь бегать не потому, что «я жирный и ленивый», а потому, что хочешь больше энергии для своих проектов. Вторая причина продержится дольше.",
      exampleTeen: "Начни тренироваться не потому, что «я ленивый», а потому, что хочешь лучше играть в футбол. Вторая причина продержится дольше."
    },
    en: {
      title: "You can't hate yourself into growth",
      essence: "Change from shame doesn't last. Change from love sticks.",
      why: "Shame is poor fuel. It can give a burst, but change driven by 'I'm awful' doesn't last: at the first slip the shame grows, and it's easier to quit than to face yourself again. Change driven by care — 'I want better for myself' — survives slips, because a slip doesn't become a verdict. Acceptance is often confused with resignation: 'if I accept myself as I am, I'll stop trying'. But acceptance is the starting point, not the finish: it's hard to change what you can't look at honestly. You can be okay and want more at the same time.",
      example: "Start running not because 'I'm fat and lazy' but because you want more energy for your projects. The second reason lasts longer.",
      exampleTeen: "Start training not because 'I'm lazy' but because you want to play football better. The second reason lasts longer."
    }
  },
  {
    id: "psy-10", source: "psy20", tags: ["relationships","emotions","work","leadership","communication"],
    ru: {
      title: "Люди отражают твоё состояние",
      essence: "Твоё спокойствие успокаивает других, а твой хаос заражает их.",
      why: "Люди невольно подстраиваются друг под друга: темп речи, громкость, напряжение передаются быстрее слов. Поэтому в споре, на встрече или дома состояние самого заметного человека быстро становится общим. Если ты нервничаешь, другие тоже напрягаются, даже не зная почему; если ты спокоен, ты даёшь им опору. Это не значит изображать спокойствие и прятать чувства — фальшь тоже считывается. Значит — сначала заметить своё состояние и немного его выровнять, а уже потом говорить о трудном. Медленнее голос, длиннее паузы, вопрос вместо упрёка.",
      example: "Команда паникует из-за сорванного релиза. Если ты говоришь медленно и спокойно разбираешь шаги, через десять минут успокаиваются все.",
      exampleTeen: "Команда нервничает перед игрой. Если ты сохраняешь спокойствие и подбадриваешь, остальные тоже успокаиваются."
    },
    en: {
      title: "People mirror your emotional state",
      essence: "Your calm regulates others, and so does your chaos.",
      why: "People unconsciously tune into each other: speaking pace, volume and tension pass between us faster than words. So in an argument, a meeting or at home, the state of the most visible person quickly becomes everyone's. If you're on edge, others tense up without knowing why; if you're calm, you give them something to lean on. It doesn't mean faking calm and hiding feelings — fakeness gets read too. It means noticing your own state first and steadying it a little before talking about something hard. A slower voice, longer pauses, a question instead of a reproach.",
      example: "The team is panicking over a failed release. If you speak slowly and calmly walk through the steps, in ten minutes everyone settles down.",
      exampleTeen: "Your team is nervous before a game. If you stay calm and encourage them, the others calm down too."
    }
  },
  {
    id: "psy-11", source: "psy20", tags: ["relationships","habits","family"],
    ru: {
      title: "Детство пишет взрослые привычки",
      essence: "Мы повторяем то, что казалось нормой, даже если было больно.",
      why: "То, что окружало нас в детстве, мозг записал как «так устроен мир»: как говорят о деньгах, как ссорятся, как относятся к ошибкам и слезам. Поэтому взрослыми мы часто повторяем это не потому, что выбрали, а потому, что другое кажется странным и непривычным — даже если старое было болезненным. Обвинять родителей бессмысленно: они тоже повторяли своё. Полезно другое — заметить, какие привычки ты взял не выбирая, и спросить, подходят ли они тебе сейчас. Ты не можешь изменить прошлое, но можешь решать, что из него нести дальше. Каждый раз, сделав по-новому, ты пишешь другую норму.",
      example: "Если в семье конфликты замалчивали, тебе и сейчас хочется промолчать, когда что-то не так. Заметь этот порыв и один раз попробуй спокойно сказать, что тебя задело.",
      exampleTeen: "Если дома о проблемах не говорят, тебе тоже хочется молчать, когда что-то не так. Попробуй один раз спокойно сказать, что тебя задело."
    },
    en: {
      title: "Childhood writes adult habits",
      essence: "We repeat what felt normal, even if it hurt.",
      why: "What surrounded us as children the brain recorded as 'this is how the world works': how people talk about money, how they argue, how they treat mistakes and tears. So as adults we often repeat it not because we chose it but because anything else feels strange and unfamiliar — even when the old way hurt. Blaming parents gets you nowhere: they were repeating theirs too. What helps is noticing which habits you picked up without choosing and asking whether they fit you now. You can't change the past, but you can decide what to carry forward. Each time you do it differently, you write a new norm.",
      example: "If conflicts were swept under the rug in your family, you probably still want to stay quiet when something's wrong. Notice the urge and try, just once, to calmly say what bothered you.",
      exampleTeen: "If your family never talks about problems, you probably stay quiet too when something's wrong. Try, just once, to calmly say what bothered you."
    }
  },
  {
    id: "psy-12", source: "psy20", tags: ["focus","mindset"],
    ru: {
      title: "Внимание управляет жизнью",
      essence: "Куда идёт фокус, туда идёт и жизнь.",
      why: "Мы проживаем не то, что с нами происходит, а то, что успеваем заметить. Если внимание весь день прыгает между уведомлениями, новостями и чужими жизнями, жизнь ощущается рваной и тревожной, даже когда в ней всё нормально. Внимание — ограниченный ресурс, и за него идёт настоящая борьба: приложения сделаны так, чтобы забирать его как можно больше. Защищать внимание — не значит отказаться от технологий, а значит решать самому, на что его тратить: убирать лишний шум, оставлять время для одного дела. И сознательно направлять его на то, что хочешь, чтобы росло: на людей, дело, хорошее за день.",
      example: "Если весь вечер думать о том, что не получилось, это и станет главным. Вечером выпиши одну вещь, которая сработала, и одну, которую двинешь завтра.",
      exampleTeen: "Если весь вечер прокручивать неудачный день, он и запомнится. Перед сном вспомни одну хорошую вещь, которая сегодня случилась."
    },
    en: {
      title: "Attention is in control",
      essence: "Where focus goes, life follows.",
      why: "We live not what happens to us but what we manage to notice. If attention spends the day jumping between notifications, news and other people's lives, life feels scattered and anxious even when everything's fine. Attention is limited, and there's a real fight for it: apps are built to take as much of it as they can. Protecting attention doesn't mean giving up technology; it means deciding for yourself where it goes: cutting extra noise, keeping time for one thing at a time. And deliberately pointing it at what you want to grow: people, your work, the good things in the day.",
      example: "Spend the evening dwelling on what went wrong and that becomes the main thing. Instead, write down one thing that worked and one thing you'll move forward tomorrow.",
      exampleTeen: "Replay a bad day all evening and that's what you'll remember. Before bed, recall one good thing that happened today."
    }
  },
  {
    id: "psy-13", source: "psy20", tags: ["relationships","mindset"],
    ru: {
      title: "Любое поведение логично в своём контексте",
      essence: "Прежде чем осуждать, спроси: какая боль за этим стоит?",
      why: "Почти любое странное или неприятное поведение когда-то было способом защититься. Грубость прикрывает страх показаться слабым, контроль — опыт, когда всё рушилось, замкнутость — привычку, что откровенность использовали против тебя. Если увидеть, от чего человек защищается, он перестаёт казаться злодеем и становится понятным. Это не значит оправдывать всё и терпеть плохое обращение: понимать причину и ставить границу можно одновременно. Но понимание меняет тон разговора — и часто делает возможным то, что не получалось через упрёки. Тот же взгляд полезен и к себе: твои «плохие» реакции тоже когда-то тебя спасали.",
      example: "Коллега огрызается на любое замечание. Вместо «он хам» подумай: возможно, его раньше жёстко критиковали. Начни разговор с того, что получилось хорошо.",
      exampleTeen: "Одноклассник постоянно грубит. Возможно, у него дома тяжело. Это не значит, что он прав, но поможет не принимать на свой счёт."
    },
    en: {
      title: "All behavior makes sense in context",
      essence: "Before judging, ask: what pain is behind this?",
      why: "Almost any strange or unpleasant behaviour was once a way to protect yourself. Rudeness covers a fear of looking weak, control comes from times when everything fell apart, withdrawal from a habit where openness was used against you. Once you see what a person is protecting themselves from, they stop looking like a villain and start making sense. It doesn't mean excusing everything or tolerating bad treatment: you can understand the cause and hold a boundary at the same time. But understanding changes the tone of the conversation — and often makes possible what reproaches couldn't. The same lens helps with yourself: your 'bad' reactions once saved you too.",
      example: "A coworker snaps at every remark. Instead of 'he's rude', consider that he may have been harshly criticized before. Start the conversation with what went well.",
      exampleTeen: "A classmate is always rude. Maybe things are hard at home. That doesn't make him right, but it helps you not take it personally."
    }
  },
  {
    id: "psy-14", source: "psy20", tags: ["growth"],
    ru: {
      title: "Личность не высечена в камне",
      essence: "Ты не «плох в чём-то» — ты просто ещё этому не учился.",
      why: "Фразы «я такой», «я не умею», «у меня нет таланта» звучат как описание, а работают как приговор: зачем стараться, если это навсегда? Но характер и способности меняются всю жизнь — от опыта, привычек, людей вокруг и того, что ты тренируешь. Одно маленькое слово «пока» превращает тупик в путь: «я пока не умею». Ловушка в том, что история о себе сбывается: кто считает себя «не математиком», избегает математики — и правда не становится лучше. Это не значит, что любой станет кем угодно, но значит, что твой потолок почти всегда выше, чем ты думаешь.",
      example: "«Я не умею продавать» замени на «я ещё не тренировал продажи». После двадцати звонков посмотри, кем ты стал.",
      exampleTeen: "«Я не умею выступать» замени на «я ещё не тренировался». После пяти ответов у доски станет заметно легче."
    },
    en: {
      title: "Identity is fluid, not fixed",
      essence: "You're not 'bad at X'. You just haven't trained it yet.",
      why: "Phrases like 'that's just how I am', 'I can't do that', 'I'm not talented' sound like a description but work like a verdict: why try if it's permanent? But character and abilities change throughout life — through experience, habits, the people around you and what you practise. One small word, 'yet', turns a dead end into a path: 'I can't do it yet'. The trap is that the story about yourself comes true: someone who thinks they're 'not a maths person' avoids maths — and really doesn't get better. It doesn't mean anyone can become anything, but your ceiling is almost always higher than you think.",
      example: "Replace 'I can't sell' with 'I haven't trained sales yet'. After twenty calls, see who you've become.",
      exampleTeen: "Replace 'I can't speak in public' with 'I haven't practiced yet'. After five answers in front of the class it gets much easier."
    }
  },
  {
    id: "psy-15", source: "psy20", tags: ["emotions","work"],
    ru: {
      title: "Мозг учится через эмоции, а не логику",
      essence: "Хочешь, чтобы запомнилось, — сделай это эмоциональным.",
      why: "Мозг запоминает не всё подряд, а то, что вызвало чувство: удивление, смех, тревогу, гордость. Поэтому сухой список фактов забывается к вечеру, а одна живая история остаётся на годы. Решения мы тоже часто принимаем сначала чувством, а логикой потом объясняем. Это не значит, что логика не нужна, — значит, что ей нужен проводник. Хочешь, чтобы тебя услышали и запомнили, — начни с человека, истории или вопроса, который задевает, а цифры и аргументы дай следом. То же работает в учёбе: связать новое с чем-то личным и интересным — лучший способ его удержать.",
      example: "В питче для инвестора вместо слайда с цифрами начни с истории одного пользователя и его проблемы. Цифры покажи после: их запомнят, потому что уже понятно, зачем они.",
      exampleTeen: "Готовишь доклад? Начни с интересной истории, а не с сухих фактов. Так класс запомнит больше."
    },
    en: {
      title: "Your brain learns from emotion, not logic",
      essence: "Want something to stick? Make it emotional.",
      why: "The brain doesn't remember everything — it remembers what triggered a feeling: surprise, laughter, worry, pride. That's why a dry list of facts is gone by evening, while one vivid story stays for years. We often make decisions with feeling first and explain them with logic afterwards. That doesn't mean logic is useless — it means logic needs a carrier. If you want to be heard and remembered, start with a person, a story or a question that hits home, then bring the numbers and arguments. The same works in learning: linking something new to something personal and interesting is the best way to keep it.",
      example: "In an investor pitch, open with one user's story and their problem instead of a slide of numbers. Show the numbers after: they'll stick because the why is already clear.",
      exampleTeen: "Preparing a report? Start with an interesting story instead of dry facts. The class will remember more."
    }
  },
  {
    id: "psy-16", source: "psy20", tags: ["health","energy"],
    ru: {
      title: "Отдых — не награда",
      essence: "Отдых — часть процесса, а не приз в конце.",
      why: "Многим кажется, что отдых нужно заслужить: сначала всё сделать, потом можно. Но дела не кончаются, и отдых откладывается навсегда — пока усталость не заберёт его сама, болезнью или выгоранием. Мозгу нужно время без задач: именно тогда он раскладывает пережитое, закрепляет выученное и находит неожиданные решения. Поэтому отдых — часть работы, а не перерыв в ней. Ловушка — «отдыхать» в телефоне: это не пауза, а другая нагрузка на внимание. Настоящий отдых — сон, прогулка, движение, время с близкими, безделье без чувства вины.",
      example: "Поставь в календарь вечер без дел так же, как встречу. Если мучает вина, напомни себе, что именно в паузах часто приходят лучшие идеи.",
      exampleTeen: "Вечер без уроков и без чувства вины — это нормально. Мозгу нужно отдыхать, чтобы потом лучше учиться."
    },
    en: {
      title: "Rest isn't a reward",
      essence: "Rest is part of the process, not the payoff.",
      why: "Many people feel rest has to be earned: finish everything first, then you can. But tasks never end, so rest gets postponed forever — until exhaustion takes it for you, through illness or burnout. The brain needs time without tasks: that's when it sorts through experience, consolidates what you learned and finds unexpected solutions. So rest is part of the work, not a break from it. The trap is 'resting' on your phone: that's not a pause, it's a different load on your attention. Real rest is sleep, a walk, movement, time with people you love, doing nothing without guilt.",
      example: "Book a do-nothing evening in your calendar like a meeting. If guilt creeps in, remind yourself that the best ideas often arrive in the pauses.",
      exampleTeen: "An evening with no homework and no guilt is fine. Your brain needs rest to learn better afterward."
    }
  },
  {
    id: "psy-17", source: "psy20", tags: ["habits"],
    ru: {
      title: "Повторение перепрошивает реальность",
      essence: "Мозг верит тому, что слышит чаще всего.",
      why: "Мозг путает знакомое с правдивым: то, что слышишь часто, начинает казаться верным — и это работает в обе стороны. Если годами говорить себе «я неудачник», это становится фоном, который никто не проверяет. Простое повторение красивых фраз мало что меняет, если ему противоречит опыт. Сильнее работает другое: повторяемые маленькие действия, каждое из которых — доказательство новой истории о себе. Сделал обещанное — голос в пользу «я держу слово»; закончил начатое — голос в пользу «я довожу до конца». Так убеждение строится не на словах, а на собранных фактах.",
      example: "Каждый раз, закрывая маленькую задачу, говори себе: «Я человек, который доводит дела до конца». Через месяц это станет описанием, а не лозунгом.",
      exampleTeen: "Каждый раз, доделав домашку до конца, говори себе: «Я довожу дела до конца». Через месяц ты в это поверишь."
    },
    en: {
      title: "Repetition rewires reality",
      essence: "Your brain believes what it hears most.",
      why: "The brain confuses familiar with true: what you hear often starts to feel right — and that works both ways. Tell yourself 'I'm a failure' for years and it becomes a background nobody checks. Simply repeating nice phrases changes little if experience contradicts them. What works better is repeated small actions, each one evidence for a new story about yourself. Did what you promised — a vote for 'I keep my word'; finished what you started — a vote for 'I follow through'. That way a belief is built not on words but on collected facts.",
      example: "Every time you finish a small task, tell yourself: 'I'm someone who follows through.' In a month it becomes a description, not a slogan.",
      exampleTeen: "Every time you finish your homework, tell yourself: 'I'm someone who follows through.' In a month you'll believe it."
    }
  },
  {
    id: "psy-18", source: "psy20", tags: ["boundaries","relationships","love"],
    ru: {
      title: "Границы — мосты, а не стены",
      essence: "Границы берегут отношения, а не разрушают их.",
      why: "Граница — это не наказание и не угроза, а информация: вот что мне подходит, а вот что нет. Без границ мы долго терпим, копим обиду и в итоге либо взрываемся, либо отдаляемся — и отношения страдают сильнее, чем от честного «нет». Люди учатся обращаться с нами по тому, что мы позволяем, а не по тому, чего мы молча ждём. Чувство вины после того, как сказал «нет», нормально и не значит, что ты неправ: это просто непривычно. Хорошая граница звучит спокойно, без длинных оправданий, и держится делом — иначе это не граница, а просьба.",
      example: "«Я не отвечаю на рабочие сообщения после 21:00, утром первым делом посмотрю». Сказано один раз спокойно — и всем понятно.",
      exampleTeen: "«Я не отвечаю в чате после 22:00, напишу утром». Скажи это друзьям один раз спокойно."
    },
    en: {
      title: "Boundaries are bridges, not walls",
      essence: "Boundaries protect relationships, they don't destroy them.",
      why: "A boundary isn't a punishment or a threat — it's information: this works for me, and this doesn't. Without boundaries we put up with things for a long time, build resentment, and end up either exploding or pulling away — which hurts the relationship more than an honest 'no'. People learn how to treat us from what we allow, not from what we silently hope for. Feeling guilty after saying no is normal and doesn't mean you were wrong: it's just unfamiliar. A good boundary is said calmly, without long justifications, and is held in action — otherwise it's not a boundary, it's a request.",
      example: "'I don't answer work messages after 9 p.m., I'll check first thing in the morning.' Said once, calmly, and everyone knows where they stand.",
      exampleTeen: "'I don't answer chats after 10 p.m., I'll reply in the morning.' Tell your friends once, calmly."
    }
  },
  {
    id: "psy-19", source: "psy20", tags: ["relationships","communication"],
    ru: {
      title: "Любопытство лечит лучше осуждения",
      essence: "Спрашивай «почему», а не только «что».",
      why: "Когда человек чувствует, что его осуждают, он защищается: спорит, оправдывается, закрывается — и до сути уже не добраться. Искренний вопрос «почему» или «что тебя беспокоит» снимает оборону, потому что показывает: я хочу понять, а не победить. Часто за жёстким возражением стоит один конкретный страх, и ответить на него проще, чем на сам спор. Любопытство помогает и тебе: проверить, не ошибаешься ли ты, и изменить мнение без потери лица. Это не значит соглашаться со всем — понять не значит принять. Тот же вопрос полезно задавать себе: почему я так реагирую?",
      example: "Партнёр по проекту против твоей идеи. Вместо спора спроси: «Что тебя в этом беспокоит?» Часто за возражением стоит один конкретный страх, который легко снять.",
      exampleTeen: "Друг против твоей идеи для проекта. Вместо спора спроси: «Что тебе в ней не нравится?» Часто причина простая."
    },
    en: {
      title: "Curiosity heals more than judgment",
      essence: "Ask why, not just what.",
      why: "When someone feels judged, they defend: argue, justify, shut down — and you can't get to the real issue. A genuine 'why' or 'what's worrying you' lowers the defences, because it shows you want to understand, not to win. Often a hard objection hides one specific fear, and that's easier to answer than the argument itself. Curiosity helps you too: to check whether you might be wrong and change your mind without losing face. It doesn't mean agreeing with everything — understanding isn't accepting. The same question is worth asking yourself: why am I reacting like this?",
      example: "A project partner pushes back on your idea. Instead of arguing, ask: 'What worries you about it?' Often there's one specific fear behind the objection that's easy to address.",
      exampleTeen: "A friend doesn't like your project idea. Instead of arguing, ask: 'What bothers you about it?' Often the reason is simple."
    }
  },
  {
    id: "psy-20", source: "psy20", tags: ["self-worth","growth"],
    ru: {
      title: "Ты не сломан, ты в процессе",
      essence: "Ты не отстаёшь. Ты учишься быть собой.",
      why: "Мы ждём, что рост пойдёт ровно вверх, и любой откат воспринимаем как доказательство, что ничего не вышло. Но настоящие перемены идут волнами: два шага вперёд, шаг назад, плато, неожиданный рывок. Откат после хорошей недели — не возврат к нулю: навыки и понимание остаются, и в следующий раз подниматься быстрее. Опасна не сама неудача, а вывод «со мной что-то не так», после которого люди бросают. Полезнее сравнивать себя не с идеалом и не с другими, а с собой год назад. Ты не сломанная вещь, которую нужно починить, а человек в процессе — и это нормальное состояние.",
      example: "Откатился к старой привычке после хорошей недели? Это не возврат к нулю, а нормальная часть пути. Отметь, сколько дней держался, и начни снова завтра.",
      exampleTeen: "Неделю делал зарядку, а потом пропустил три дня? Это не провал, просто начни снова завтра."
    },
    en: {
      title: "You're not broken, you're becoming",
      essence: "You're not behind. You're learning how to be you.",
      why: "We expect growth to go steadily up, and treat any setback as proof it didn't work. But real change comes in waves: two steps forward, one back, a plateau, an unexpected leap. A slip after a good week isn't a return to zero: skills and understanding stay, and the next climb is faster. The danger isn't the failure itself but the conclusion 'something's wrong with me', after which people quit. It's more useful to compare yourself not with an ideal or with others but with yourself a year ago. You're not a broken thing that needs fixing but a person in progress — and that's a normal state.",
      example: "Slipped back into an old habit after a good week? That's not a reset to zero, it's a normal part of the path. Note how many days you held on and start again tomorrow.",
      exampleTeen: "Did morning exercises for a week, then skipped three days? That's not failure, just start again tomorrow."
    }
  },
  {
    id: "nietzsche-1", source: "nietzsche", tags: ["mindset"],
    ru: {
      title: "Нет единственного правильного пути",
      essence: "Привычное — не значит правильное, популярное — не значит верное.",
      why: "Работа, партнёр, дом, режим дня — мы относимся к этим путям как к законам физики, а это просто протоптанные до нас тропинки. Ницше говорил: у тебя свой путь, у меня свой, а «правильного» и «единственного» не существует. Гуру и книги продают «единственно верный способ», потому что мы жаждем уверенности. Но это лишь чьи-то эксперименты.",
      example: "Все вокруг строят карьеру в корпорации, а тебя тянет к своему делу. Корпоративная лестница — один из путей, а не закон природы.",
      exampleTeen: "Все вокруг говорят, что после школы надо сразу в университет. Это один из путей, а не закон. Можно сначала год поработать или поучиться ремеслу, если это ближе тебе."
    },
    en: {
      title: "There is no one right way",
      essence: "Common doesn't mean right, and popular doesn't mean true.",
      why: "Job, partner, house, daily routine: we treat these paths like laws of physics, but they're just trails worn by people before us. Nietzsche put it simply: you have your way, I have mine, and the right, only way does not exist. Gurus and books sell 'the only way' because we crave certainty. But they're all someone's experiments.",
      example: "Everyone around you climbs the corporate ladder, but you're drawn to your own business. The ladder is one path, not a law of nature.",
      exampleTeen: "Everyone says you must go to university right after school. That's one path, not a law. You could work for a year first, or learn a craft, if that fits you better."
    }
  },
  {
    id: "nietzsche-2", source: "nietzsche", tags: ["growth","habits","work"],
    ru: {
      title: "Жизнь — это эксперимент",
      essence: "Предназначение не находят — его строят, решение за решением.",
      why: "Ошибки, развороты и объезды, которых ты не хотел, но которые были нужны, — нормальная часть пути. Схема простая: выбрал, попробовал, сработало — продолжай, не сработало — подправь. Так путь и складывается: не из одного большого озарения, а из множества маленьких проверок.",
      example: "Не знаешь, твоё ли — собственный бизнес? Запусти маленький проект на выходных и попробуй продать первым десяти клиентам. Ответ даст сама попытка.",
      exampleTeen: "Не знаешь, нравится ли тебе программирование? Сделай за месяц одну маленькую игру. Затянуло — иди дальше. Нет — попробуй рисование или музыку. Каждая проба что-то говорит о тебе."
    },
    en: {
      title: "Life is an experiment",
      essence: "You don't find your purpose. You build it, decision by decision.",
      why: "Mistakes, U-turns and detours you didn't want but needed are a normal part of the path. The loop is simple: choose, try, keep going if it works, adjust if it doesn't. A path isn't one big revelation but many small tests.",
      example: "Not sure if running your own business is for you? Launch a small weekend project and try to sell to the first ten customers. The attempt itself will answer.",
      exampleTeen: "Not sure you like coding? Build one small game in a month. If it pulls you in, keep going. If not, try drawing or music. Every try tells you something about yourself."
    }
  },
  {
    id: "nietzsche-3", source: "nietzsche", tags: ["mindset","self-worth"],
    ru: {
      title: "Не «правильно ли», а «подходит ли мне»",
      essence: "Большинство решений — это вопрос подходящего, а не правильного.",
      why: "Один гуру клянётся, что жизнь изменил подъём в 5 утра, другой лучше всего работает в 3 ночи. Оба правы — для себя. Кому-то нужен чёткий распорядок, кто-то расцветает в хаосе проектов. Последствия у выбора есть, но в том, как жить, любить и работать, важнее всего, насколько это твоё.",
      example: "Коллега выжимает максимум в 5 утра, а ты лучше всего думаешь вечером. Если результат есть, подстраивай график под себя, а не под чужой пример.",
      exampleTeen: "Друг учит уроки сразу после школы, а тебе лучше сначала погулять и сесть вечером. Если оценки в порядке, это не «неправильно», это твой ритм."
    },
    en: {
      title: "Not 'is it right?' but 'does it fit me?'",
      essence: "Most choices are about fit, not about right and wrong.",
      why: "One guru swears waking at 5 a.m. changed his life, another does his best work at 3 a.m. Both are right, for themselves. Some people need firm routine, others thrive juggling projects. Choices do have consequences, but in how you live, love and work, what matters most is whether it's yours.",
      example: "A colleague does their best work at 5 a.m.; you think best in the evening. If the results are there, fit your schedule to yourself, not to someone else's example.",
      exampleTeen: "Your friend does homework right after school; you do better after a walk, in the evening. If your grades are fine, that's not 'wrong', it's your rhythm."
    }
  },
  {
    id: "nietzsche-4", source: "nietzsche", tags: ["self-worth"],
    ru: {
      title: "Свой мост строишь только ты",
      essence: "Свобода выбирать свой путь — это и полная ответственность за него.",
      why: "Ницше писал: никто не построит мост, по которому через реку жизни должен пройти именно ты. Многие охотно перенесут тебя на другой берег — но ценой того, что ты откажешься от себя. Если нет заранее заданного «правильного пути», то и спрятаться за «так принято» уже не выйдет: твои решения, ценности и ошибки — твои.",
      example: "Решил сменить профессию, а родные не поддерживают. Объясни им своё решение, но помни: отвечать за этот выбор и проживать его будешь ты.",
      exampleTeen: "Решил бросить секцию, куда пошёл «потому что все пошли». Объясни родителям своими словами, почему, и что выберешь взамен. Это и есть взять ответственность за свой путь."
    },
    en: {
      title: "Only you can build your bridge",
      essence: "Freedom to choose your path means full responsibility for it.",
      why: "Nietzsche wrote that no one can build the bridge you alone must cross over the river of life. Plenty of people will gladly carry you across, but at the price of giving up yourself. If there's no preset 'right way', you can't hide behind 'that's how it's done' anymore: your choices, values and mistakes are yours.",
      example: "You've decided to change careers and your family isn't on board. Explain your choice, but remember: you're the one who will own it and live it.",
      exampleTeen: "You want to quit a club you joined only because everyone did. Explain to your parents in your own words why, and what you'll do instead. That's owning your path."
    }
  },
  {
    id: "nietzsche-5", source: "nietzsche", tags: ["emotions"],
    ru: {
      title: "Слушай внутреннее «это не моё»",
      essence: "Хуже всего — дойти до конца дороги и понять, что шёл по чужой.",
      why: "Свой путь пугает: кто-то не поймёт, кто-то обидится, родным он покажется странным. Чужой — удобен: следуй шагам, как в инструкции к шкафу из IKEA. Но жизнь больше похожа на гаражную распродажу: перебираешь, пока не найдёшь то, что стоит оставить. Тихое «стоп, это не моё», когда соглашаешься на то, что внутри кажется мёртвым, — это твой собственный голос.",
      example: "Соглашаешься на повышение, и внутри что-то сжимается. Не отмахивайся: спроси себя, хочешь ли ты эту роль или просто «так положено».",
      exampleTeen: "Соглашаешься на проект или кружок, и внутри что-то сжимается. Не отмахивайся: спроси себя, чего ты на самом деле хочешь, и скажи об этом вслух."
    },
    en: {
      title: "Listen to the inner 'this isn't mine'",
      essence: "Worst of all is reaching the end of a road and realizing it was someone else's.",
      why: "Your own path is scary: some won't understand, some will be upset, your family may find it strange. Someone else's path is comfy: just follow the steps, like assembling IKEA furniture. But life is more like a garage sale: you sort through things until you find what's worth keeping. That quiet 'wait, this isn't mine' when you say yes to something that feels dead inside is your own voice.",
      example: "You accept a promotion and something tightens inside. Don't brush it off: ask yourself whether you want the role or it's just 'what you're supposed to do'.",
      exampleTeen: "You agree to a project or a club and something tightens inside. Don't brush it off: ask yourself what you actually want, and say it out loud."
    }
  },
  {
    id: "unfair-1", source: "unfair", tags: ["relationships","self-worth","leadership","communication"],
    ru: {
      title: "Радикальная честность",
      essence: "Говори правду — это редкость, и она многое меняет.",
      why: "Сказать настоящую правду — одно из самых трудных дел: кажется, что рискуешь чьими-то чувствами и своим спокойствием. Поэтому так мало людей на это решаются, и тот, кто решается, выделяется. Главное — честность без лишней резкости и без поиска неприятностей. И делай это шаг за шагом: с каждым честным разговором уверенности становится больше.",
      example: "Коллега спрашивает мнение о его презентации, а она слабая. Скажи честно и по делу: «Структура хорошая, а выводы не убеждают». Это полезнее вежливого «нормально».",
      exampleTeen: "Друг спрашивает, понравился ли тебе его рисунок, а тебе понравилась только часть. Скажи честно: «Цвета классные, а лицо пока не получилось». Это полезнее вежливого «отлично»."
    },
    en: {
      title: "Radical honesty",
      essence: "Tell the truth: it's rare, and it changes a lot.",
      why: "Saying the real truth is one of the hardest things: it feels like risking someone's feelings and your own peace. That's exactly why so few people do it, and why those who do stand out. The key is honesty without needless harshness and without looking for trouble. Take it one step at a time: every honest conversation builds confidence.",
      example: "A colleague asks what you think of their deck, and it's weak. Say it honestly and constructively: 'Good structure, but the conclusions don't land.' That helps more than a polite 'fine'.",
      exampleTeen: "A friend asks if you liked their drawing, and you only liked part of it. Say it honestly: 'The colors are great, the face isn't there yet.' That helps more than a polite 'awesome'."
    }
  },
  {
    id: "unfair-2", source: "unfair", tags: ["mindset","work","productivity"],
    ru: {
      title: "Думай наоборот",
      essence: "Вместо «как добиться цели» спроси «что точно всё испортит?».",
      why: "Это способ решать задачи, который прославил инвестор Чарли Мангер. Смотришь на проблему с противоположной стороны: не ищешь путь к успеху, а находишь ошибки и ловушки, которые к нему не пускают, и обходишь их. Большинство людей бросают как раз из-за таких ловушек, а ты увидишь их заранее.",
      example: "Запускаешь продукт? Спроси: «Как гарантированно провалить запуск?» Без тестов, без обратной связи, в последний момент. Теперь сделай наоборот.",
      exampleTeen: "Хочешь подготовиться к контрольной? Спроси: «Как гарантированно её завалить?» Учить в последний вечер, не спать, не решать задачи. Теперь просто сделай наоборот."
    },
    en: {
      title: "Think in reverse",
      essence: "Instead of 'how do I reach the goal?', ask 'what would surely ruin it?'",
      why: "This problem-solving approach was made famous by investor Charlie Munger. You look at the problem from the opposite side: instead of searching for the path to success, you find the mistakes and traps that block it, and avoid them. Most people quit because of exactly those traps; you'll see them coming.",
      example: "Launching a product? Ask: 'How would I be sure to fail this launch?' No testing, no feedback, last-minute rush. Now do the opposite.",
      exampleTeen: "Want to prepare for a test? Ask: 'How would I be sure to fail it?' Cram the night before, skip sleep, skip practice problems. Now just do the opposite."
    }
  },
  {
    id: "unfair-3", source: "unfair", tags: ["habits"],
    ru: {
      title: "Дневник удачи",
      essence: "Удачу начинаешь видеть, когда записываешь её.",
      why: "Звучит несерьёзно, но работает: если никогда не замечать удачу, её как будто и нет. Записывая удачные случаи, ты тренируешь мозг замечать возможности, и их становится больше. Туда же можно записывать идеи, как устроить себе новую удачу.",
      example: "Вечером запиши одну удачу дня: неожиданный звонок клиента, полезное знакомство, хорошая новость. Через месяц увидишь, сколько возможностей проходило мимо.",
      exampleTeen: "Вечером запиши одну удачу дня: учитель похвалил, нашёл интересную книгу, друг позвал в новую игру. Через месяц удивишься, сколько их было."
    },
    en: {
      title: "A luck journal",
      essence: "You start seeing luck once you write it down.",
      why: "It sounds silly, but it works: if you never notice luck, it's as if there isn't any. Writing down lucky moments trains your brain to spot opportunities, and you start finding more of them. You can also jot down ideas for creating new luck.",
      example: "In the evening, write one lucky thing from the day: an unexpected client call, a useful contact, good news. In a month you'll see how many chances you used to miss.",
      exampleTeen: "In the evening, write one lucky thing from the day: a teacher's praise, finding a great book, a friend inviting you to a new game. In a month you'll be surprised how many there were."
    }
  },
  {
    id: "unfair-4", source: "unfair", tags: ["work","growth"],
    ru: {
      title: "Превосходи ожидания",
      essence: "Спроси: что от меня ждут и как сделать неожиданно лучше?",
      why: "Многие живут с убеждением, что жизнь должна быть трудной, и делают ровно то, чего от них ждут. Самое интересное начинается, когда ожидания превышены или выполнены так, как никто не ждал. Такой шаблон ломается, его замечают, и это открывает двери.",
      example: "Клиент ждёт отчёт к пятнице. Пришли его в четверг и добавь одну идею, которую он не просил, но точно оценит.",
      exampleTeen: "Попросили сделать доклад про вулканы. Все принесут слайды, а ты сделай модель вулкана, который «извергается» содой с уксусом. Это запомнят."
    },
    en: {
      title: "Smash expectations",
      essence: "Ask: what's expected of me, and how can I be unexpectedly better?",
      why: "Many people go through life assuming it's supposed to be hard, and do exactly what's expected. Things get interesting when expectations are exceeded, or met in a way no one saw coming. That breaks the pattern, people notice, and doors open.",
      example: "The client expects the report on Friday. Send it Thursday with one idea they didn't ask for but will clearly value.",
      exampleTeen: "You're asked to give a talk about volcanoes. Everyone will bring slides; you bring a model volcano that 'erupts' with baking soda and vinegar. People will remember it."
    }
  },
  {
    id: "unfair-5", source: "unfair", tags: ["focus","boundaries","productivity"],
    ru: {
      title: "Смело говори «нет»",
      essence: "Каждое «нет» — это громкое «да» тому, что важно.",
      why: "Вокруг столько привлекательных вариантов, и многие из них нас затягивают. Но соглашаясь на двенадцать дел, ты отказываешь немногим важным в своём внимании и времени. А когда отдаёшь больше внимания меньшему числу дел, ты их «подкармливаешь» и делаешь что-то по-настоящему выдающееся.",
      example: "Тебя зовут в три новых проекта сразу. Скажи «нет» двум, и у главного появится время стать по-настоящему сильным.",
      exampleTeen: "Тебя зовут в три кружка сразу, а больше всего хочешь играть на гитаре. Скажи «нет» двум, и у гитары появится время, чтобы стать настоящим умением."
    },
    en: {
      title: "Say no boldly",
      essence: "Every 'no' is a loud 'yes' to what matters.",
      why: "There are so many attractive options competing for attention, and many succeed in pulling us in. But when you say yes to twelve things, you say no to giving real time and attention to the few that matter. Give more attention to fewer things and you nourish them, and create something remarkable.",
      example: "You're invited onto three new projects at once. Say no to two, and the main one gets the time to become truly strong.",
      exampleTeen: "You're invited to three clubs at once, but what you most want is to play guitar. Say no to two, and the guitar gets the time to become a real skill."
    }
  },
  {
    id: "unfair-6", source: "unfair", tags: ["focus","productivity"],
    ru: {
      title: "Предельный фокус",
      essence: "Настоящий фокус — делать одно дело за раз и получать от этого удовольствие.",
      why: "Кажется, что для глубокой сосредоточенности нужны годы практики и сложные системы. Но «предельным» фокус кажется лишь потому, что сейчас он редкость. Мы сами всё усложняем. Выключи телефон и интернет и целиком погрузись в самое важное дело. Смелость быть простым и получать удовольствие — вот и весь секрет.",
      example: "Утром 90 минут на главную задачу: телефон в другой комнате, почта закрыта, одна вкладка. Потом заслуженный перерыв.",
      exampleTeen: "Садишься за проект: телефон в другую комнату, одна вкладка, таймер на 40 минут. Только одна задача, а потом заслуженный перерыв."
    },
    en: {
      title: "Extreme focus",
      essence: "True focus is doing one thing at a time, and enjoying it.",
      why: "It seems deep focus needs years of practice and clever systems. But focus only looks 'extreme' because it's rare these days. We complicate things ourselves. Turn off your phone and the internet and throw yourself fully into the most important task. Dare to be simple and to have fun: that's the whole secret.",
      example: "In the morning, 90 minutes on the main task: phone in another room, email closed, one tab. Then a well-earned break.",
      exampleTeen: "Sitting down to a project: phone in another room, one browser tab, a 40-minute timer. Just one task, then a well-earned break."
    }
  },
  {
    id: "unfair-7", source: "unfair", tags: ["work","relationships","leadership","communication"],
    ru: {
      title: "Научись убеждать",
      essence: "Мало сделать что-то ценное — нужно, чтобы об этом узнали.",
      why: "Ещё тяжелее, чем сделать что-то нужное людям, — не уметь донести это до них. Убеждение — это умение сделать так, чтобы тебя слушали, читали и выбирали. Многие его избегают, потому что путают с манипуляцией. Но честное убеждение — это просто ясно показать, чем твоя вещь полезна людям.",
      example: "Сделал полезный продукт, а продажи стоят. Вместо «посмотрите, что у нас есть» покажи клиенту, какую его проблему это решает, в одном предложении.",
      exampleTeen: "Сделал классную игру, а друзья не хотят пробовать. Вместо «ну поиграйте» покажи 20 секунд самого интересного момента и скажи, чем она отличается от других."
    },
    en: {
      title: "Learn to persuade",
      essence: "Making something valuable isn't enough: people need to hear about it.",
      why: "Harder than making something people need is not knowing how to get it to them. Persuasion is getting people to listen, read and choose you. Many avoid it because they confuse it with manipulation. But honest persuasion simply means clearly showing how your thing helps people.",
      example: "You built a useful product but sales are flat. Instead of 'look what we have', tell the customer in one sentence which of their problems it solves.",
      exampleTeen: "You made a cool game, but friends won't try it. Instead of 'just play it', show them the best 20 seconds and say what makes it different."
    }
  },
  {
    id: "unfair-8", source: "unfair", tags: ["mindset","emotions"],
    ru: {
      title: "Ищи решение в каждой проблеме",
      essence: "Умение быстро подниматься после неудачи — один из самых недооценённых навыков.",
      why: "Автор называет это быть «алхимиком решений»: каждая трещина на дороге — дверь куда-то ещё. Дело в настрое: замечать свои трудности и с любопытством искать в них выход. Так ты становишься устойчивее большинства, а проблемы перестают выглядеть просто проблемами.",
      example: "Крупный клиент ушёл. Вместо «всё пропало» спроси: «Что это говорит о продукте и кого из похожих клиентов я могу привлечь?»",
      exampleTeen: "На футболе тебя не взяли в основной состав. Вместо «я неудачник» подумай: что тренер хочет увидеть и как мне это натренировать к следующей игре?"
    },
    en: {
      title: "Find the solution in every problem",
      essence: "Bouncing back quickly after a setback is one of the most underrated skills.",
      why: "The author calls it being a 'solutions alchemist': every crack in the road is a doorway somewhere. It's a mindset: notice your challenges and look for a way through them with curiosity. That makes you more resilient than most, and problems stop looking like just problems.",
      example: "A big client left. Instead of 'it's all over', ask: 'What does this tell me about the product, and which similar clients can I win?'",
      exampleTeen: "You didn't make the starting team in football. Instead of 'I'm a loser', think: what does the coach want to see, and how can I train it before the next game?"
    }
  },
  {
    id: "unfair-9", source: "unfair", tags: ["growth","work","habits"],
    ru: {
      title: "Скрещивай идеи",
      essence: "Новое часто рождается на стыке двух идей, которые раньше не встречались.",
      why: "Одна идея сама по себе мало что меняет. Но если столкнуть две, может получиться гибрид, которого раньше ни у кого не было. Настоящие изобретатели постоянно соединяют то, что на первый взгляд не связано. Писатель Джеймс Алтучер каждый день записывает десять идей и даёт им «сталкиваться» друг с другом.",
      example: "Работаешь в логистике и увлекаешься играми? Соедини: геймификация для водителей. Лучшие идеи часто рождаются на стыке двух твоих миров.",
      exampleTeen: "Любишь динозавров и программирование? Соедини: сделай викторину про динозавров для друзей. Записывай каждый день по несколько идей и ищи пары."
    },
    en: {
      title: "Cross-breed your ideas",
      essence: "Something new is often born where two unrelated ideas meet.",
      why: "One idea on its own changes little. But collide two and you may get a hybrid nobody had before. Real innovators keep combining things that seem unrelated. Writer James Altucher writes down ten ideas every day and lets them bump into each other.",
      example: "Work in logistics and love games? Combine them: gamification for drivers. The best ideas often come where your two worlds meet.",
      exampleTeen: "Love dinosaurs and coding? Combine them: make a dinosaur quiz for your friends. Write down a few ideas every day and look for pairs."
    }
  },
  {
    id: "excitement-1", source: "excitement", tags: ["energy","money"],
    ru: {
      title: "Бюджет на приключения",
      essence: "Откладывай немного каждый месяц именно на то, чего ещё никогда не делал.",
      why: "Скука часто приходит не от отсутствия событий, а от того, что дни похожи друг на друга: та же дорога, те же места, те же разговоры. Мозг перестаёт замечать повторяющееся, и время начинает лететь незаметно — потом недели и не вспомнить. Новый опыт будто растягивает время: дни с чем-то впервые запоминаются ярче. Фонд приключений превращает «когда-нибудь попробую» в обязательство: деньги отложены именно на новое, и их нужно потратить. Сумма может быть маленькой — важна регулярность и правило «то, чего я никогда не делал».",
      example: "Откладывай 50 евро в месяц на новое: курс гончарного дела, скалодром, поездка в город, где ещё не был. Главное — потратить, а не копить «на потом».",
      exampleTeen: "Договорись с семьёй: раз в месяц 20 евро на то, чего никто из вас ещё не пробовал. В этом месяце — скалодром, в следующем — мастер-класс по суши."
    },
    en: {
      title: "An adventure fund",
      essence: "Set aside a little each month for something you've never done before.",
      why: "Boredom often comes not from a lack of events but from days being alike: the same route, the same places, the same conversations. The brain stops noticing the repetitive, and time starts flying unnoticed — whole weeks you can't recall afterwards. New experiences seem to stretch time: days with a first in them are remembered more vividly. An adventure fund turns 'I'll try it someday' into a commitment: the money is set aside for something new and has to be spent. The amount can be small — what matters is regularity and the rule 'something I've never done'.",
      example: "Put aside 50 euros a month for something new: a pottery class, climbing, a trip to a town you've never visited. The point is to spend it, not save it 'for someday'.",
      exampleTeen: "Agree with your family: once a month, 20 euros for something none of you has tried. This month climbing, next month a sushi class."
    }
  },
  {
    id: "excitement-2", source: "excitement", tags: ["growth","habits","self-worth"],
    ru: {
      title: "Одно трудное дело в день",
      essence: "Небольшой ежедневный выход из зоны комфорта даёт непропорционально большую награду.",
      why: "Зона комфорта со временем сжимается: что не тренируешь, то становится страшнее, — неприятный звонок, новый вид спорта, разговор с незнакомцем. Одно трудное дело в день держит её открытой и потихоньку расширяет. «Трудное» каждый определяет сам: не подвиг, а то, что ты обычно откладываешь из-за страха или лени. Такие шаги часто дают больше, чем ожидаешь, и оставляют особое чувство — уважение к себе. Ловушка — выбирать трудное ради галочки, без пользы для жизни: смысл в том, чтобы шаг двигал тебя туда, куда тебе важно.",
      example: "Сегодня трудное — наконец позвонить клиенту, которому давно обещал. Завтра — выступить на встрече с идеей, которую откладывал.",
      exampleTeen: "Сегодня трудное — поднять руку на уроке и ответить, хотя страшно. Завтра — первым подойти поздороваться с новеньким в классе."
    },
    en: {
      title: "One hard thing a day",
      essence: "A small daily stretch out of your comfort zone brings an outsized reward.",
      why: "The comfort zone shrinks over time: what you don't practise becomes scarier — an awkward call, a new sport, talking to a stranger. One hard thing a day keeps it open and slowly widens it. Everyone defines 'hard' for themselves: not a heroic feat, but whatever you usually put off out of fear or laziness. Such steps often pay back more than you expect and leave a particular feeling — self-respect. The trap is picking something hard just to tick a box, with no use to your life: the point is that the step moves you where it matters to you.",
      example: "Today's hard thing: finally call the client you've been promising to call. Tomorrow: pitch the idea you've been putting off at the meeting.",
      exampleTeen: "Today's hard thing: raise your hand in class and answer, even though it's scary. Tomorrow: be the first to say hi to the new kid."
    }
  },
  {
    id: "excitement-3", source: "excitement", tags: ["habits","growth"],
    ru: {
      title: "Вызов на 30 дней",
      essence: "Выбери одно дело, которое точно сделает жизнь лучше, и делай его 30 дней подряд.",
      why: "Новую привычку трудно начать «навсегда»: слишком далеко и неясно, когда будет результат. Тридцать дней — понятный срок с финишем: начать легче, а сломать серию жалко. За месяц маленькое ежедневное действие успевает стать привычнее и показать первые плоды. После финиша можно честно решить: продолжать, менять или бросить. Ловушка — выбрать слишком много или слишком трудное: челлендж должен быть таким, чтобы его можно было сделать и в плохой день. И если пропустил — не начинай с нуля, просто продолжай со следующего дня.",
      example: "30 дней по 200 слов своей книги, или по пять сообщений полезным людям, или по 15 минут на инструменте. Отмечай каждый день в календаре.",
      exampleTeen: "30 дней по 10 минут на гитаре, или по странице книги на английском, или по одному письму другу. Отмечай крестиком каждый день на календаре."
    },
    en: {
      title: "A 30-day challenge",
      essence: "Pick one thing that will surely make life better and do it 30 days in a row.",
      why: "A new habit is hard to start 'forever': it's too far off, and it's unclear when results will come. Thirty days is a clear window with a finish line: easier to start, and a pity to break the streak. In a month a small daily action has time to feel more natural and show first results. After the finish you can honestly decide: continue, adjust or drop it. The trap is choosing too much or too hard: the challenge should be doable even on a bad day. And if you miss a day, don't restart from zero — just carry on from the next.",
      example: "30 days of 200 words of your book, or five messages to useful contacts, or 15 minutes on an instrument. Mark each day on a calendar.",
      exampleTeen: "30 days of 10 minutes on the guitar, or a page of an English book, or one message to a friend. Cross off each day on a calendar."
    }
  },
  {
    id: "excitement-4", source: "excitement", tags: ["relationships","love","energy","friendship"],
    ru: {
      title: "Неожиданная доброта раз в неделю",
      essence: "Скуке часто способствует то, что мы делаем жизнь только про себя.",
      why: "Скука и уныние часто растут, когда всё внимание крутится вокруг себя: моих проблем, моих желаний, моего настроения. Маленькая неожиданная доброта переключает фокус наружу — и это приятно не только другому. Помогая, мы чувствуем себя нужными, а неожиданность ломает привычный ход дня. Важно, чтобы доброта была без расчёта: не ради благодарности и не для того, чтобы потом напомнить. И она не обязана быть большой — записка, комплимент, помощь с сумками часто запоминаются дольше дорогих подарков.",
      example: "Напиши коллеге записку от руки со спасибо за помощь или оплати кофе тому, кто стоит за тобой в очереди.",
      exampleTeen: "Положи маме в сумку записку «Ты лучшая, хорошего дня!» или нарисуй открытку учительнице без повода."
    },
    en: {
      title: "Unexpected kindness once a week",
      essence: "We often get bored because we make life all about ourselves.",
      why: "Boredom and low mood often grow when all your attention circles around yourself: my problems, my wants, my mood. A small unexpected kindness turns the focus outward — and that feels good not only for the other person. Helping makes us feel needed, and the surprise breaks the usual flow of the day. It matters that the kindness has no agenda: not for thanks, and not to bring up later. And it needn't be big — a note, a compliment, help with someone's bags are often remembered longer than expensive gifts.",
      example: "Write a colleague a handwritten thank-you note, or pay for the coffee of the person behind you in line.",
      exampleTeen: "Slip a note into your mom's bag saying 'You're the best, have a great day!', or draw a card for your teacher for no reason."
    }
  },
  {
    id: "excitement-5", source: "excitement", tags: ["focus"],
    ru: {
      title: "Стань мастером в маленьком",
      essence: "Выбери то, о чём давно мечтал, и стань в этом по-настоящему хорош — хоть по 10 минут в день.",
      why: "У многих есть занятие, к которому давно тянет, но «нет времени» или «уже поздно начинать». Мастерство в маленькой вещи даёт то, чего не даёт рутина: чувство роста, которое видно своими глазами. Чтобы это поместилось в занятую жизнь, сузь задачу до предела: не «рисовать», а «скетчи кофейных чашек», не «готовить», а «идеальный омлет». Десять минут каждый день дают больше, чем пара часов раз в месяц: навык растёт от частоты. И мастерство в одном часто приносит уверенность, которая переносится на другое.",
      example: "Мало времени, но хочешь фотографировать? Научись идеально снимать портреты при окне. 10 минут в день, и через месяц будет заметный навык.",
      exampleTeen: "Хочешь рисовать, но времени мало? Научись идеально рисовать одного котика в разных позах. Через месяц у тебя будет настоящий навык."
    },
    en: {
      title: "Master a small thing",
      essence: "Pick something you've always secretly wanted and get truly good at it, even 10 minutes a day.",
      why: "Many people have something they've long been drawn to but 'have no time' or think it's 'too late to start'. Mastering a small thing gives what routine doesn't: a sense of growth you can see with your own eyes. To fit it into a busy life, narrow it down hard: not 'drawing' but 'sketches of coffee cups', not 'cooking' but 'the perfect omelette'. Ten minutes a day beats a couple of hours once a month: skill grows with frequency. And mastery in one thing often brings confidence that carries over to others.",
      example: "Little time but want to do photography? Learn to shoot great window-light portraits. 10 minutes a day, and in a month you'll see a real skill.",
      exampleTeen: "Want to draw but have little time? Learn to draw one cat perfectly in different poses. In a month you'll have a real skill."
    }
  },
  {
    id: "excitement-6", source: "excitement", tags: ["habits","energy","health"],
    ru: {
      title: "Замени, а не просто брось",
      essence: "Вместо того чтобы просто бороться с привычкой, которая крадёт силы, поставь на её место яркую противоположность.",
      why: "Привычка — это не просто действие, а способ закрыть какую-то потребность: снять напряжение, заполнить паузу, получить быстрое удовольствие. Если её просто убрать, потребность остаётся, а с ней и пустое место, которое быстро заполняется старым. Поэтому надёжнее не воевать, а заменить: найти новое занятие, которое закрывает ту же потребность и ещё и радует. Чем ярче замена, тем меньше места для старой привычки. И стоит заранее решить, когда именно ты будешь делать новое — в тот самый момент, когда раньше тянуло к старому.",
      example: "Вместо «перестать листать ленту вечером» — «каждый вечер 20 минут гитары или прогулка». Старой привычке просто не остаётся времени.",
      exampleTeen: "Вместо «не сидеть в телефоне перед сном» — «каждый вечер 15 минут собирать Лего-модель». Старой привычке просто не остаётся времени."
    },
    en: {
      title: "Replace, don't just quit",
      essence: "Instead of just fighting a habit that drains you, put a vivid opposite in its place.",
      why: "A habit isn't just an action — it's a way to meet some need: release tension, fill a gap, get quick pleasure. If you simply remove it, the need remains, and so does an empty spot that the old habit quickly fills again. So it's more reliable not to fight but to replace: find a new activity that meets the same need and is enjoyable too. The more vivid the replacement, the less room for the old habit. And decide in advance exactly when you'll do the new thing — at the very moment you used to reach for the old one.",
      example: "Instead of 'stop scrolling in the evening', try '20 minutes of guitar or a walk every evening'. The old habit simply runs out of time.",
      exampleTeen: "Instead of 'no phone before bed', try 'build a Lego model for 15 minutes every evening'. The old habit simply runs out of time."
    }
  },
  {
    id: "excitement-7", source: "excitement", tags: ["relationships","love","family"],
    ru: {
      title: "Заведи того, о ком заботиться",
      essence: "Иногда не хватает именно ответственности за кого-то живого.",
      why: "Иногда в жизни не хватает не развлечений, а ответственности за что-то живое. Растение, питомец, сад, младший, о ком заботишься, задают ритм: каждый день нужно что-то сделать, и от тебя правда что-то зависит. Это даёт чувство нужности, которое трудно получить иначе, и учит терпению — живое растёт в своём темпе. Важно честно оценить силы: живое существо — не способ развлечься на неделю, а обязательство. Начать можно с малого — с цветка на подоконнике — и посмотреть, как это меняет дни.",
      example: "Заведи растения на балконе или возьми собаку из приюта, если готов. Ежедневная забота наполняет дни смыслом и ритмом.",
      exampleTeen: "Посади фасоль в стаканчике на подоконнике: каждый день поливай и отмечай, на сколько сантиметров она выросла."
    },
    en: {
      title: "Get something to care for",
      essence: "Sometimes what's missing is responsibility for something alive.",
      why: "Sometimes what life lacks isn't entertainment but responsibility for something alive. A plant, a pet, a garden, a younger person you look after set a rhythm: every day something needs doing, and something genuinely depends on you. It brings a sense of being needed that's hard to get any other way, and teaches patience — living things grow at their own pace. Be honest about your capacity: a living creature isn't a week's distraction, it's a commitment. You can start small — a plant on the windowsill — and see how it changes your days.",
      example: "Start a balcony garden, or adopt a shelter dog if you're ready. Daily care fills your days with meaning and rhythm.",
      exampleTeen: "Plant a bean in a cup on the windowsill: water it every day and note how many centimeters it has grown."
    }
  },
  {
    id: "excitement-8", source: "excitement", tags: ["habits","productivity"],
    ru: {
      title: "Твои 3–5 главных привычек",
      essence: "Найди несколько ежедневных привычек, которые двигают тебя вперёд сильнее всего, и следи за ними.",
      why: "Привычек может быть десятки, но двигают вперёд обычно три–пять. Это ключевые привычки: они тянут за собой остальное. Тренировка улучшает сон, сон — настроение, ранний подъём даёт время на главное. Если найти свои, не нужно пытаться менять всё сразу — достаточно держать эти несколько, и многое подстроится само. Отслеживать их полезно, потому что память врёт: кажется, что делаешь каждый день, а на деле — через раз. Ловушка — набрать двадцать пунктов и сдаться через неделю; меньше, но каждый день, работает лучше.",
      example: "Например: час глубокой работы утром, тренировка, 20 минут чтения, сон до 23:00. Повесь список у рабочего места и отмечай каждый день.",
      exampleTeen: "Например: 20 минут чтения, прогулка, 10 минут английского, лечь до 22:00. Повесь список на холодильник и ставь галочки."
    },
    en: {
      title: "Your 3–5 key habits",
      essence: "Find the few daily habits that move you forward most, and track them.",
      why: "You might have dozens of habits, but usually three to five move you forward. These are keystone habits: they pull the rest along. Exercise improves sleep, sleep improves mood, getting up earlier gives time for what matters. Once you find yours, you don't need to change everything at once — keep these few, and much adjusts by itself. Tracking them helps because memory lies: it feels like you do it every day, while in fact it's every other. The trap is listing twenty items and giving up in a week; fewer, but daily, works better.",
      example: "For example: an hour of deep work in the morning, a workout, 20 minutes of reading, bed by 11 p.m. Pin the list by your desk and tick it daily.",
      exampleTeen: "For example: 20 minutes of reading, a walk, 10 minutes of English, bed by 10 p.m. Stick the list on the fridge and tick it off."
    }
  },
  {
    id: "hill-1", source: "hill", tags: ["growth","work","focus"],
    ru: {
      title: "Желание начинается с конкретной цели",
      essence: "«Хочу больше денег» ничего не запускает. «10 000 € за три месяца фриланса» — запускает.",
      why: "Наполеон Хилл писал, что всё богатство начинается с желания, но не мимолётного, а ясного и горячего. Психология целей это подтверждает: чёткая и трудная цель направляет внимание, даёт энергию и помогает не сдаться на препятствиях. Когда цель конкретна, мозг сам начинает строить план, отслеживать прогресс и расставлять приоритеты.",
      example: "Вместо «хочу зарабатывать больше» запиши: «К 1 марта три новых клиента по 1 000 € в месяц». Теперь понятно, что делать завтра утром.",
      exampleTeen: "Вместо «хочу лучше учиться» запиши: «К концу четверти исправить математику на 4». Сразу понятно, какие темы подтянуть на этой неделе."
    },
    en: {
      title: "Desire starts with a specific goal",
      essence: "'I want more money' sets nothing in motion. '€10,000 from freelancing in three months' does.",
      why: "Napoleon Hill wrote that all riches begin with desire: not a passing wish, but a clear, burning one. Goal-setting research agrees: a clear, challenging goal directs attention, energizes effort and helps you persist through obstacles. When the goal is concrete, your brain starts mapping a plan, tracking progress and setting priorities.",
      example: "Instead of 'I want to earn more', write: 'Three new clients at €1,000 a month by March 1.' Now you know what to do tomorrow morning.",
      exampleTeen: "Instead of 'I want better grades', write: 'Raise my math grade to a B by the end of the term.' You instantly know which topics to work on this week."
    }
  },
  {
    id: "hill-2", source: "hill", tags: ["self-worth"],
    ru: {
      title: "Вера в свои силы",
      essence: "Кто верит, что справится, чаще начинает, легче переживает неудачи и пробует снова.",
      why: "Хилл называл это верой, психологи — самоэффективностью: убеждённостью, что ты способен этого добиться. От неё зависит, какие цели человек ставит, сколько сил вкладывает и как реагирует на провалы. Сомневающийся откладывает и бросает, а уверенный встречает те же препятствия и проходит через них.",
      example: "Хочешь открыть своё дело, но сомневаешься? Начни с маленькой версии, которая точно получится, например одного платного заказа. Каждая маленькая победа укрепляет веру для следующего шага.",
      exampleTeen: "Боишься, что не потянешь сложный кружок по программированию? Реши сначала одну задачку попроще. Получилось — значит, можешь, и следующая уже не так пугает."
    },
    en: {
      title: "Believe you can",
      essence: "People who believe they'll manage start more often, take failure better and try again.",
      why: "Hill called it faith; psychologists call it self-efficacy: the belief that you're able to achieve something. It shapes which goals people set, how much effort they invest and how they respond to setbacks. Someone who doubts procrastinates and quits; someone who believes meets the same obstacles and pushes through.",
      example: "Want to start your own business but doubt yourself? Start with a small version that will surely work, like one paid job. Every small win builds belief for the next step.",
      exampleTeen: "Afraid you can't handle the advanced coding club? Solve one easier problem first. If it works, you can, and the next one is less scary."
    }
  },
  {
    id: "hill-3", source: "hill", tags: ["productivity","habits"],
    ru: {
      title: "Представь и запланируй «если — то»",
      essence: "Яркая картинка успеха плюс точный план «когда и что сделаю» превращают мечту в действие.",
      why: "Хилл советовал представлять себя уже добившимся цели. Психология добавляет к этому важную деталь: мысленная репетиция снижает тревогу и даёт уверенность, но работает по-настоящему вместе с намерением «если — то»: когда, где и как именно ты будешь действовать. Чем ярче картинка и чем точнее связь с действием, тем вероятнее результат.",
      example: "Перед питчем представь, как спокойно отвечаешь на вопросы инвесторов. И добавь план: «Если проснулся в 7:00, то 30 минут шлифую выступление».",
      exampleTeen: "Перед выступлением на конкурсе представь, как уверенно выходишь на сцену. И план: «Если пришёл из школы, то 20 минут репетирую, а потом всё остальное»."
    },
    en: {
      title: "Picture it, then plan 'if-then'",
      essence: "A vivid picture of success plus a precise 'when and what I'll do' turns a dream into action.",
      why: "Hill told readers to picture themselves already successful. Psychology adds a key detail: mental rehearsal reduces anxiety and builds confidence, but it really works when paired with an 'if-then' intention: when, where and how exactly you'll act. The more vivid the picture and the tighter its link to action, the likelier the result.",
      example: "Before a pitch, picture yourself calmly handling investors' questions. Then add a plan: 'If I wake up at 7, then I spend 30 minutes polishing the pitch.'",
      exampleTeen: "Before a competition, picture yourself walking on stage with confidence. Then the plan: 'If I'm home from school, then I rehearse for 20 minutes before anything else.'"
    }
  },
  {
    id: "hill-4", source: "hill", tags: ["work","focus"],
    ru: {
      title: "Глубокое знание сильнее общего",
      essence: "Платят не за то, что ты знаешь понемногу обо всём, а за суждение в своей области.",
      why: "Хилл ставил специальные знания выше общей эрудиции, и сегодня это ещё вернее. Исследования осознанной практики показывают: мастерство строится сосредоточенным трудом в одной области, а не случайным чтением обо всём. Со временем тебе платят уже не только за работу, а за твои решения и ценность твоей экспертизы.",
      example: "Вместо курсов «обо всём понемногу» выбери одно: например, продажи в B2B. Разбей навык на части, практикуйся и проси обратную связь.",
      exampleTeen: "Вместо того чтобы каждую неделю бросаться на новое увлечение, выбери одно, например монтаж видео, и за полгода стань в нём лучшим в классе."
    },
    en: {
      title: "Deep knowledge beats general knowledge",
      essence: "You get paid not for knowing a little about everything, but for judgment in your field.",
      why: "Hill put specialized knowledge above general learning, and it's even truer today. Research on deliberate practice shows mastery comes from focused effort in one domain, not casual reading about everything. Over time you're paid not just for your work but for your decisions and the value of your expertise.",
      example: "Instead of 'a bit of everything' courses, pick one area, like B2B sales. Break the skill into parts, practice, and ask for feedback.",
      exampleTeen: "Instead of jumping to a new hobby every week, pick one, like video editing, and in six months become the best in your class at it."
    }
  },
  {
    id: "hill-5", source: "hill", tags: ["growth","habits"],
    ru: {
      title: "Упорство — это не повторение, а настройка",
      essence: "Упорство — значит продолжать, но каждый раз меняя что-то по итогам неудачи.",
      why: "Хилл называл упорство секретным ингредиентом любого успеха, а психолог Анджела Дакворт позже описала то же как «твёрдость характера»: страсть и настойчивость на длинной дистанции. При равных способностях именно она часто решает исход. Но упорство — это не делать одно и то же снова и снова, а учиться, подстраиваться и продолжать, даже когда прогресс медленный.",
      example: "Отправил 30 писем клиентам — тишина. Не шли ещё 30 таких же: перепиши первую строку, смени сегмент и отправь новую партию.",
      exampleTeen: "Трюк на скейте не получается неделю. Вместо тех же попыток посмотри видео, попроси друга снять тебя и найди, что именно ломает приземление."
    },
    en: {
      title: "Persistence means adjusting, not repeating",
      essence: "Persistence is carrying on, but changing something after each setback.",
      why: "Hill called persistence the secret ingredient of every success; psychologist Angela Duckworth later described it as grit: passion and perseverance over the long haul. With equal talent, grit often makes the difference. But persistence isn't doing the same thing over and over: it's learning, adapting and continuing even when progress is slow.",
      example: "You sent 30 emails to prospects and heard nothing. Don't send 30 more of the same: rewrite the opening line, change the audience, try a new batch.",
      exampleTeen: "A skateboard trick hasn't worked for a week. Instead of the same tries, watch a video, have a friend film you, and find what's breaking the landing."
    }
  },
  {
    id: "hill-6", source: "hill", tags: ["relationships","work","leadership"],
    ru: {
      title: "Найди свой «мастермайнд»",
      essence: "Успех — дело коллективное: окружи себя целеустремлёнными людьми, которые помогают друг другу.",
      why: "Хилл называл такой круг «мастермайндом»: группа умных и мотивированных людей усиливает каждого. Сегодня это объясняют обучением у сверстников и общей ответственностью. Знаменитый пример — «мафия PayPal»: бывшие сотрудники PayPal потом создали или поддержали Tesla, LinkedIn, YouTube и другие компании, продолжая делиться идеями и помогать друг другу.",
      example: "Собери 3–4 знакомых предпринимателей на ежемесячный созвон: каждый рассказывает о главной задаче, остальные дают советы и контакты.",
      exampleTeen: "Договорись с двумя друзьями, которые тоже что-то делают (музыку, игры, спорт), раз в неделю показывать друг другу прогресс и подсказывать."
    },
    en: {
      title: "Find your mastermind",
      essence: "Success is social: surround yourself with driven people who help each other.",
      why: "Hill called such a circle a 'mastermind': a group of smart, motivated people amplifies everyone in it. Today we explain it with peer learning and shared accountability. The famous example is the 'PayPal Mafia': former PayPal people went on to build or back Tesla, LinkedIn, YouTube and more, sharing ideas and helping each other for years.",
      example: "Gather 3–4 founders you know for a monthly call: each shares their main challenge, the others give advice and contacts.",
      exampleTeen: "Agree with two friends who also make something (music, games, sport) to show each other your progress once a week and give tips."
    }
  },
  {
    id: "hill-7", source: "hill", tags: ["productivity","work","leadership"],
    ru: {
      title: "Решай быстро и твёрдо",
      essence: "Нерешительность — это тоже решение, только обычно худшее.",
      why: "Хилл предостерегал от нерешительности. Современные исследования показывают: люди, которые верят, что влияют на свою жизнь, проявляют больше инициативы и дольше не сдаются, а те, кто считает всё делом случая, откладывают выбор. Нерешительность часто растёт из страха, перфекционизма или лишних раздумий. Помогают простые системы: личный дедлайн, сужение вариантов и доверие к чутью в мелочах.",
      example: "Выбираешь между двумя поставщиками неделю? Поставь себе дедлайн до пятницы, сравни по трём критериям и реши. Ошибку потом можно исправить, упущенное время — нет.",
      exampleTeen: "Не можешь выбрать тему проекта? Дай себе до вечера, оставь две темы и подбрось монетку. Если результат расстроил, значит, ты уже знаешь, чего хотел."
    },
    en: {
      title: "Decide quickly and firmly",
      essence: "Indecision is also a decision, usually the worst one.",
      why: "Hill warned against indecision. Modern research shows that people who believe they shape their own lives take more initiative and persist longer, while those who see outcomes as luck tend to delay choices. Indecision often grows from fear, perfectionism or overthinking. Simple systems help: a personal deadline, fewer options, and trusting your gut on small things.",
      example: "Spent a week choosing between two suppliers? Set a Friday deadline, compare them on three criteria, and decide. A mistake can be fixed later; lost time can't.",
      exampleTeen: "Can't pick a project topic? Give yourself until tonight, narrow it to two and flip a coin. If the result disappoints you, you already know what you wanted."
    }
  },
  {
    id: "hill-8", source: "hill", tags: ["mindset","focus","energy"],
    ru: {
      title: "Дай задаче отлежаться",
      essence: "Хорошо поработав над проблемой, отойди: мозг продолжит решать её сам.",
      why: "Хилл считал подсознание тайным помощником. Психологи называют это инкубацией: после сосредоточенной работы мозг не выключается и продолжает связывать идеи в фоне. Поэтому лучшие мысли приходят в душе или на прогулке. Работает это, только если сначала ты честно погрузился в задачу и собрал информацию.",
      example: "Застрял на стратегии запуска? Выпиши всё, что знаешь, а потом иди гулять без телефона. Часто решение приходит по дороге.",
      exampleTeen: "Не решается сложная задача по физике? Разбери её как следует, а потом отвлекись на тренировку. Вечером взгляни свежим взглядом."
    },
    en: {
      title: "Let the problem simmer",
      essence: "After working hard on a problem, step away: your brain keeps solving it on its own.",
      why: "Hill saw the subconscious as a hidden partner. Psychologists call it incubation: after focused work, the brain doesn't switch off but keeps connecting ideas in the background. That's why your best ideas come in the shower or on a walk. It only works if you first truly dug into the problem and gathered the facts.",
      example: "Stuck on a launch strategy? Write down everything you know, then go for a walk without your phone. The answer often arrives on the way.",
      exampleTeen: "Stuck on a hard physics problem? Work through it properly, then switch to sports practice. Look again in the evening with fresh eyes."
    }
  },
  {
    id: "hill-9", source: "hill", tags: ["emotions","energy","habits"],
    ru: {
      title: "Направляй сильные эмоции в дело",
      essence: "Злость, досаду и азарт можно не подавлять, а превращать в топливо.",
      why: "Психологи называют это сублимацией: сырую эмоциональную энергию направляешь во что-то полезное. Речь не о подавлении чувств, а о том, чтобы их сила строила тебя, а не разрушала. Успешные люди часто выстраивают привычки, которые помогают так перенаправлять импульсы в постоянные действия.",
      example: "Разозлился после тяжёлого разговора с клиентом? Вместо гневного письма иди в спортзал или выложи эту энергию в доработку предложения.",
      exampleTeen: "Обидно, что проиграли матч? Вместо того чтобы срываться на близких, выйди потренировать удар — злость уйдёт в дело."
    },
    en: {
      title: "Channel strong emotions into action",
      essence: "Anger, frustration and excitement don't have to be suppressed: they can become fuel.",
      why: "Psychologists call it sublimation: taking raw emotional energy and channeling it into something useful. It isn't about suppressing feelings, but about letting their force build you up rather than tear you down. High performers often build routines that help redirect such impulses into steady action.",
      example: "Furious after a tough call with a client? Instead of an angry email, go to the gym, or pour that energy into improving the proposal.",
      exampleTeen: "Upset your team lost? Instead of snapping at your family, go practice your shots: the anger goes into something useful."
    }
  },
  {
    id: "hill-10", source: "hill", tags: ["emotions"],
    ru: {
      title: "Страх — главный саботажник",
      essence: "Чаще всего нас останавливает не трудность цели, а страх провала, бедности или критики.",
      why: "Хилл считал страх главной причиной, по которой люди не идут к целям, и психология это подтверждает. Мы избегаем дискомфорта, даже когда награда велика, а искажённые мысли раздувают страх: рисуем худший исход или считаем, что одна неудача — это полный провал. В итоге убеждаем себя в поражении ещё до попытки.",
      example: "Боишься уйти с изматывающей работы во фриланс? Спроси себя: какой реальный худший исход и что я сделаю, если он случится? Обычно ответ куда спокойнее страха.",
      exampleTeen: "Не идёшь на пробы в команду, потому что «точно не возьмут»? Это мысль-катастрофа. Худший исход — не взяли, но ты узнал, что тренировать."
    },
    en: {
      title: "Fear is the great saboteur",
      essence: "What stops us most often isn't the goal's difficulty but fear of failure, poverty or criticism.",
      why: "Hill saw fear as the main reason people don't pursue their goals, and psychology agrees. We avoid discomfort even when the reward is big, and distorted thinking inflates the fear: we picture the worst outcome or treat one failure as total failure. In the end we talk ourselves out of it before we even try.",
      example: "Afraid to leave a draining job for freelancing? Ask: what's the realistic worst case, and what would I do if it happened? The answer is usually far calmer than the fear.",
      exampleTeen: "Skipping team tryouts because 'they'll never pick me'? That's catastrophizing. The worst case: you don't make it, but you learn what to train."
    }
  },
  {
    id: "happy7-1", source: "happy7", tags: ["emotions","habits"],
    ru: {
      title: "Благодарность — в деталях",
      essence: "Каждый вечер запиши три конкретные вещи, за которые благодарен.",
      why: "По умолчанию мозг ищет, чего не хватает и что может пойти не так, — это помогало выжить, но мешает радоваться. Благодарность — тренировка внимания в обратную сторону: если каждый вечер искать хорошее, мозг начинает замечать его и днём. Работает именно конкретика: «благодарен за семью» быстро превращается в формулу, а «дочь сама предложила помочь с ужином» возвращает тебя в момент и чувство. Благодарность не значит закрывать глаза на трудное или притворяться, что всё прекрасно: можно видеть проблемы и при этом не терять из виду хорошее.",
      example: "Вместо «спасибо за работу» запиши: «коллега сам предложил помочь с отчётом, и я ушёл домой вовремя».",
      exampleTeen: "Не «у меня есть друзья», а «Миша поделился зарядкой, когда телефон садился перед тренировкой»."
    },
    en: {
      title: "Gratitude lives in the details",
      essence: "Every evening, write down three specific things you're grateful for.",
      why: "By default the brain looks for what's missing and what could go wrong — that helped people survive, but it gets in the way of joy. Gratitude trains attention in the other direction: look for the good every evening, and the brain starts noticing it during the day too. Specifics are what make it work: 'grateful for my family' quickly turns into a formula, while 'my daughter offered to help with dinner' brings back the moment and the feeling. Gratitude doesn't mean ignoring what's hard or pretending everything's great: you can see problems and still keep the good in view.",
      example: "Instead of 'grateful for my job', write: 'a colleague offered to help with the report, and I got home on time.'",
      exampleTeen: "Not 'I have friends', but 'Max lent me his charger when my phone was dying before practice.'"
    }
  },
  {
    id: "happy7-2", source: "happy7", tags: ["relationships","energy","boundaries"],
    ru: {
      title: "Легче или тяжелее?",
      essence: "После встречи с человеком спроси себя: мне стало легче или тяжелее?",
      why: "Настроение заразительно: мы перенимаем у близких людей тон, темп и взгляд на мир, сами того не замечая. Если большую часть времени проводить с теми, кто жалуется и осуждает, мир начинает казаться серее, а собственные силы — меньше. Простой вопрос после встречи — «мне легче или тяжелее?» — помогает увидеть то, что обычно ускользает. Это не повод бросать людей в трудный период: поддержать друга в беде важно, и после этого может быть тяжело. Речь о постоянном фоне — с кем ты проводишь больше всего времени и как ты себя после этого чувствуешь.",
      example: "Заметил, что после обедов с одной компанией весь день раздражён? Иногда обедай с теми, после кого хочется работать.",
      exampleTeen: "Если после переписки в одном чате всегда портится настроение, проводи больше времени с теми, с кем смеёшься."
    },
    en: {
      title: "Lighter or heavier?",
      essence: "After time with someone, ask yourself: do I feel lighter or heavier?",
      why: "Mood is contagious: we pick up the tone, pace and outlook of people close to us without noticing. Spend most of your time with people who complain and judge, and the world starts to look greyer and your own strength smaller. A simple question after time together — 'do I feel lighter or heavier?' — helps you see what usually slips past. It's no reason to drop people going through a hard time: supporting a friend in trouble matters, and it can be heavy afterwards. This is about the steady background — who you spend the most time with and how you feel after.",
      example: "Notice you're irritated all afternoon after lunch with one group? Sometimes eat with the people who leave you wanting to work.",
      exampleTeen: "If one group chat always sours your mood, spend more time with the friends you laugh with."
    }
  },
  {
    id: "happy7-3", source: "happy7", tags: ["health","energy","self-worth"],
    ru: {
      title: "Дружи с телом, а не воюй",
      essence: "Спрашивай не «как себя исправить?», а «как сегодня позаботиться о теле?».",
      why: "Когда тело — проект, который надо исправить, забота превращается в войну: тренировка становится наказанием, еда — поводом для вины, зеркало — экзаменом. Такая война изматывает и редко длится долго. Если относиться к телу как к партнёру, вопрос меняется: не «что со мной не так?», а «что поможет мне сегодня чувствовать себя лучше?» Тогда движение, сон и еда выбираются из заботы, и их проще держать. Не нужен идеальный режим: один добрый выбор в день — прогулка, стакан воды, лечь пораньше — со временем складывается в большую разницу.",
      example: "Вместо часа в зале «в наказание» за выходные просто выйди на прогулку в обед и выпей стакан воды перед кофе.",
      exampleTeen: "Не надо «идеального плана тренировок»: сегодня хватит растяжки перед сном или пройтись до школы пешком."
    },
    en: {
      title: "Partner with your body",
      essence: "Ask not 'how do I fix myself?' but 'how can I be kind to my body today?'",
      why: "When your body is a project to fix, self-care turns into a war: exercise becomes punishment, food a source of guilt, the mirror an exam. That war is exhausting and rarely lasts. If you treat your body as a partner, the question changes: not 'what's wrong with me?' but 'what would help me feel better today?' Then movement, sleep and food are chosen out of care, and they're easier to keep up. You don't need a perfect routine: one kind choice a day — a walk, a glass of water, an earlier night — adds up to a big difference over time.",
      example: "Instead of an hour at the gym as 'punishment' for the weekend, take a walk at lunch and drink a glass of water before coffee.",
      exampleTeen: "Skip the 'perfect workout plan': today a stretch before bed or walking to school is enough."
    }
  },
  {
    id: "happy7-4", source: "happy7", tags: ["emotions","focus","time"],
    ru: {
      title: "Хватит жить в «когда-нибудь»",
      essence: "«Буду счастлив, когда…» никогда не кончается: после каждого «когда» появляется новое.",
      why: "«Буду счастлив, когда…» — получу повышение, перееду, куплю — звучит как план, а работает как беговая дорожка. Мозг быстро привыкает к любому достижению, и через пару недель новое становится нормой, а счастье отодвигается к следующему «когда». Так можно прожить годы, ни разу не дойдя до радости. Это не значит отказаться от целей: стремиться к лучшему нормально. Но радость не стоит откладывать до финиша — она прячется в обычных моментах сейчас, если их замечать: вкус кофе, разговор, свет в окне. Цели — направление, а не условие, чтобы жить.",
      example: "Моешь посуду или гуляешь с собакой? Остановись на минуту: запахи, звуки, ощущения. Это и есть твоя жизнь, а не пауза перед ней.",
      exampleTeen: "«Вот закончу школу — тогда заживу» — ловушка. Обед с друзьями или игра на поле — это уже жизнь, а не разминка перед ней."
    },
    en: {
      title: "Stop living in 'someday'",
      essence: "'I'll be happy when…' never ends: every 'when' is followed by another.",
      why: "'I'll be happy when…' — I get promoted, move, buy it — sounds like a plan but works like a treadmill. The brain gets used to any achievement quickly, and within a couple of weeks the new thing is normal and happiness moves on to the next 'when'. You can spend years like that without ever reaching joy. It doesn't mean giving up goals: wanting better is fine. But joy shouldn't wait for the finish line — it's hidden in ordinary moments now, if you notice them: the taste of coffee, a conversation, light in the window. Goals are a direction, not a condition for living.",
      example: "Washing dishes or walking the dog? Pause for a minute: smells, sounds, textures. This is your life, not a pause before it.",
      exampleTeen: "'Once I finish school, then life starts' is a trap. Lunch with friends or a game on the field already is life, not a warm-up."
    }
  },
  {
    id: "happy7-5", source: "happy7", tags: ["spirit","relationships"],
    ru: {
      title: "Ищи смысл, а не только удовольствие",
      essence: "Самые счастливые люди гонятся не за счастьем, а за смыслом.",
      why: "Удовольствие и смысл — разные вещи. Удовольствие яркое, но короткое: закончился фильм, съеден десерт — и всё. Смысл часто неудобен в моменте: помочь другу с переездом, посидеть с больным родственником, довести трудное дело. Но после остаётся то, чего не даёт удовольствие: чувство, что ты нужен и что твоё время пошло на что-то важное. Люди, которые ищут только удовольствие, быстрее пресыщаются и скучают. Не нужно великой миссии — смысл живёт в вопросе «чей день я могу сделать немного лучше?» и в делах, которые связывают тебя с другими.",
      example: "Напиши коротко «спасибо» человеку, который тебе когда-то помог, или позвони другу, которому давно собирался.",
      exampleTeen: "Помоги младшему разобраться с задачей или поддержи друга после проигрыша — это заряжает сильнее, чем ещё час в телефоне."
    },
    en: {
      title: "Chase meaning, not just pleasure",
      essence: "The happiest people aren't chasing happiness. They're chasing meaning.",
      why: "Pleasure and meaning are different things. Pleasure is bright but brief: the film ends, the dessert's eaten — that's it. Meaning is often inconvenient in the moment: helping a friend move, sitting with a sick relative, finishing something hard. But afterwards there's what pleasure doesn't leave: a sense that you're needed and your time went into something that matters. People who chase only pleasure get jaded and bored faster. No grand mission required — meaning lives in the question 'whose day can I make a little better?' and in things that connect you to others.",
      example: "Send a short thank-you to someone who once helped you, or call the friend you've been meaning to check on.",
      exampleTeen: "Help a younger kid with homework or back up a friend after a loss — it recharges you more than another hour on your phone."
    }
  },
  {
    id: "happy7-6", source: "happy7", tags: ["habits","emotions","energy"],
    ru: {
      title: "Маленькие ритуалы радости",
      essence: "Заведи один ежедневный ритуал радости и защищай его, даже если это 10 минут.",
      why: "Счастье меньше живёт в праздниках и отпусках, чем кажется: они редки, и к ним быстро привыкаешь. Гораздо больше даёт маленькое, но повторяемое — утренний кофе без телефона, прогулка на закате, вечерний звонок маме. Ритуал отличается от привычки намерением: ты не просто делаешь, а проживаешь это целиком, не торопясь и не совмещая с другим. Такие моменты становятся опорой в трудные дни, потому что они твои при любых обстоятельствах. Ритуал важно защищать — иначе его первым съедают срочные дела, хотя он нужен именно тогда.",
      example: "Пять минут утреннего кофе без телефона и новостей, вечерняя прогулка на закате или воскресный звонок маме.",
      exampleTeen: "Любимая песня на полную громкость перед школой, десять минут рисования вечером или прогулка с собакой без наушников."
    },
    en: {
      title: "Small joy rituals",
      essence: "Start one daily joy ritual and defend it, even if it's just 10 minutes.",
      why: "Happiness lives less in holidays and trips than it seems: they're rare, and you get used to them fast. Much more comes from small, repeated things — morning coffee without the phone, a sunset walk, an evening call to mum. A ritual differs from a habit by intention: you don't just do it, you live it fully, without rushing or multitasking. Such moments become an anchor on hard days, because they're yours whatever happens. A ritual needs protecting — otherwise urgent tasks eat it first, though that's exactly when you need it.",
      example: "Five minutes of morning coffee with no phone or news, a sunset walk, or a Sunday call with your mom.",
      exampleTeen: "Your favorite song at full volume before school, ten minutes of drawing in the evening, or walking the dog without earbuds."
    }
  },
  {
    id: "surrender-1", source: "surrender", tags: ["spirit"],
    ru: {
      title: "Не нужно знать весь путь",
      essence: "Двигайся без гарантий: иди туда, что даёт силы, и отступай от того, что их забирает.",
      why: "Ожидание полной ясности часто превращается в стояние на месте: гарантий, что всё получится, не бывает. Многие развилки становятся понятны только задним числом. Поэтому вместо идеального плана можно сделать следующий шаг и прислушиваться, что заряжает, а что выматывает, даже если на бумаге оно выглядит «умно».",
      example: "Не знаешь, куда приведёт новый проект? Не жди готового плана на год: сделай первый маленький шаг и посмотри, хочется ли продолжать.",
      exampleTeen: "Не уверен, твоё ли это — робототехника или театр? Не надо решать навсегда: сходи на пару занятий и заметь, после чего хочется ещё."
    },
    en: {
      title: "You don't need the whole map",
      essence: "Move without guarantees: go toward what energizes you and step back from what drains you.",
      why: "Waiting for full clarity often turns into standing still: there's never a guarantee it will all work out. Many crossroads only make sense in hindsight. So instead of a perfect plan, take the next step and notice what gives you energy and what wears you out, even if it looks 'smart' on paper.",
      example: "Not sure where a new project will lead? Don't wait for a year-long plan: take one small step and see whether you want to keep going.",
      exampleTeen: "Not sure if robotics or drama is your thing? You don't have to decide forever: go to a couple of sessions and notice which one makes you want more."
    }
  },
  {
    id: "surrender-2", source: "surrender", tags: ["self-worth","relationships"],
    ru: {
      title: "Быть настоящим, а не идеальным",
      essence: "Погоня за идеальной версией себя может стать формой самоотвержения.",
      why: "Образ себя «всегда спокойного, продуктивного и собранного» превращает жизнь в бесконечный кастинг: ты не живёшь, а прослушиваешься. Когда перестаёшь играть роль и разрешаешь себе неидеальные дни и честные эмоции, люди обычно становятся ближе, а не дальше. Связь строится на настоящем, а не на витрине.",
      example: "Вместо «у меня всё под контролем» скажи коллеге или партнёру честно: «эта неделя тяжёлая, я не успеваю». Часто именно после этого приходит помощь.",
      exampleTeen: "Не обязательно выкладывать только удачные фото и делать вид, что всё классно. Друзья сближаются, когда можно сказать: «Сегодня плохой день»."
    },
    en: {
      title: "Be real, not ideal",
      essence: "Chasing the ideal version of yourself can become a form of self-rejection.",
      why: "An image of yourself as 'always calm, productive and in control' turns life into an endless audition: you're performing instead of living. When you stop playing a role and allow yourself imperfect days and honest emotions, people usually come closer, not further away. Connection is built on what's real, not on a shop window.",
      example: "Instead of 'I've got it all under control', tell a colleague or your partner honestly: 'this week is hard, I'm falling behind.' Help often comes right after that.",
      exampleTeen: "You don't have to post only your best photos and pretend everything's great. Friends get closer when you can say: 'Today's a bad day.'"
    }
  },
  {
    id: "surrender-3", source: "surrender", tags: ["self-worth","emotions"],
    ru: {
      title: "Не нужно страдать, чтобы заслужить хорошее",
      essence: "Хорошее не обязано доставаться через боль: перестань романтизировать борьбу.",
      why: "Многие верят, что право на радость надо выстрадать, и потому не доверяют тому, что даётся легко. Из-за этого мы усложняем простое, отказываемся от помощи и чувствуем вину за отдых. Усилия важны, но страдание само по себе не делает тебя достойнее — иногда хорошее можно просто принять.",
      example: "Проект пошёл легко, и клиент доволен? Не ищи подвох и не придумывай лишней работы «для честности» — порадуйся и возьми выходной.",
      exampleTeen: "Контрольная далась легко — это не значит, что ты «недостаточно старался». Порадуйся результату, а не ругай себя за то, что не мучился."
    },
    en: {
      title: "You don't have to suffer to deserve good things",
      essence: "Good things don't have to come through pain: stop glamorizing struggle.",
      why: "Many of us believe joy has to be earned through suffering, so we distrust anything that comes easily. That makes us complicate simple things, turn down help and feel guilty about resting. Effort matters, but suffering by itself doesn't make you more deserving — sometimes you can simply accept what's good.",
      example: "A project went smoothly and the client is happy? Don't hunt for a catch or invent extra work 'to be fair' — enjoy it and take the day off.",
      exampleTeen: "A test felt easy? That doesn't mean you 'didn't try hard enough'. Enjoy the result instead of scolding yourself for not struggling."
    }
  },
  {
    id: "surrender-4", source: "surrender", tags: ["relationships","love","emotions"],
    ru: {
      title: "Не обязательно тащить всё одному",
      essence: "Те, кто тебя любит, хотят помогать. Позволь им.",
      why: "Гордость за то, что «мне никто не нужен», часто прикрывает страх, стыд и одиночество. Справляться самому — сила, но только до тех пор, пока это выбор, а не единственный вариант. Поддержка — такое же богатство, как деньги или успех, и принимать её тоже надо учиться.",
      example: "Завал на работе и дома? Попроси друга забрать ребёнка или коллегу взять часть задачи — и не извиняйся за это три раза.",
      exampleTeen: "Застрял с темой по математике или чем-то расстроен? Скажи родителям, другу или тренеру — им важно быть рядом, а не узнать обо всём потом."
    },
    en: {
      title: "You don't have to carry it all alone",
      essence: "The people who love you want to help. Let them.",
      why: "Pride in 'never needing anyone' often hides fear, shame and loneliness. Handling things yourself is a strength, but only while it's a choice and not your only option. Support is as much a form of abundance as money or success, and accepting it is a skill too.",
      example: "Swamped at work and at home? Ask a friend to pick up your kid or a colleague to take part of a task — and don't apologize three times.",
      exampleTeen: "Stuck on a math topic or upset about something? Tell a parent, a friend or a coach — they want to be there, not find out later."
    }
  },
  {
    id: "surrender-5", source: "surrender", tags: ["self-worth","time"],
    ru: {
      title: "Нет гонки, есть ритм",
      essence: "«Я отстаю» имеет смысл только в гонке. А у жизни нет общей дистанции, есть твой ритм.",
      why: "Мысль «к 30 у меня всё должно быть» превращает жизнь в забег по чужому расписанию: отстаёшь в карьере, в отношениях, в восстановлении. Но у каждого свой темп, и спешка заставляет проскакивать мимо того, что могло случиться вовремя. Перестань сверяться с воображаемым секундомером и прислушайся, какой темп нужен сейчас.",
      example: "Друзья уже купили квартиры и сменили по три должности? Это их дистанция. Спроси себя, какой следующий шаг правильный для тебя, а не для таблицы сравнений.",
      exampleTeen: "Одноклассник уже знает, кем будет, а ты нет? Ничего страшного: кто-то находит своё в 15, кто-то в 25. Ты не опоздал, ты в своём ритме."
    },
    en: {
      title: "There's no race, only rhythm",
      essence: "'I'm behind' only makes sense in a race. Life has no shared track, just your own rhythm.",
      why: "'By 30 I should have it all together' turns life into a race on someone else's schedule: behind on career, on love, on healing. But everyone moves at their own pace, and rushing makes you speed past things that would have come at the right time. Stop checking an imaginary stopwatch and listen for the pace you need now.",
      example: "Friends already bought apartments and changed jobs three times? That's their track. Ask which next step is right for you, not for a comparison chart.",
      exampleTeen: "A classmate already knows what they want to be and you don't? That's fine: some people find their thing at 15, some at 25. You're not late, you're in your own rhythm."
    }
  },
  {
    id: "surrender-6", source: "surrender", tags: ["relationships","love","boundaries"],
    ru: {
      title: "Непостоянство — не загадка",
      essence: "Не путай непостоянство с загадочностью, а холодность — с глубиной.",
      why: "Когда человек то появляется, то пропадает, легко придумать ему интересную историю и продолжать ждать. Но чаще всего непостоянство значит ровно то, чем выглядит: тебя не выбирают. Отпустить тех, кто готов строить с тобой разве что вторник, а не будущее, — это уважение к себе, и это освобождает место для тех, кто останется.",
      example: "Партнёр по проекту третий раз переносит встречу и молчит неделями? Это не «он просто очень занят творческой работой», а ответ на вопрос, насколько ему это важно.",
      exampleTeen: "Друг пишет, только когда ему что-то нужно, и пропадает, когда нужен ты? Не надо придумывать, что он «сложный». Вкладывайся в тех, кто отвечает тем же."
    },
    en: {
      title: "Inconsistency isn't mystery",
      essence: "Don't mistake inconsistency for mystery, or coldness for depth.",
      why: "When someone keeps appearing and disappearing, it's easy to invent an intriguing story and keep waiting. But inconsistency usually means exactly what it looks like: you're not being chosen. Letting go of people who barely want to build a Tuesday with you, let alone a future, is self-respect, and it makes room for people who will stay.",
      example: "A project partner reschedules for the third time and goes quiet for weeks? It's not 'they're just deep in creative work' — it's an answer about how much it matters to them.",
      exampleTeen: "A friend only texts when they need something and vanishes when you need them? Don't tell yourself they're 'complicated'. Invest in people who show up too."
    }
  },
  {
    id: "surrender-7", source: "surrender", tags: ["mindset","emotions"],
    ru: {
      title: "Это или что-то лучше",
      essence: "Когда что-то не случилось, это не отказ, а перенаправление.",
      why: "Если держаться за мечту мёртвой хваткой и представлять её только в одном виде, любое отклонение ощущается как провал. Короткая фраза «это или что-то лучше» оставляет цель, но отпускает единственно правильный сценарий. То, чего мы хотим, не всегда то, что нам действительно нужно, и закрытая дверь часто разворачивает к лучшей.",
      example: "Не взяли на работу мечты? Скажи себе «это или что-то лучше» и посмотри, какие варианты открылись, которых ты раньше не замечал.",
      exampleTeen: "Не попал в основной состав или в кружок, куда хотел? «Это или что-то лучше»: может, именно сейчас время попробовать то, на что раньше не было времени."
    },
    en: {
      title: "This or something better",
      essence: "When something doesn't happen, it's not rejection but redirection.",
      why: "Grip a dream with white knuckles and picture it only one way, and every deviation feels like failure. The short phrase 'this or something better' keeps the goal but lets go of the one 'right' script. What we want isn't always what we actually need, and a closed door often turns us toward a better one.",
      example: "Didn't get the dream job? Tell yourself 'this or something better' and look at which options opened up that you hadn't noticed before.",
      exampleTeen: "Didn't make the starting team or the club you wanted? 'This or something better': maybe it's the moment to try something you never had time for."
    }
  },
  {
    id: "buddha-1", source: "buddha", tags: ["mindset","emotions","focus"],
    ru: {
      title: "Ум ведёт, жизнь едет следом",
      essence: "Ты живёшь не саму жизнь, а то, как твой ум её прочитал.",
      why: "Как тележка катится за быком, куда бы он ни шагнул, так и день едет за твоим настроем. Проснулся раздражённым — к обеду «все вокруг невыносимы»; проснулся любопытным — те же люди вдруг интересны. Первую мысль не выбираешь, как погоду, но её можно заметить. Если дорогу не изменить, переучи шаг.",
      example: "Коллеги весь день «тормозят»? Спроси себя, с каким настроем ты сам пришёл утром, и что изменится, если сменить его, а не их.",
      exampleTeen: "Кажется, что сегодня все друзья бесят? Проверь, может, это ты встал не с той ноги. Попробуй посмотреть на них с интересом, а не с раздражением."
    },
    en: {
      title: "The mind leads, life follows",
      essence: "You don't live life itself — you live how your mind reads it.",
      why: "Like a cart rolling behind an ox wherever it steps, your day follows your state of mind. Wake up irritated and by noon 'everyone is being difficult'; wake up curious and the same people are suddenly interesting. You can't choose the first thought any more than the weather, but you can notice it. If you can't change the road, retrain your step.",
      example: "Colleagues 'slow' all day? Ask what mood you walked in with this morning, and what changes if you shift it instead of them.",
      exampleTeen: "Feels like all your friends are annoying today? Check whether you got up on the wrong side of bed. Try looking at them with curiosity instead of irritation."
    }
  },
  {
    id: "buddha-2", source: "buddha", tags: ["habits"],
    ru: {
      title: "Книга о плавании не держит на воде",
      essence: "Учитель только указывает путь. Пройти его можешь только ты.",
      why: "Нет идеального учителя, книги или истины, которые наконец «починят» тебя. Прочитать о терпении — не значит стать терпеливым, как книга чемпиона о плавании не удержит тебя на воде. Понимать дёшево, практика — всё. Знать хороший совет легко; поймать свой гнев до того, как сказал лишнее, — вот настоящая работа.",
      example: "Прочитал третью книгу про продуктивность? Выбери из неё один приём и делай его неделю, прежде чем браться за четвёртую.",
      exampleTeen: "Посмотрел десять роликов, как играть на гитаре? Положи телефон и сыграй сам. Плохо — это нормально, так и учатся."
    },
    en: {
      title: "A book on swimming won't keep you afloat",
      essence: "A teacher can only point the way. Only you can walk it.",
      why: "There's no perfect teacher, book or truth that will finally 'fix' you. Reading about patience doesn't make you patient, just as a champion's book on swimming won't keep you afloat. Understanding is cheap; practice is everything. Knowing good advice is easy — catching your anger before you speak is the real work.",
      example: "Finished your third productivity book? Pick one technique from it and practice it for a week before starting a fourth.",
      exampleTeen: "Watched ten videos on how to play guitar? Put the phone down and play. Being bad at it is normal — that's how you learn."
    }
  },
  {
    id: "buddha-3", source: "buddha", tags: ["emotions","spirit"],
    ru: {
      title: "Не ты держишь обиду — она держит тебя",
      essence: "Жадное желание, злость, самообман и жажда управляют нами, пока мы их не видим.",
      why: "Злость вцепляется, как коготь: тебе кажется, что держишь обидчика, а он давно ушёл, и сжатым остаётся твой кулак. Самообман похож на сеть: изнутри её не видно. Сильное желание несёт, как быстрая река, а ты думаешь, что сам выбираешь курс. Эти силы не стыдно чувствовать, но из сети не выйти, пока не заметишь, что ты в ней.",
      example: "Неделю прокручиваешь в голове ссору с коллегой? Спроси себя: кто сейчас кого держит — ты его или эта злость тебя?",
      exampleTeen: "Хочется новый телефон так, что ни о чём другом не думается? Заметь, что это желание тобой управляет, а не ты им. Подожди неделю — оно станет тише."
    },
    en: {
      title: "You don't hold a grudge — it holds you",
      essence: "Craving, anger, self-deception and desire steer us until we see them.",
      why: "Anger grips like a claw: you think you're holding the person who wronged you, but they've moved on and the clenched fist is yours. Self-deception is like a net — from inside you can't see it. Strong desire sweeps you along like a fast river while you think you're steering. There's no shame in feeling these forces, but you can't step out of a net until you notice you're in it.",
      example: "Replaying an argument with a colleague for a week? Ask: who's holding whom right now — you holding them, or the anger holding you?",
      exampleTeen: "Want a new phone so badly you can't think of anything else? Notice that the wanting is steering you, not the other way round. Wait a week — it gets quieter."
    }
  },
  {
    id: "buddha-4", source: "buddha", tags: ["emotions","spirit"],
    ru: {
      title: "Всё проходит — и плохое тоже",
      essence: "Всё меняется: худшее время закончилось, и лучшее тоже. Отпусти и радуйся, пока оно здесь.",
      why: "Вспомни самый тяжёлый период в жизни — он закончился. Самый счастливый тоже. Значит, «это худший год в моей жизни» не будет правдой навсегда. Понимание, что всё временно, — не пессимизм. Пессимист говорит: «Ничего не вечно, зачем стараться?», а мудрый: «Ничего не вечно, так что отпусти и наслаждайся, пока оно есть».",
      example: "Тяжёлый квартал на работе? Напомни себе, что и прошлый кризис закончился. А хороший вечер с семьёй проживи полностью, раз он не повторится в точности.",
      exampleTeen: "Неудачная четверть или ссора с другом кажутся концом света? Это пройдёт, как проходило раньше. А летние каникулы проживай по-настоящему, пока они идут."
    },
    en: {
      title: "Everything passes — the bad too",
      essence: "Everything changes: your worst stretch ended, and so did your best. Let go and enjoy it while it's here.",
      why: "Think of the hardest stretch of your life — it ended. So did the happiest one. So 'this is the worst year of my life' won't stay true forever. Seeing that everything is temporary isn't pessimism. The pessimist says 'nothing lasts, so why try?'; the wise one says 'nothing lasts, so let go and enjoy it while it's here.'",
      example: "Rough quarter at work? Remind yourself the last crisis ended too. And live a good evening with your family fully, since it won't come back exactly the same.",
      exampleTeen: "A bad term or a fight with a friend feels like the end of the world? It will pass, like before. And live your summer break for real while it lasts."
    }
  },
  {
    id: "buddha-5", source: "buddha", tags: ["focus","spirit"],
    ru: {
      title: "Не держись даже за настоящее",
      essence: "Отпусти прошлое, будущее — и даже попытку удержать хороший момент.",
      why: "Отпустить прошлое и не тревожиться о будущем понятно. Труднее с настоящим: оно тоже становится ловушкой, как только хочешь его присвоить, продлить или застрять в роли «я сейчас успешный». Лучшие моменты — увлечённый разговор, долгая прогулка, любимое дело — случаются, когда внутренний счётчик молчит и ничего не кажется недостающим.",
      example: "Отпуск ещё идёт, а ты уже грустишь, что он закончится? Заметь эту мысль и вернись к тому, что происходит прямо сейчас.",
      exampleTeen: "Классный вечер с друзьями, а ты всё снимаешь на телефон, чтобы «сохранить»? Убери телефон — так ты его и правда проживёшь."
    },
    en: {
      title: "Don't cling even to the present",
      essence: "Let go of the past, the future — and even the urge to hold on to a good moment.",
      why: "Letting go of the past and not fretting about the future is easy to grasp. The present is harder: it becomes a trap too once you try to own it, stretch it or cling to 'me, succeeding right now'. The best moments — a deep conversation, a long walk, work you love — happen when the inner scorekeeper goes quiet and nothing feels missing.",
      example: "Still on holiday but already sad it will end? Notice the thought and come back to what's happening right now.",
      exampleTeen: "A great evening with friends and you keep filming it to 'keep it'? Put the phone away — that's how you actually live it."
    }
  },
  {
    id: "dostoevsky-1", source: "dostoevsky", tags: ["focus","spirit","time"],
    ru: {
      title: "Зал ожидания — это и есть жизнь",
      essence: "Репетиции не будет: то время, которое ты пережидаешь, и есть твоя жизнь.",
      why: "Мы проводим годы в зале ожидания: ждём выходных, зарплаты, лучших отношений и той версии себя, которая наконец будет «готова». Достоевский, переживший инсценированную казнь, понял, что «потом» нет — человек каждую минуту стоит на краю вечности. Чтобы проснуться, не нужен ужас. Нужно присутствие прямо сейчас.",
      example: "Откладываешь поездку с семьёй «до спокойного года на работе»? Спокойного года может не быть — выбери даты сейчас.",
      exampleTeen: "Ждёшь, когда «начнётся настоящая жизнь» — после школы, после экзаменов? Она уже идёт: сегодняшняя тренировка и вечер с друзьями — это она."
    },
    en: {
      title: "The waiting room is your life",
      essence: "There's no rehearsal: the time you spend waiting is your life.",
      why: "We spend years in the waiting room: waiting for the weekend, the raise, a better relationship and the version of ourselves that will finally feel 'ready'. Dostoevsky, after facing a staged execution, saw that there is no 'later' — every person stands at each moment on the edge of eternity. You don't need terror to wake up. You need presence right now.",
      example: "Putting off a family trip 'until work calms down'? That calm year may never come — pick the dates now.",
      exampleTeen: "Waiting for 'real life to start' after school, after exams? It's already running: today's practice and tonight with friends are it."
    }
  },
  {
    id: "dostoevsky-2", source: "dostoevsky", tags: ["focus"],
    ru: {
      title: "Сначала действие, потом понимание",
      essence: "Слишком много думать — болезнь: ясность приходит после шага, а не до него.",
      why: "Герой «Записок из подполья» так много анализирует, что не может жить: прокручивает каждый разговор и каждую обиду, пока не застывает. Обдумывание кажется старательностью, но часто просто защищает от риска ошибиться. Как писал Кьеркегор, понять жизнь можно только оглядываясь назад, а жить — только вперёд. Действие даёт знание, которого не даст никакое размышление.",
      example: "Месяц прокручиваешь в голове разговор с руководителем о повышении? Назначь встречу — после неё ты узнаешь больше, чем за все репетиции.",
      exampleTeen: "Неделю думаешь, как подойти к новой компании и что сказать? Просто подойди и поздоровайся. Дальше станет понятно по ходу."
    },
    en: {
      title: "Act first, understand after",
      essence: "Overthinking is a disease: clarity comes after the step, not before.",
      why: "The hero of Notes from Underground analyses so much that he can't live: he replays every conversation and insult until he freezes. Overthinking feels like diligence, but often it just protects you from the risk of being wrong. As Kierkegaard put it, life can only be understood backwards but must be lived forwards. Action gives you knowledge no amount of thinking will.",
      example: "Been rehearsing a talk with your manager about a raise for a month? Book the meeting — afterwards you'll know more than all the rehearsals taught you.",
      exampleTeen: "Spent a week planning how to join a new group of kids? Just walk over and say hi. The rest becomes clear as you go."
    }
  },
  {
    id: "dostoevsky-3", source: "dostoevsky", tags: ["emotions","growth","spirit"],
    ru: {
      title: "Боль будит",
      essence: "Страдание — не противоположность хорошей жизни, а цена осознанной.",
      why: "Быть живым и внимательным — значит чувствовать не только радость, но и боль. Боль выдёргивает из автопилота и заставляет спросить, так ли ты живёшь: даже зубная боль может сделать философом, а утрата меняет отношение ко времени. Это не призыв искать страдания, а приглашение не убегать от них и спросить, что они показывают.",
      example: "Провалился проект, который ты вёл год? Прежде чем отвлекаться, спроси себя: что эта неудача показала о том, куда ты на самом деле шёл?",
      exampleTeen: "Проиграли важный матч или поссорился с другом, и неприятно? Не заглушай это сразу играми — подумай, что это чувство тебе подсказывает."
    },
    en: {
      title: "Pain wakes you up",
      essence: "Suffering isn't the opposite of a good life — it's the price of a conscious one.",
      why: "To be alive and aware is to feel the pain as well as the joy. Pain jolts you off autopilot and makes you ask whether you're living the way you want: even a toothache can make you a philosopher, and loss changes your relationship with time. It's not a call to seek suffering, but an invitation not to run from it and to ask what it shows you.",
      example: "A project you led for a year failed? Before distracting yourself, ask what the failure showed you about where you were really heading.",
      exampleTeen: "Lost an important game or fell out with a friend, and it hurts? Don't drown it straight away in games — think about what the feeling is telling you."
    }
  },
  {
    id: "dostoevsky-4", source: "dostoevsky", tags: ["boundaries"],
    ru: {
      title: "Свобода — это ноша. Не отдавай её",
      essence: "Если не понесёшь свою свободу думать сам, её с радостью понесёт кто-то другой.",
      why: "В «Братьях Карамазовых» Великий инквизитор говорит, что людям не нужна свобода: им нужны хлеб, чудо и тот, кто скажет, что делать. Сегодня свободу легко отдать идеологии, гуру, алгоритму, групповому чату или блогеру — лишь бы не оставаться с неопределённостью. Настоящая свобода — это ответственность за собственную совесть, без гарантии, что ты прав.",
      example: "Решение о крупной покупке принимаешь по совету популярного блогера? Сначала сформулируй, что важно именно тебе, а потом сверяйся с мнениями.",
      exampleTeen: "Мнение о человеке или фильме складывается из того, что сказали в общем чате? Попробуй сначала решить сам, а потом сравнить."
    },
    en: {
      title: "Freedom is a burden. Don't hand it over",
      essence: "If you won't carry your freedom to think for yourself, someone else will gladly carry it for you.",
      why: "In The Brothers Karamazov, the Grand Inquisitor says people don't want freedom: they want bread, miracles and someone to tell them what to do. Today it's easy to hand your freedom to an ideology, a guru, an algorithm, a group chat or an influencer — anything to avoid sitting with uncertainty. Real freedom is owning your own conscience, with no guarantee you're right.",
      example: "Making a big purchase on a popular influencer's advice? First write down what matters to you, then check opinions.",
      exampleTeen: "Your opinion of a person or a movie comes from what the group chat said? Try deciding for yourself first, then compare."
    }
  },
  {
    id: "dostoevsky-5", source: "dostoevsky", tags: ["self-worth","mindset"],
    ru: {
      title: "Главное — не лги себе",
      essence: "Хочешь победить мир — начни с себя. И прежде всего перестань себе врать.",
      why: "Мир несправедлив, люди трудные, системы сломаны — но это не освобождает от единственной битвы, которую ты можешь выиграть: с собственными оправданиями, ленью и удобной ложью. Достоевский писал, что тот, кто лжёт себе, перестаёт различать правду в себе и вокруг, теряет уважение к себе и другим, а потом и способность любить.",
      example: "Говоришь себе «я бы занялся спортом, но нет времени», а вечером час листаешь ленту? Признай честно, что дело не во времени, — и с этого начни.",
      exampleTeen: "«Учитель ко мне придирается» — а ты правда готовился? Честный ответ себе неприятен, зато даёт то, что можно изменить."
    },
    en: {
      title: "Above all, don't lie to yourself",
      essence: "To overcome the world, start with yourself — and first stop lying to yourself.",
      why: "The world is unfair, people are difficult, systems are broken — but none of that excuses you from the one fight you can win: against your own excuses, laziness and comfortable lies. Dostoevsky wrote that a person who lies to himself stops telling truth from falsehood within and around him, loses respect for himself and others, and then the ability to love.",
      example: "Telling yourself 'I'd exercise but I have no time' while scrolling for an hour each evening? Admit honestly that it isn't about time — and start there.",
      exampleTeen: "'The teacher picks on me' — but did you actually prepare? The honest answer stings, but it gives you something you can change."
    }
  },
  {
    id: "laotzu-1", source: "laotzu", tags: ["emotions","focus"],
    ru: {
      title: "Дай мути осесть",
      essence: "Чем сильнее пытаешься прояснить взбаламученную воду, тем мутнее она становится.",
      why: "В тревоге, злости или растерянности мысли как поднятый со дна ил: чем больше мешаешь, тем меньше видно. Лао-цзы спрашивал: хватит ли у тебя терпения подождать, пока муть осядет и вода станет прозрачной? В бурлящей воде отражение рвётся, а неподвижная — как зеркало. Беспокойный ум видит угрозы, которых нет, спокойный — то, что есть. Это не лень, а умение дать всему улечься, прежде чем действовать.",
      example: "Получил резкое письмо и уже набираешь ответ? Закрой его до утра. Завтра увидишь, что там на самом деле написано.",
      exampleTeen: "Поссорился с другом и хочется сразу написать ему всё, что думаешь? Подожди хотя бы час. Когда остынешь, слова найдутся другие."
    },
    en: {
      title: "Let the mud settle",
      essence: "The harder you try to clear stirred-up water, the muddier it gets.",
      why: "When you're anxious, angry or confused, your thoughts are like silt kicked up from the bottom: the more you stir, the less you see. Lao Tzu asked whether you have the patience to wait until the mud settles and the water is clear. Moving water breaks a reflection; still water is a mirror. A restless mind sees threats that aren't there, a still one sees what is. That's not laziness but the discipline of letting things settle before you act.",
      example: "Got a sharp email and you're already typing a reply? Close it until morning. Tomorrow you'll see what it actually says.",
      exampleTeen: "Fell out with a friend and want to text them everything right now? Wait at least an hour. Once you cool down, you'll find different words."
    }
  },
  {
    id: "laotzu-2", source: "laotzu", tags: ["work","energy","leadership"],
    ru: {
      title: "Трудиться, а не воевать с реальностью",
      essence: "Упорная работа бывает нужна. Борьба с тем, как всё устроено, почти всегда пустая трата сил.",
      why: "Лао-цзы называл это у-вэй — действие без борьбы. Делай то, что нужно, но в согласии с тем, как устроены вещи, и сил уйдёт меньше. Нельзя заставить человека понять или согласиться — можно только дать ему повод подумать. Нельзя подогнать жизнь под своё расписание. Иногда умный ход — не давить сильнее, а найти направление, где меньше сопротивления.",
      example: "Третий раз пытаешься переубедить партнёра тем же аргументом? Перестань давить: задай вопрос, который поможет ему подумать самому.",
      exampleTeen: "Пытаешься уговорить родителей продлить время с телефоном, и только ссоритесь? Спроси, чего они боятся, и предложи вариант, который это учтёт."
    },
    en: {
      title: "Work hard, but don't fight reality",
      essence: "Hard work is sometimes necessary. Fighting the way things are is almost always wasted effort.",
      why: "Lao Tzu called it wu wei — action without struggle. Do what you must, but in step with how things work, and it costs less energy. You can't force someone to understand or agree; you can only give them a reason to think. You can't make life follow your timetable. Sometimes the smart move isn't to push harder but to find the direction with less resistance.",
      example: "Trying for the third time to win your partner over with the same argument? Stop pushing: ask a question that helps them think it through themselves.",
      exampleTeen: "Trying to talk your parents into more phone time and just ending up arguing? Ask what they're worried about and offer a plan that takes it into account."
    }
  },
  {
    id: "laotzu-3", source: "laotzu", tags: ["mindset","self-worth","spirit"],
    ru: {
      title: "Каждое лишнее желание — крючок",
      essence: "Хоти меньше — и станешь удивительно свободным.",
      why: "Желания сами себя подпитывают: получил одно — цель тут же сдвигается дальше. Хотеть успеха, отношений и удовольствий нормально, плохо, когда погоня за ними становится образом жизни. Не нужно, чтобы тебя одобряли все, и не нужно, чтобы жизнь выглядела впечатляюще со стороны. Каждое ненужное «хочу» — ещё один крючок, за который тебя дёргают. Сними крючки.",
      example: "Хочешь машину подороже, чтобы «соответствовать»? Спроси себя, чья это цель — твоя или того, как ты хочешь выглядеть.",
      exampleTeen: "Хочется кроссовки, как у всех, хотя твои ещё отличные? Подожди месяц и посмотри, останется ли желание — или это был просто крючок."
    },
    en: {
      title: "Every needless want is a hook",
      essence: "Want less, and you become surprisingly free.",
      why: "Desire feeds itself: get one thing and the goal moves further. Wanting success, relationships and pleasure is fine — the trouble starts when chasing them becomes your whole way of life. You don't need everyone's approval, and your life doesn't need to look impressive from the outside. Every unnecessary 'I want' is another hook that tugs you around. Take the hooks out.",
      example: "Want a pricier car to 'keep up'? Ask whose goal it is — yours, or the image you want to project.",
      exampleTeen: "Want the sneakers everyone has, though yours are still great? Wait a month and see if the want lasts — or if it was just a hook."
    }
  },
  {
    id: "laotzu-4", source: "laotzu", tags: ["focus","energy","habits"],
    ru: {
      title: "Не заполняй каждую паузу",
      essence: "Уму нужна тишина, чтобы прояснеть. Убери лишнее, чтобы осталось место главному.",
      why: "Музыка на прогулке, подкаст на тренировке, уведомления весь день, экран перед сном, новости до завтрака — неудивительно, что трудно думать ясно. Больше саморазвития не всегда значит больше развития: можно прочитать сотни книг и не понять, как жить. «Упрощай, упрощай», — писал Торо. Спокойствие не нужно добывать — достаточно убрать то, что ему мешает.",
      example: "Слушаешь подкаст даже по дороге в магазин за хлебом? Хотя бы одну прогулку в день проведи без наушников и заметь, какие мысли придут.",
      exampleTeen: "Включаешь видео, как только становится скучно? Попробуй десять минут просто поскучать — часто именно так приходят лучшие идеи."
    },
    en: {
      title: "Don't fill every pause",
      essence: "The mind needs quiet to clear. Subtract the extra so there's room for what matters.",
      why: "Music on walks, podcasts during workouts, notifications all day, screens before bed, news before breakfast — no wonder it's hard to think clearly. More self-help doesn't always mean more growth: you can read hundreds of books and still not know how to live. 'Simplify, simplify,' Thoreau wrote. You don't need to chase calm — just remove what blocks it.",
      example: "Listening to a podcast even on the way to buy bread? Take at least one walk a day without earbuds and notice what thoughts show up.",
      exampleTeen: "Put on a video the second you're bored? Try ten minutes of just being bored — that's often when the best ideas arrive."
    }
  },
  {
    id: "oneskill-1", source: "oneskill", tags: ["growth","habits","work"],
    ru: {
      title: "Найди свой рычаг",
      essence: "Одно умение или одна привычка, которые ты повторяешь каждый день, могут сдвинуть всю жизнь.",
      why: "«Дайте мне точку опоры, и я переверну мир», — говорил Архимед. Не нужно менять всё сразу: найди одну область, где небольшое постоянное усилие даёт непропорционально большой результат, — умение ясно писать, выступать, слушать, доводить дела до конца. Улучшение на 1% в день за год даёт рост почти в 37 раз. Привычка маленькая, а результат — нет. Дай ей больше времени, чем кажется разумным.",
      example: "Хочешь расти в работе? Не бери пять курсов сразу — выбери одно умение, например писать короткие ясные письма, и тренируй его каждое утро по 20 минут.",
      exampleTeen: "Хочешь сразу и учиться лучше, и в спорте вырасти, и на гитаре играть? Выбери что-то одно и занимайся 15 минут каждый день. Через полгода сам не поверишь, как вырос."
    },
    en: {
      title: "Find your lever",
      essence: "One skill or one habit, repeated daily, can shift your whole life.",
      why: "'Give me a lever long enough and a place to stand, and I'll move the world,' said Archimedes. You don't need to change everything at once: find the one area where a small, steady force brings an outsized result — writing clearly, speaking, listening, finishing what you start. Getting 1% better a day adds up to roughly 37 times better in a year. The habit is small; the result isn't. Give it longer than feels reasonable.",
      example: "Want to grow at work? Don't sign up for five courses — pick one skill, like writing short, clear emails, and practice it 20 minutes every morning.",
      exampleTeen: "Want to do better at school, get stronger at sport and learn guitar all at once? Pick one and do it 15 minutes every day. In six months you won't believe how far you've come."
    }
  },
  {
    id: "oneskill-2", source: "oneskill", tags: ["habits","self-worth"],
    ru: {
      title: "Сначала реши, кто ты",
      essence: "Не умение рождает новую личность, а решение «я такой человек» рождает действия.",
      why: "Обычно думают: сначала научусь, потом стану. Чаще работает наоборот. Реши, кто ты — «я человек, который пишет», «я человек, который держит слово», — и нужные действия начинают ощущаться не как дисциплина, а как естественное следствие. «Совершенство — не поступок, а привычка», — говорил Аристотель. Со временем делать превращается в быть.",
      example: "Вместо «надо бы начать бегать» скажи себе «я бегаю» — и спроси, что сегодня сделал бы бегун. Хотя бы надел кроссовки и вышел на десять минут.",
      exampleTeen: "Вместо «попробую почитать» скажи себе «я читающий человек». Что сделает такой человек перед сном вместо ленты? Откроет книгу хотя бы на пять страниц."
    },
    en: {
      title: "Decide who you are first",
      essence: "It's not the skill that creates a new you — deciding 'I'm that kind of person' creates the actions.",
      why: "We usually think: first I'll learn, then I'll become. It more often works the other way. Decide who you are — 'I'm someone who writes', 'I'm someone who keeps their word' — and the actions start to feel less like discipline and more like a natural consequence. 'Excellence is not an act but a habit,' as Aristotle put it. Over time, doing becomes being.",
      example: "Instead of 'I should start running', tell yourself 'I'm a runner' — and ask what a runner would do today. Even just lace up and go out for ten minutes.",
      exampleTeen: "Instead of 'I'll try to read', tell yourself 'I'm a reader'. What would a reader do before bed instead of scrolling? Open a book for at least five pages."
    }
  },
  {
    id: "lead-1", source: "lead", tags: ["boundaries","self-worth","relationships"],
    ru: {
      title: "«Мне всё равно» стоит дороже, чем кажется",
      essence: "Вечное согласие выглядит как вежливость, а на деле отнимает силы, время и уважение к себе — и раздражает других.",
      why: "«Как хочешь», «мне без разницы», «всё нормально» — а внутри весь день крутится расчёт: что от меня хотят услышать, как никого не разочаровать. Это вторая работа — профессиональный угадыватель. Она съедает энергию, растягивает любой простой выбор на десять минут и не даёт расслабиться, потому что твоё настроение зависит от чужой реакции. Хуже всего, что не работает и главная цель — понравиться: человек напротив не чувствует облегчения, он получает на себя все решения сразу. А через несколько лет ты не просто прячешь свои желания — ты перестаёшь их знать. Проверь: сколько секунд тебе нужно, чтобы ответить, чего ты на самом деле хочешь на ужин?",
      example: "Коллеги выбирают, куда пойти на обед, и ты, как обычно, говоришь «мне всё равно»? Хотя бы раз назови конкретное место — и заметь, что никто не обиделся, а решать стало легче всем.",
      exampleTeen: "Друзья спрашивают, во что поиграть или какой фильм посмотреть, а ты всегда «да мне всё равно»? Предложи своё. Если всем не понравится, выберете другое — зато ты будешь знать, чего хочешь сам."
    },
    en: {
      title: "'Whatever you want' costs more than it seems",
      essence: "Always agreeing looks like politeness, but it drains your energy, time and self-respect — and it wears others out too.",
      why: "'Whatever you want', 'I don't mind', 'it's fine' — while all day a quiet calculation runs inside: what do they want me to say, how do I avoid disappointing anyone. It's a second job as a professional guesser. It eats energy, turns every simple choice into ten minutes of debate and keeps you from relaxing, because your mood hangs on someone else's reaction. Worst of all, it fails at its own goal of being liked: the other person doesn't feel relief, they get handed every decision. And after a few years you don't just hide what you want — you lose track of it. Test it: how many seconds does it take you to say what you actually want for dinner?",
      example: "Colleagues are choosing where to have lunch and, as usual, you say 'I don't mind'? Just once, name a specific place — and notice that nobody minds and deciding got easier for everyone.",
      exampleTeen: "Friends ask what to play or which movie to watch and you always say 'whatever'? Suggest your own. If nobody likes it, you'll pick something else — but you'll know what you actually want."
    }
  },
  {
    id: "lead-2", source: "lead", tags: ["leadership","relationships","self-worth"],
    ru: {
      title: "Направление, а не напор",
      essence: "Притягивает не громкость и не власть, а человек, который знает, куда идёт, говорит об этом просто и остаётся спокойным, согласны с ним или нет.",
      why: "Есть две ловушки. Первая — быть удобным: плыть по течению, никогда не быть обузой. Вторая — громкая «альфа»-поза, вся из демонстрации силы. Обе — спектакли: один отдаёт свои решения тому, кто стоит перед ним, другой — образу, который боится уронить. Тот, кто давит и контролирует, так же неуверен, как тот, кто во всём подчиняется, — просто боится он громче. Тихое лидерство — это когда у тебя есть свой план и ты открыт к чужому, у тебя есть мнение и тебя может переубедить лучший довод. Разница в том, что решения рождаются внутри, а не из опроса чужих ожидаемых реакций.",
      example: "На семейном совете о летнем отпуске не жди, пока все выскажутся и начнётся спор: принеси один продуманный вариант с датами и бюджетом и спокойно спроси, что бы они поменяли.",
      exampleTeen: "В групповом проекте не обязательно командовать или молчать. Скажи: «Предлагаю так: я делаю слайды, ты — текст. Есть идея лучше?» Это и есть лидерство без давления."
    },
    en: {
      title: "Direction, not force",
      essence: "What draws people isn't volume or dominance but someone who knows where they're going, says it plainly and stays steady whether others agree or not.",
      why: "There are two traps. The first is being agreeable: go with the flow, never be a burden. The second is the loud 'alpha' act, all show of strength. Both are performances: one hands its decisions to whoever is in front of it, the other to an image it's afraid to drop. Someone who pushes and controls is as insecure as someone who always obeys — just scared in a louder voice. Quiet leadership means having your own plan while staying open to theirs, holding an opinion and still being moved by a better argument. The difference is that your decisions come from inside, not from a survey of everyone's expected reactions.",
      example: "At the family meeting about the summer holiday, don't wait for everyone to talk and start arguing: bring one well-thought-out option with dates and a budget and calmly ask what they'd change.",
      exampleTeen: "In a group project you don't have to boss people around or stay silent. Say: 'How about I do the slides and you do the text? Got a better idea?' That's leading without pushing."
    }
  },
  {
    id: "lead-3", source: "lead", tags: ["leadership","relationships","productivity","communication"],
    ru: {
      title: "Предлагай план, а не вопрос",
      essence: "«Чем займёмся?» добавляет человеку ещё одно решение. «Я иду туда в два — пойдёшь?» снимает его.",
      why: "Открытый вопрос кажется вежливым, но к вечеру у людей накапливается усталость от решений: каждый выбор утомляет, и уставший человек проще откажется решать вообще. Так начинается круг «не знаю, а ты как хочешь?», который заканчивается тем, что никто ничего не делает и оба тихо обижены. Конкретный план — время, место, причина — оставляет другому лёгкий выбор: согласиться или поправить. Решительность не значит упрямство: если тебе ответят «давай лучше дома», ты говоришь «отлично, тогда я готовлю» — и всё равно двигаешь вечер вперёд. Это готовность немного ошибиться на людях; каждое пережитое маленькое «не угадал» учит, что ошибаться не страшно.",
      example: "Вместо сообщения «Что делаем в субботу?» напиши: «Предлагаю в два пойти в парк, а потом в ту пиццерию, что ты хотела. Как тебе?»",
      exampleTeen: "Вместо «Чем займёмся после школы?» в общем чате напиши: «Кто со мной в четыре на площадку, потом ко мне играть?» Ответить «да» или «давай иначе» гораздо проще."
    },
    en: {
      title: "Offer a plan, not a question",
      essence: "'What do you want to do?' hands someone one more decision. 'I'm going there at two — want to come?' takes it away.",
      why: "An open question feels polite, but by evening people carry decision fatigue: every choice wears them down, and a tired person would rather not decide at all. So begins the 'I don't know, what do you want?' loop that ends with nobody doing anything and both quietly resentful. A concrete plan — a time, a place, a reason — leaves the other person an easy choice: say yes or adjust it. Decisive doesn't mean stubborn: if they say 'let's stay in', you answer 'perfect, then I'll cook' — and you've still moved the evening forward. It's a willingness to be slightly wrong in public, and every small miss you survive teaches you that being wrong is survivable.",
      example: "Instead of texting 'What are we doing Saturday?', write: 'How about the park at two, then that pizza place you wanted to try? Sound good?'",
      exampleTeen: "Instead of 'What should we do after school?' in the group chat, write: 'Who's coming to the court at four, then mine to play?' Saying 'yes' or 'let's do something else' is much easier."
    }
  },
  {
    id: "lead-4", source: "lead", tags: ["relationships","emotions","love","communication"],
    ru: {
      title: "Тебя не видно насквозь",
      essence: "Тебе кажется, что твои чувства очевидны. Другим они не видны — говори прямо, ясность — это доброта.",
      why: "Психологи называют это иллюзией прозрачности: мы уверены, что другие видят, что у нас внутри, гораздо лучше, чем на самом деле. Поэтому молчание читается не как глубина, а как отстранённость, а «всё нормально», когда не нормально, учит близких, что твои слова и реальность не совпадают. Сказать «меня задело то замечание, и я решил сказать, а не носить в себе» — не слабость, а твёрдый пол под ногами у другого. Это касается и хорошего: скажи, что тебе было здорово, что хочешь увидеться снова. Расплывчатость — тихая форма эгоизма: она оставляет тебе запасной выход за чужой счёт. Цена честности — несколько неловких секунд, цена молчания — отношения с версией тебя, которой нет.",
      example: "После ужина с друзьями партнёра тебя задела шутка про твою работу. Вместо «всё нормально» скажи спокойно: «Меня зацепила одна фраза, хочу сказать сейчас, а не копить».",
      exampleTeen: "Обиделся, что друг не позвал тебя на день рождения, и молчишь неделю? Он, скорее всего, даже не догадывается. Скажи прямо: «Мне было обидно, что меня не позвали». Так же прямо говори и хорошее: «Классно было вчера, давай ещё»."
    },
    en: {
      title: "You're not see-through",
      essence: "Your feelings seem obvious to you. To others they're invisible — say it plainly; being clear is being kind.",
      why: "Psychologists call it the illusion of transparency: we assume others can see what's going on inside us far better than they can. So silence reads not as depth but as distance, and 'I'm fine' when you're not teaches people that your words and your reality don't match. Saying 'that comment bothered me and I wanted to tell you instead of sitting on it' isn't weakness — it gives the other person solid ground. It goes for good things too: say you enjoyed the evening, that you want to see them again. Vagueness is a quiet kind of selfishness: it keeps your exit open at their expense. Honesty costs a few awkward seconds; silence costs a relationship with a version of you that doesn't exist.",
      example: "At dinner with your partner's friends, a joke about your job stung. Instead of 'I'm fine', calmly say: 'One remark got to me, and I'd rather say it now than let it build up.'",
      exampleTeen: "Upset a friend didn't invite you to their birthday and you've been silent for a week? They probably have no idea. Say it straight: 'It hurt not to be invited.' Say the good things just as plainly: 'Yesterday was great, let's do it again.'"
    }
  },
  {
    id: "lead-5", source: "lead", tags: ["emotions","relationships","boundaries","leadership"],
    ru: {
      title: "Не становись второй бурей",
      essence: "Когда другой на взводе, задай себе два вопроса: это моё — чинить? это правда обо мне? Чаще всего — нет и нет.",
      why: "Человек пришёл после ужасного дня и огрызнулся из-за мелочи. Можно обороняться, обидеться и замолчать или начать извиняться за то, чего не делал, — и во всех трёх случаях в доме становится две бури. Эпиктет учил: тревожат не события, а наши суждения о них. Резкий тон — событие, «на меня нападают» — суждение, и можно выбрать другое: «он вымотан, и это почти не про меня». Эмоции заразны, и в комнате побеждает самая устойчивая нервная система. Устойчивость — не холодность и не молчание: ты слышишь человека, но не берёшь его настроение себе и не нуждаешься, чтобы он повеселел, чтобы остаться спокойным. Тогда ссоры на два часа сжимаются до десяти минут.",
      example: "Партнёр с порога резко говорит про немытую посуду. Сделай медленный вдох и скажи: «Слышу, тяжёлый день. Давай я сделаю чай, а посуду помою потом» — и останься рядом.",
      exampleTeen: "Мама пришла уставшая и сорвалась на тебя из-за беспорядка? Вместо того чтобы огрызнуться в ответ, скажи: «Понял, сейчас уберу» — и спроси, как прошёл её день. Это не проигрыш, а взрослость."
    },
    en: {
      title: "Don't become a second storm",
      essence: "When someone is on edge, ask yourself two things: is this mine to fix? is it really about me? Most of the time: no and no.",
      why: "Someone comes home after a terrible day and snaps over something small. You can get defensive, go quiet and hurt, or apologize for things you didn't do — and in all three cases the house now has two storms. Epictetus taught that we're disturbed not by events but by our judgments of them. A sharp tone is an event; 'I'm being attacked' is a judgment, and you can choose another: 'they're exhausted, and this is barely about me.' Emotions are contagious, and the steadiest nervous system in the room sets the tone. Steady isn't cold or silent: you hear them, but you don't take on their mood or need them to cheer up for you to stay calm. Then two-hour arguments shrink to ten minutes.",
      example: "Your partner walks in and snaps about the dishes. Take one slow breath and say: 'I hear you — rough day. Let me make tea, I'll do the dishes after' — and stay in the room.",
      exampleTeen: "Mum comes home tired and snaps at you about the mess? Instead of snapping back, say: 'Got it, I'll tidy up' — and ask how her day was. That's not losing, it's being grown up."
    }
  },
  {
    id: "lead-6", source: "lead", tags: ["self-worth","love"],
    ru: {
      title: "Жизнь, которая не вращается вокруг одного человека",
      essence: "Хотеть кого-то и нуждаться в ком-то — разные вещи. Разницу чувствуют все.",
      why: "Когда вся самооценка висит на одобрении одного человека, ты ждёшь его ответа, перекраиваешь под него недели и не можешь успокоиться, пока он не напишет. Теория самодетерминации говорит, что людям нужны автономия и чувство, что они в чём-то растут. Своё дело, ремесло, тренировки, проект — это не хобби, а опора: с ней ты приходишь в отношения с чем-то, что можешь дать, а не с тем, что нужно доказать. Важно строить её заранее: проект, начатый в неделю расставания, — это просто отвлечение, то есть та же погоня. Хорошая жизнь та, к которой отношения добавляют, а не на которой всё держится.",
      example: "Друг отменил встречу в последний момент? Если у тебя есть своё дело — доделать полку, тренировка к забегу, книга, — ты спокойно напишешь «без проблем, давай в четверг» и действительно не будешь расстроен весь вечер.",
      exampleTeen: "Лучший друг теперь больше общается с другой компанией, и ты только и проверяешь, что он пишет? Займись тем, что твоё: спорт, рисование, программирование. Не чтобы его вернуть, а чтобы твоя жизнь стояла на своих ногах."
    },
    en: {
      title: "A life that doesn't orbit one person",
      essence: "Wanting someone and needing someone are different things. Everyone can feel which one you are.",
      why: "When all your self-worth hangs on one person's approval, you wait for their reply, rearrange your weeks around them and can't relax until they text. Self-determination theory says people need autonomy and a sense of getting better at something. Your own craft, training or project isn't a hobby — it's a foundation: with it you come into relationships with something to offer rather than something to prove. Build it before you need it: a project started the week you're rejected is just distraction, which is still chasing. A good life is one a relationship adds to, not one it holds up.",
      example: "A friend cancels at the last minute? If you have something of your own — the shelf you're finishing, training for a race, a book — you'll calmly write 'no problem, let's do Thursday' and genuinely not sulk all evening.",
      exampleTeen: "Your best friend now hangs out more with another group and you keep checking what they post? Put time into what's yours: sport, drawing, coding. Not to win them back, but so your life stands on its own feet."
    }
  },
  {
    id: "lead-7", source: "lead", tags: ["boundaries","self-worth","relationships"],
    ru: {
      title: "Умей уйти",
      essence: "Тот, кто может пережить потерю, — единственный, кому можно доверить остаться.",
      why: "Человек с тревожной привязанностью цепляется сильнее, когда чувствует дистанцию: переобъясняет, переизвиняется и терпит то, чего терпеть нельзя, потому что потеря кажется невыносимой. Надёжный человек может быть близко и не раствориться, может быть отдельно и не разрушиться. Граница — не наказание и не угроза, а информация о том, в какой жизни ты готов жить. Сказать её можно спокойно, один раз и без речи: «Со мной так нельзя — ни при людях, ни наедине. Если повторится, я уйду». Чаще всего «уйти» — это мелочь: закончить разговор, который стал неуважительным, или сказать «поговорим, когда оба остынем». Стоики заранее представляли потери, чтобы понять, что переживут их — и перестать торговаться своим самоуважением.",
      example: "Партнёр при родственниках отпустил колкость в твой адрес и посмеялся. Не смейся вместе со всеми и не устраивай сцену — потом, наедине, спокойно назови границу один раз.",
      exampleTeen: "Друг постоянно подкалывает тебя при всех, а потом говорит «да ладно, шучу»? Скажи ему один раз спокойно: «Мне это неприятно, перестань». Если не перестанет — меньше с ним общайся. Это не обида, а уважение к себе."
    },
    en: {
      title: "Be able to walk away",
      essence: "Only someone who can survive losing you can be trusted to stay.",
      why: "Someone with an anxious attachment style clings harder when they sense distance: they over-explain, over-apologize and put up with what they shouldn't, because loss feels unbearable. A secure person can be close without being consumed and apart without being destroyed. A boundary isn't punishment or a threat — it's information about the life you're willing to live. You can say it once, calmly, with no speech: 'I won't be spoken to that way, in front of people or alone. If it happens again, I'll leave.' Most of the time walking away is small: ending a conversation that has turned disrespectful, or saying 'let's talk when we're both calm.' The Stoics imagined losses in advance to learn they'd survive them — and to stop bargaining away their self-respect.",
      example: "Your partner makes a cutting remark about you in front of relatives and laughs it off. Don't laugh along or make a scene — later, in private, calmly name the boundary once.",
      exampleTeen: "A friend keeps mocking you in front of others, then says 'relax, I'm joking'? Tell them once, calmly: 'I don't like it, stop.' If they don't, spend less time with them. That's not sulking, it's self-respect."
    }
  },
  {
    id: "lead-8", source: "lead", tags: ["self-worth","leadership"],
    ru: {
      title: "Характер, а не тактика",
      essence: "Если делать всё правильно, но ради одобрения, — не сработает. Качества, которые ценят больше всего, не нуждаются в чужой любви.",
      why: "Можно научиться решать, говорить прямо, держать спокойствие и границы — и всё равно краем глаза следить: работает ли? Это слежение и выдаёт: та же жажда одобрения, только в кожаной куртке. Люди чувствуют разрыв между уверенными словами и тревожными глазами, и доверие падает. Сенека и Эпиктет указывали в одну сторону: поступай хорошо ради самого поступка и отпусти результат. Тренируй это в спортзале, на работе, в очереди в банке — там, где никто не смотрит. Тактике нужны зрители, характеру — нет, поэтому одинаковое поведение во вторник наедине и в субботу на людях невозможно подделать. А сорвался — начни снова, без драмы.",
      example: "Начал говорить прямо и предлагать планы — и ждёшь, когда партнёр или начальник это оценит? Отпусти. Делай так же с соседом и кассиром, просто потому что теперь это ты.",
      exampleTeen: "Стал увереннее, чтобы понравиться кому-то в классе, и постоянно смотришь на реакцию? Будь таким же и с младшим братом, и на тренировке, где никто не впечатлён. Тогда это станет настоящим."
    },
    en: {
      title: "Character, not tactics",
      essence: "Do everything right but for approval, and it falls apart. The qualities people value most don't need anyone's love to exist.",
      why: "You can learn to decide, speak plainly, stay calm and hold boundaries — and still keep one eye on whether it's working. That watching is the tell: the same hunger for approval, now in a leather jacket. People feel the gap between confident words and anxious eyes, and trust drops. Seneca and Epictetus pointed the same way: act well for the sake of acting well, and let go of the outcome. Practice it at the gym, at work, in the queue at the bank — where nobody's watching. Tactics need an audience and character doesn't, so behaving the same on a quiet Tuesday as on a Saturday night is impossible to fake. And when you slip, begin again without drama.",
      example: "Started speaking plainly and offering plans, and waiting for your partner or boss to notice? Let it go. Do the same with your neighbour and the cashier, simply because this is who you are now.",
      exampleTeen: "Got more confident to impress someone in class and keep checking their reaction? Be the same with your little brother and at practice, where nobody's impressed. That's when it becomes real."
    }
  },
  {
    id: "quiet-1", source: "quiet", tags: ["mindset","self-worth"],
    ru: {
      title: "Чужая мечта в твоей голове",
      essence: "Многое из того, чего ты «должен» хотеть, ты впитал раньше, чем смог выбрать.",
      why: "Фильмы, сериалы, друзья, лента — к двадцати годам у нас готова картинка успеха: офис с видом на город, ужины до полуночи, громкая жизнь. Почти ничего в ней не выбрано нами. Можно годами терпеть настоящее ради этой картинки и вдруг понять: «Я не хотел этой жизни — я думал, что должен её хотеть». Ловушка не в желаниях, а в желании того, что тебе даже не нравится, просто потому что мир сказал, что так правильно. Сенека: беден не тот, у кого мало, а тот, кто всё время хочет больше.",
      example: "Мечтаешь о должности руководителя, потому что «так растут»? Представь обычный вторник на этой должности — совещания, отчёты, конфликты. Хочешь именно этот вторник или только звание?",
      exampleTeen: "Хочешь стать блогером, потому что все хотят? Спроси себя, нравится ли тебе снимать и монтировать каждый день — или нравится только картинка успешной жизни из роликов."
    },
    en: {
      title: "Someone else's dream in your head",
      essence: "Much of what you think you 'should' want, you absorbed before you could choose.",
      why: "Movies, shows, friends, the feed — by twenty we have a ready-made picture of success: the skyline office, dinners past midnight, a loud life. Almost none of it was chosen by us. You can spend years putting up with the present for that picture and suddenly realize: 'I didn't want that life — I thought I was supposed to want it.' The trap isn't wanting things; it's wanting things you don't even like, just because the world said they were right. As Seneca put it, poor is not the one with too little, but the one always after more.",
      example: "Dreaming of a manager's title because 'that's how you grow'? Picture an ordinary Tuesday in that job — meetings, reports, conflicts. Do you want that Tuesday, or just the title?",
      exampleTeen: "Want to be a content creator because everyone does? Ask whether you'd enjoy filming and editing every day — or just the picture of a successful life from the videos."
    }
  },
  {
    id: "quiet-2", source: "quiet", tags: ["growth","emotions"],
    ru: {
      title: "Попробуй то, о чём мечтаешь",
      essence: "Непроверенное желание не умирает: оно годами шепчет, что ты что-то упускаешь.",
      why: "Не нужно сразу отказываться от громкой жизни ради тихой — наоборот: если что-то тянет, попробуй по-настоящему. Пожить в большом городе, попутешествовать с рюкзаком, поработать в стартапе. Иногда окажется, что это твоё. А иногда — как у автора, пожившего в Лондоне, — что картинка была красивее реальности. Такая проба бесценна: потом желание можно сверять не с экраном, а с собственным опытом, и тяга «а вдруг там лучше» теряет власть.",
      example: "Годами мечтаешь о жизни в большом городе? Сними там жильё на месяц и поработай удалённо. Через месяц ты будешь знать, а не гадать.",
      exampleTeen: "Кажется, что в другой секции или кружке было бы намного интереснее? Попроси сходить на пробное занятие. Либо найдёшь своё, либо перестанешь об этом думать."
    },
    en: {
      title: "Taste what you dream of",
      essence: "An untested desire never dies: for years it whispers that you're missing out.",
      why: "You don't have to skip the loud life and go straight to the quiet one — the opposite: if something pulls at you, really try it. Live in a big city, go backpacking, work at a startup. Sometimes you'll find it's yours. And sometimes — like the author after living in London — that the picture was prettier than the reality. That taste is priceless: afterwards you can check the craving against your own experience instead of a screen, and 'what if it's better there' loses its grip.",
      example: "Been dreaming of big-city life for years? Rent a place there for a month and work remotely. After a month you'll know instead of guessing.",
      exampleTeen: "Feel like another club or sport would be way more fun? Ask to go to a trial session. You'll either find your thing or stop wondering."
    }
  },
  {
    id: "quiet-3", source: "quiet", tags: ["energy","spirit","time"],
    ru: {
      title: "Жизнь, от которой не нужен отпуск",
      essence: "Правильная жизнь — та, от собственной недели которой не хочется сбежать.",
      why: "Проверка простая: ты всё время ждёшь выходных и считаешь дни до отпуска — или обычные часы обычной недели и есть то, чего ты хочешь? Мы гонимся за громкой версией жизни по двум причинам. Первая — гедонистическая адаптация: к новой машине или должности привыкаешь за месяцы и тянешься к следующей. Вторая честнее — страх показаться невпечатляющим. Но тихо — не значит мелко, это значит без лишнего шума. Большинство людей, построивших что-то настоящее, делали это из скучной рутины: тот же стол, те же часы, тот же круг близких.",
      example: "Каждое воскресенье вечером тебе тяжело от мысли о понедельнике? Это сигнал не к новому отпуску, а к тому, чтобы спросить, что в самой неделе стоит поменять.",
      exampleTeen: "Весь учебный год просто «доживаешь до каникул»? Подумай, что могло бы сделать обычный будний день лучше — секция, друг, любимое дело после уроков."
    },
    en: {
      title: "A life you don't need a holiday from",
      essence: "The right life is one you don't want to escape from your own week.",
      why: "The test is simple: are you always waiting for the weekend and counting down to the holiday — or are the ordinary hours of an ordinary week the thing you want? We chase the loud version of life for two reasons. The first is the hedonic treadmill: you get used to the new car or title within months and reach for the next one. The second is more honest — the fear of being unimpressive. But quiet doesn't mean small; it means undistracted. Most people who built something real did it from a boring routine: the same desk, the same hours, the same few close people.",
      example: "Dread Monday every Sunday evening? That's not a signal for another holiday but a prompt to ask what in the week itself should change.",
      exampleTeen: "Just 'surviving until the holidays' all school year? Think about what could make an ordinary weekday better — a club, a friend, something you love after class."
    }
  },
  {
    id: "quiet-4", source: "quiet", tags: ["work"],
    ru: {
      title: "Довольство и амбиции — не враги",
      essence: "Можно любить свою нынешнюю неделю и при этом строить большое десятилетие.",
      why: "Мечта, которая была у тебя в двадцать, собрана из неполных знаний о себе, — поэтому ей положено меняться. Узнаёшь себя лучше, и мечта догоняет. Многие боятся, что если перестать быть недовольным, исчезнет и стремление расти. Но довольство не выключает амбиции: оно лишь убирает идею, что жизнь начнётся «потом», когда получишь город, должность или статус. Если жизнь снаружи не выглядит захватывающей, а изнутри ощущается хорошей, — ты на верном пути. Перестань смотреть на себя со стороны.",
      example: "Тебе хорошо на нынешней работе, но кажется, что «довольство = застой»? Оставь себе хорошие будни и при этом поставь одну большую цель на пять лет — одно не мешает другому.",
      exampleTeen: "Тебе нравится твоя обычная жизнь — школа, друзья, тренировки, — но кажется, что надо мечтать о чём-то грандиозном? Можно радоваться сегодняшнему и спокойно расти к большому."
    },
    en: {
      title: "Contentment and ambition aren't enemies",
      essence: "You can love your current week and still build toward a bigger decade.",
      why: "The dream you had at twenty was built on incomplete information about yourself — so it's supposed to change. As you learn who you are, the dream catches up. Many fear that if they stop being dissatisfied, the drive to grow will disappear too. But contentment doesn't switch off ambition: it only drops the idea that life starts 'later', once you get the city, the title or the status. If your life doesn't look exciting from the outside but feels good from the inside, you're doing it right. Stop looking at yourself from the outside.",
      example: "Happy in your current job but worried that 'content means stuck'? Keep the good weekdays and set one big five-year goal — one doesn't cancel the other.",
      exampleTeen: "Like your ordinary life — school, friends, practice — but feel you should be dreaming of something huge? You can enjoy today and calmly grow toward something big."
    }
  },
  {
    id: "abundance-1", source: "abundance", tags: ["mindset","focus","productivity","time"],
    ru: {
      title: "Спешка — симптом нехватки",
      essence: "Когда кажется, что всего мало, ум сужается в туннель: реагируешь быстро, а выбираешь плохо.",
      why: "Лев спит по двадцать часов в сутки — он не тревожится о следующей добыче. Газель не перестаёт бегать. Многие живут как газель: соглашаются на всё, отвечают через четыре минуты, путают движение с прогрессом, а усталость — с важностью. Под этим часто лежит одно чувство: всего не хватит — времени, шансов, людей. Экономисты Сендхил Муллайнатан и Эльдар Шафир показали, что ощущение нехватки создаёт туннельное зрение: внимание прилипает к тому, чего нет, и забирает ресурс у всего остального. Решения ухудшаются, а долгосрочное мышление исчезает. Не замедлиться значит не облениться, а вернуть себе воздух, чтобы думать.",
      example: "Календарь забит, ты хватаешься за каждое предложение, боясь упустить шанс? Выбери на неделю три главных дела и откажись от двух «а вдруг пригодится» — заметь, как изменится качество решений.",
      exampleTeen: "Записался во все кружки сразу и вечно бегом, а толком ничего не получается? Оставь два самых любимых. Лучше хорошо в двух, чем в спешке в пяти."
    },
    en: {
      title: "Rushing is a symptom of scarcity",
      essence: "When it feels like there's never enough, the mind narrows into a tunnel: you react fast and choose badly.",
      why: "A lion sleeps twenty hours a day — it isn't anxious about its next meal. The gazelle never stops running. Many of us live like the gazelle: saying yes to everything, replying within four minutes, mistaking motion for progress and exhaustion for importance. Underneath it often lies one feeling: there won't be enough — time, chances, people. Economists Sendhil Mullainathan and Eldar Shafir showed that a sense of scarcity creates tunnel vision: attention sticks to what's missing and borrows bandwidth from everything else. Decisions get worse and long-term thinking collapses. Slowing down isn't laziness — it's getting enough air to think.",
      example: "Calendar packed, grabbing every offer for fear of missing out? Pick three key things for the week and drop two 'just in case' ones — notice how your decisions change.",
      exampleTeen: "Signed up for every club at once and always rushing, but nothing goes well? Keep your two favourites. Better to be good at two than rushed through five."
    }
  },
  {
    id: "abundance-2", source: "abundance", tags: ["emotions","energy"],
    ru: {
      title: "Ты не отстаёшь — ты просто не паникуешь",
      essence: "Спокойствие кажется ленью, потому что мы привыкли путать напряжение с важностью.",
      why: "Нехватка ощущается электрической: кортизол, адреналин, всё срочно и всё кажется огромным. Спокойная уверенность, что всего хватит, — наоборот, похожа на тихий послеобеденный час и поэтому кажется неправильной: будто надо делать больше, будто ты отстаёшь. Но лучшие моменты — когда приходил нужный проект, когда отношения становились настоящими — часто случаются именно в спокойствии: медленнее, чем кажется продуктивным, и с меньшим числом решений. Можно мерить день не количеством сделанного, а тем, насколько ты спокоен вечером: три дела без отчаяния часто дают больше, чем десять в панике.",
      example: "Закончил день, сделав три важных дела, и грызёшь себя, что «мало»? Спроси иначе: в каком состоянии ты их делал и насколько хорошо они получились?",
      exampleTeen: "Спокойно сделал уроки и пошёл гулять, а чувство, что «надо было ещё что-то»? Это не лень. Ты просто не в панике — и голова от этого работает лучше."
    },
    en: {
      title: "You're not falling behind — you're just not panicking",
      essence: "Calm feels like laziness because we're used to confusing intensity with importance.",
      why: "Scarcity feels electric: cortisol, adrenaline, everything urgent and enormous. Calm confidence that there's enough feels like a quiet afternoon instead — and so it seems wrong, as if you should be doing more, as if you're falling behind. Yet the best moments — when the right project came, when a relationship became real — often happen in calm: moving slower than feels productive, making fewer decisions. You can measure a day not by output but by how settled you feel in the evening: three things done without desperation often give more than ten done in panic.",
      example: "Finished the day with three important things done and beating yourself up that it's 'not enough'? Ask differently: what state were you in, and how well did they turn out?",
      exampleTeen: "Calmly did your homework and went out, yet feel you 'should have done more'? That's not laziness. You're just not panicking — and your head works better for it."
    }
  },
  {
    id: "abundance-3", source: "abundance", tags: ["work"],
    ru: {
      title: "Нехватка хватает, уверенность ждёт",
      essence: "Когда веришь, что придёт хорошее, можешь позволить себе подождать именно его.",
      why: "В состоянии нехватки мозг кричит «бери сейчас, потом не будет» и выбирает маленькую награду сегодня вместо большой завтра — в деньгах, в работе, в любви, даже в том, как отвечаешь на сообщение. Уоррен Баффет читает по многу часов в день и принимает всего несколько крупных решений в год: он может ждать, потому что не боится, что последнее место в самолёте займут. Дуб растёт медленно, сорняк — быстро; угадай, кто простоит сорок лет. Это не про «сидеть на диване и ждать чуда»: работа остаётся, просто уходит судорожное «хватай всё подряд», которое приводит туда, где ты на самом деле не хотел быть.",
      example: "Берёшь первый попавшийся проект или работу, потому что «а вдруг больше не предложат»? Сформулируй, что тебе на самом деле нужно, и дай себе время дождаться подходящего.",
      exampleTeen: "Соглашаешься на первую же компанию, лишь бы не остаться одному? Лучше немного подождать и найти людей, с которыми тебе правда хорошо."
    },
    en: {
      title: "Scarcity grabs, confidence waits",
      essence: "When you trust that something good will come, you can afford to wait for the right thing.",
      why: "In a state of scarcity the brain screams 'take it now, it may be gone later' and picks a small reward today over a big one tomorrow — in money, work, love, even in how you answer a text. Warren Buffett reads for hours a day and makes only a few major decisions a year: he can wait because he isn't afraid someone will take the last seat on the plane. The oak grows slowly, the weed grows fast; guess which one is standing in forty years. This isn't about sitting on the couch waiting for a miracle: the work stays, only the frantic 'grab everything' goes — the kind that lands you in rooms you never wanted to be in.",
      example: "Taking the first project or job that comes along because 'what if nothing else comes'? Write down what you actually need and give yourself time to wait for the right one.",
      exampleTeen: "Joining the first group that'll have you just so you're not alone? Better to wait a little and find people you actually feel good with."
    }
  },
  {
    id: "kabatzinn-1", source: "kabatzinn", tags: ["growth"],
    ru: {
      title: "Куда бы ты ни шёл — ты уже там",
      essence: "Сменить место легко. Но ум, который ты везёшь с собой, едет вместе с тобой.",
      why: "Когда плохо, тянет всё поменять: работу, город, компанию, отношения. Иногда это действительно нужно. Но если дело в том, как ты смотришь, реагируешь и чего от себя ждёшь, тот же узор проявится и на новом месте — через месяц, когда пройдёт новизна. Кабат-Зинн напоминает: куда бы ты ни пошёл, ты приносишь туда себя. Поэтому сначала стоит честно разобраться, что из «плохого» живёт снаружи, а что — внутри. Это не запрет на перемены, а способ не убегать по кругу от одного и того же.",
      example: "Третья работа подряд «с токсичным начальником»? Прежде чем искать четвёртую, запиши, что повторялось во всех трёх историях — включая твою роль.",
      exampleTeen: "Хочешь сменить компанию, потому что «с ними скучно»? Сначала заметь, скучно ли тебе и одному. Может, дело не только в них."
    },
    en: {
      title: "Wherever you go, there you are",
      essence: "Changing places is easy. But the mind you carry goes along with you.",
      why: "When things feel bad, it's tempting to change everything: the job, the city, the friends, the relationship. Sometimes that really is needed. But if the cause is how you see, react and what you expect of yourself, the same pattern shows up in the new place a month later, once the novelty wears off. Kabat-Zinn's reminder: wherever you go, you bring yourself along. So first look honestly at which part of the 'bad' lives outside and which lives inside. It isn't a ban on change — it's a way to stop running in circles from the same thing.",
      example: "Third job in a row 'with a toxic boss'? Before looking for a fourth, write down what repeated in all three stories — including your own part.",
      exampleTeen: "Want to switch friend groups because 'they're boring'? First notice whether you're bored on your own too. Maybe it isn't only them."
    }
  },
  {
    id: "kabatzinn-2", source: "kabatzinn", tags: ["focus","energy","habits"],
    ru: {
      title: "Остановись на минуту",
      essence: "Посреди спешки можно просто остановиться — на несколько вдохов, ничего не исправляя.",
      why: "Почти всё время мы в режиме «делать»: одно дело тянет следующее, и день проходит на автопилоте. Остановка — самый простой вход в осознанность: замереть, почувствовать дыхание и тело, заметить, где ты и что с тобой сейчас. Это не перерыв ради отдыха и не трюк для продуктивности, а возвращение в собственную жизнь, которая идёт прямо сейчас. Хватает нескольких секунд, но делать это стоит много раз в день — тогда автопилот начинает выключаться сам.",
      example: "Перед тем как открыть почту или войти на совещание, сделай три медленных вдоха и заметь, с каким настроением ты туда идёшь.",
      exampleTeen: "Перед тем как разблокировать телефон, остановись на три вдоха: правда хочешь его открыть или руки тянутся сами?"
    },
    en: {
      title: "Stop for a moment",
      essence: "In the middle of the rush you can simply stop — for a few breaths, fixing nothing.",
      why: "Most of the time we're in 'doing' mode: one task pulls the next, and the day runs on autopilot. Stopping is the simplest door into mindfulness: pause, feel your breath and body, notice where you are and what's happening to you. It isn't a break to rest, and it isn't a productivity trick — it's coming back into your own life, which is happening right now. A few seconds is enough, but do it many times a day, and the autopilot starts switching off by itself.",
      example: "Before opening your inbox or walking into a meeting, take three slow breaths and notice the mood you're bringing in.",
      exampleTeen: "Before unlocking your phone, stop for three breaths: do you really want to open it, or are your hands just reaching for it?"
    }
  },
  {
    id: "kabatzinn-3", source: "kabatzinn", tags: ["mindset","emotions"],
    ru: {
      title: "Волны не остановить, но можно научиться сёрфингу",
      essence: "Жизнь всегда будет приносить волны. Выбор не в том, будут ли они, а в том, как ты на них стоишь.",
      why: "Проблемы, перемены, чужие решения, плохие новости — волны, которые никто не отменит. Можно тратить силы на попытки их остановить и каждый раз падать. А можно учиться держать равновесие: видеть волну заранее, не цепляться за то, как «должно было быть», и двигаться вместе с ней. Сёрфер тоже боится и тоже падает — но считает падения частью учёбы. И научиться можно только на настоящих волнах, а не дожидаясь штиля.",
      example: "Проект снова поменяли за день до сдачи? Вместо «почему опять» спроси себя: что в новой версии можно сделать хорошо за оставшееся время?",
      exampleTeen: "Тренер поставил тебя на непривычную позицию? Можно злиться всю игру, а можно принять это как новую волну и поучиться на ней держаться."
    },
    en: {
      title: "You can't stop the waves, but you can learn to surf",
      essence: "Life will always bring waves. The choice isn't whether they come, but how you stand on them.",
      why: "Problems, changes, other people's decisions, bad news — waves nobody can cancel. You can spend your strength trying to stop them and fall every time. Or you can learn balance: see the wave coming, stop clinging to how it 'should have been', and move with it. A surfer gets scared and falls too — but counts the falls as part of learning. And you can only learn on real waves, not by waiting for calm water.",
      example: "The project changed again a day before the deadline? Instead of 'why again', ask: what in the new version can I do well in the time left?",
      exampleTeen: "The coach put you in an unfamiliar position? You can be angry the whole game, or treat it as a new wave and learn to stay on it."
    }
  },
  {
    id: "kabatzinn-4", source: "kabatzinn", tags: ["emotions","mindset"],
    ru: {
      title: "Обезьянья ловушка",
      essence: "Иногда держит не ловушка, а то, что ты не можешь разжать руку.",
      why: "Есть старый способ ловить обезьян: в ящик с узким отверстием кладут банан. Обезьяна просовывает лапу, хватает его — а с кулаком лапа обратно не пролезает. Чтобы освободиться, достаточно разжать пальцы, но она не отпускает. Мы делаем так же: держимся за обиду, за правоту, за план, за образ себя — и не видим, что в ловушке нас держит сама хватка. Отпустить — не значит решить, что это неважно. Это значит перестать сжимать то, что не даёт двигаться.",
      example: "Неделю прокручиваешь спор с коллегой, в котором был прав? Спроси себя: что мне даёт эта правота сейчас — и сколько стоит её удерживать?",
      exampleTeen: "Не можешь перестать думать о том, что тебя не взяли в команду? Разожми кулак: признай, что обидно, и реши, куда направить силы дальше."
    },
    en: {
      title: "The monkey trap",
      essence: "Sometimes what holds you isn't the trap — it's that you won't open your hand.",
      why: "There's an old way to catch monkeys: put a banana in a box with a narrow hole. The monkey reaches in and grabs it — but a fist won't fit back out. To be free it only has to open its fingers, yet it won't let go. We do the same: we hold on to a grudge, to being right, to a plan, to an image of ourselves — and don't see that the grip itself is what keeps us trapped. Letting go doesn't mean deciding it doesn't matter. It means you stop squeezing what keeps you from moving.",
      example: "Replaying for a week an argument with a colleague you were right about? Ask: what does being right give me now — and what does holding on cost?",
      exampleTeen: "Can't stop thinking about not making the team? Open your hand: admit it hurts, and decide where to put your energy next."
    }
  },
  {
    id: "kabatzinn-5", source: "kabatzinn", tags: ["emotions","self-worth"],
    ru: {
      title: "Будь горой",
      essence: "Погода на горе меняется каждый час. Гора остаётся горой.",
      why: "В медитации горы представляешь себя горой: над ней проходят солнце, туман, снег и грозы, кто-то её хвалит, кто-то ругает — а она стоит. Наши настроения, мысли и чужие слова похожи на погоду: она настоящая, но она не ты. Если отождествляться с каждым облаком, тебя будет швырять весь день. Если помнить, что ты больше погоды, можно пережить бурю, не теряя себя. Устойчивость не в том, чтобы погода всегда была хорошей.",
      example: "После резкого отзыва клиента день кажется испорченным? Назови это погодой: «сейчас гроза». Она пройдёт, а ты продолжишь работу.",
      exampleTeen: "Плохая оценка испортила настроение? Это погода, а не ты. Отметь её и не давай ей решать, каким будет весь день."
    },
    en: {
      title: "Be the mountain",
      essence: "The weather on a mountain changes every hour. The mountain stays a mountain.",
      why: "In the mountain meditation you picture yourself as a mountain: sun, fog, snow and storms pass over it, some praise it, some curse it — and it stands. Our moods, thoughts and other people's words are like weather: real, but not you. If you identify with every cloud, you'll be thrown around all day. If you remember you're bigger than the weather, you can go through a storm without losing yourself. Steadiness isn't about the weather always being good.",
      example: "A harsh client review and the day feels ruined? Call it weather: 'a storm right now'. It will pass, and you'll keep working.",
      exampleTeen: "A bad grade ruined your mood? That's weather, not you. Notice it and don't let it decide what the whole day is like."
    }
  },
  {
    id: "kabatzinn-6", source: "kabatzinn", tags: ["focus","relationships"],
    ru: {
      title: "Ум новичка",
      essence: "Смотри на знакомое так, будто видишь его впервые.",
      why: "Чем лучше мы что-то знаем, тем меньше видим: дорога на работу, близкий человек, своё дело превращаются в ярлык «уже знаю». Ум новичка — готовность замечать то, что есть сейчас, а не то, что ты о нём думаешь. Тогда в привычном вдруг появляется новое: деталь, вопрос, возможность. Особенно это важно с людьми: человек, которого ты «давно знаешь», каждый день немного другой. У знатока часто меньше вариантов, чем у новичка, потому что ответ ему известен заранее.",
      example: "Назови три вещи о партнёре или коллеге, которые заметил сегодня впервые. Если не получается — завтра присмотрись.",
      exampleTeen: "Пройди привычной дорогой в школу и найди три вещи, которых раньше не замечал."
    },
    en: {
      title: "Beginner's mind",
      essence: "Look at the familiar as if you were seeing it for the first time.",
      why: "The better we know something, the less we see it: the commute, a person close to us, our own work all turn into an 'I already know' label. Beginner's mind is the willingness to notice what is here now, not what you think about it. Then something new appears in the familiar: a detail, a question, a possibility. It matters most with people: someone you've 'known for ages' is a little different every day. An expert often sees fewer options than a beginner, because the answer is known in advance.",
      example: "Name three things about your partner or a colleague you noticed today for the first time. Can't? Look more closely tomorrow.",
      exampleTeen: "Walk your usual way to school and find three things you've never noticed before."
    }
  },
  {
    id: "kabatzinn-7", source: "kabatzinn", tags: ["mindset","emotions"],
    ru: {
      title: "Поймай себя на оценке",
      essence: "Ум всё время делит мир на «нравится» и «не нравится». Просто заметить это — уже свобода.",
      why: "Если минуту понаблюдать за мыслями, видно, что почти каждая — оценка: скучно, глупо, хорошо, плохо, не то. Эти ярлыки появляются сами и окрашивают всё, что мы видим, включая нас самих. Задача не в том, чтобы перестать оценивать — так не выйдет, — а в том, чтобы замечать: «вот, снова сужу». Тогда оценка становится просто мыслью, а не правдой о мире. И не нужно судить себя за то, что судишь, — достаточно заметить и это.",
      example: "На совещании внутри уже звучит «ерунда» про чужую идею? Отметь: «оценка». И задай один вопрос, чтобы понять идею лучше.",
      exampleTeen: "Новый одноклассник сразу показался странным? Поймай эту мысль и дай ему неделю, прежде чем решать."
    },
    en: {
      title: "Catch yourself judging",
      essence: "The mind keeps sorting the world into 'like' and 'don't like'. Just noticing that is already freedom.",
      why: "Watch your thoughts for a minute and you'll see almost every one is a verdict: boring, stupid, good, bad, wrong. The labels appear on their own and colour everything we see, ourselves included. The aim isn't to stop judging — that won't work — but to notice: 'there, judging again'. Then the verdict becomes just a thought, not the truth about the world. And no need to judge yourself for judging — noticing that is enough too.",
      example: "In a meeting, a voice inside already says 'nonsense' about someone's idea? Note: 'judging'. Then ask one question to understand the idea better.",
      exampleTeen: "A new classmate seemed weird right away? Catch that thought and give them a week before deciding."
    }
  },
  {
    id: "kabatzinn-8", source: "kabatzinn", tags: ["time"],
    ru: {
      title: "Всему своё время",
      essence: "Многое раскрывается только в своём темпе, и спешка это ломает.",
      why: "Терпение — признание, что у вещей есть свой темп. Цветок не раскроется быстрее, если тянуть его за лепестки. Так же растут навыки, доверие, дети, здоровье, большие дела. Нетерпение часто значит, что ты живёшь в будущем и пропускаешь то, что происходит сейчас. Терпение — не бездействие: ты делаешь свою часть и даёшь остальному созреть. И его тоже нужно тренировать — особенно в моменты, когда хочется всё ускорить.",
      example: "Новая команда работает с тобой месяц, а доверия ещё нет? Это нормальный темп. Продолжай держать слово в мелочах.",
      exampleTeen: "Учишься играть на гитаре и за неделю не стало лучше? Пальцы и мозг растут медленнее, чем хочется. Продолжай понемногу каждый день."
    },
    en: {
      title: "Things unfold in their own time",
      essence: "Much only opens at its own pace, and rushing breaks it.",
      why: "Patience is accepting that things have their own pace. A flower won't open faster if you pull at its petals. Skills, trust, children, health and big projects grow the same way. Impatience often means you're living in the future and missing what's happening now. Patience isn't doing nothing: you do your part and let the rest ripen. And it takes practice too — especially in the moments you most want to speed everything up.",
      example: "A month with a new team and still no trust? That's a normal pace. Keep your word in small things.",
      exampleTeen: "Learning guitar and no better after a week? Fingers and brain grow slower than you'd like. Keep at it a little every day."
    }
  },
  {
    id: "kabatzinn-9", source: "kabatzinn", tags: ["relationships","self-worth","spirit"],
    ru: {
      title: "Щедрость начинается внутри",
      essence: "Дари внимание, тепло и силы — и начни с того, чтобы дать их себе.",
      why: "Кабат-Зинн предлагает щедрость как практику: давать не ради ответа и не из долга, а потому что у тебя это есть. Начинается она внутри — с того, чтобы принять себя и дать себе нужное: отдых, доброе слово, время. Тот, кто пуст, отдаёт с обидой. И давать можно не только вещи, но и присутствие: полное внимание бывает самым ценным подарком. Если ловишь себя на подсчёте, кто кому сколько дал, — хороший повод остановиться.",
      example: "Вечером дома дай партнёру или ребёнку десять минут полного внимания — без телефона и без советов.",
      exampleTeen: "Помоги другу с задачей, которую ты уже понял, ничего не ожидая взамен. И не забудь похвалить себя за то, что получилось у тебя."
    },
    en: {
      title: "Generosity starts inside",
      essence: "Give attention, warmth and energy — and start by giving them to yourself.",
      why: "Kabat-Zinn offers generosity as a practice: giving not for a return and not out of duty, but because you have it. It starts inside — with accepting yourself and giving yourself what you need: rest, a kind word, time. Someone running on empty gives with resentment. And you can give more than things: presence, full attention, is often the most valuable gift. If you catch yourself keeping score of who gave whom how much, that's a good moment to stop.",
      example: "At home tonight, give your partner or child ten minutes of full attention — no phone, no advice.",
      exampleTeen: "Help a friend with a problem you've already figured out, expecting nothing back. And don't forget to give yourself credit for what you got right."
    }
  },
  {
    id: "kabatzinn-10", source: "kabatzinn", tags: ["focus","energy","money"],
    ru: {
      title: "Добровольная простота",
      essence: "Выбери делать меньше — чтобы в том, что делаешь, быть целиком.",
      why: "Это не бедность и не отказ от всего, а сознательный выбор: не хватать каждую возможность, не соглашаться на всё интересное, не заполнять каждую минуту. Иногда приходится отказываться даже от хороших вещей, чтобы на главное оставались силы и внимание. Когда дел меньше, каждое получает больше тебя — и жизнь становится не беднее, а глубже. Главное слово тут «добровольная»: выбираешь ты сам, а не ждёшь, пока усталость выберет за тебя.",
      example: "Перед новым проектом спроси: от чего я откажусь, чтобы на это хватило сил? Если ответа нет — может, отказаться стоит от самого проекта.",
      exampleTeen: "Записался на третий кружок? Проверь, остаётся ли время просто погулять с друзьями и отдохнуть. Два занятия с удовольствием лучше трёх через силу."
    },
    en: {
      title: "Voluntary simplicity",
      essence: "Choose to do less — so you can be fully in what you do.",
      why: "This isn't poverty or giving up everything; it's a deliberate choice: not grabbing every opportunity, not saying yes to everything interesting, not filling every minute. Sometimes you have to turn down even good things so there's energy and attention left for what matters. With fewer things, each gets more of you — and life gets not poorer but deeper. The key word is 'voluntary': you choose, instead of waiting for exhaustion to choose for you.",
      example: "Before a new project, ask: what will I drop so I have the energy for this? No answer? Maybe the project is what to drop.",
      exampleTeen: "Signed up for a third club? Check there's still time just to hang out with friends and rest. Two activities you enjoy beat three you drag yourself to."
    }
  },
  {
    id: "kabatzinn-11", source: "kabatzinn", tags: ["spirit","time"],
    ru: {
      title: "Никуда не нужно приходить",
      essence: "Осознанность — не способ стать кем-то получше, а способ быть там, где ты уже есть.",
      why: "Мы привыкли всё превращать в цель: медитировать, чтобы стать спокойнее, отдыхать, чтобы потом лучше работать. Но если всё время стремиться «туда», «здесь» никогда не наступает. Кабат-Зинн предлагает парадокс: перестань пытаться куда-то попасть — и перемены начнутся сами, потому что ты наконец видишь, что происходит. Это не отказ от целей, а отказ от чувства, что настоящая жизнь начнётся потом. Ничего особенного чувствовать не нужно: если тебе сейчас скучно или тревожно — это и есть материал.",
      example: "На прогулке не считай шаги и не включай подкаст «для пользы». Просто иди и замечай, что вокруг.",
      exampleTeen: "На каникулах не пытайся «отдыхать правильно». Проведи час, ничего из него не выжимая."
    },
    en: {
      title: "Don't try to get anywhere",
      essence: "Mindfulness isn't a way to become someone better — it's a way to be where you already are.",
      why: "We're used to turning everything into a goal: meditating to become calmer, resting to work better later. But if you're always striving to get 'there', 'here' never arrives. Kabat-Zinn offers a paradox: stop trying to get somewhere, and change starts by itself, because you finally see what's going on. It isn't giving up goals — it's giving up the feeling that real life starts later. You don't need to feel anything special: if right now you're bored or anxious, that's exactly the material.",
      example: "On a walk, don't count steps or play a podcast 'to be useful'. Just walk and notice what's around you.",
      exampleTeen: "On holidays, don't try to 'rest the right way'. Spend an hour without squeezing anything out of it."
    }
  },
  {
    id: "kabatzinn-12", source: "kabatzinn", tags: ["relationships","family"],
    ru: {
      title: "Близкие — твои учителя",
      essence: "Те, с кем ты живёшь каждый день, лучше всех показывают тебе тебя.",
      why: "Кабат-Зинн называет детей учителями, которые живут с тобой: они безошибочно нажимают на твои кнопки и показывают, где ты нетерпелив, упрям или не слышишь. Так же работают партнёр, родители, брат или сестра, лучший друг. Сильное раздражение на близкого часто подсказывает, что задето что-то в тебе самом. Если смотреть на такие моменты как на урок, а не на войну, учиться можно у тех, кто рядом, каждый день. Это не значит терпеть всё — это значит смотреть и на свою половину.",
      example: "Ребёнок или партнёр опять вывел тебя из себя? Потом спроси: какую мою кнопку он нажал и почему она такая чувствительная?",
      exampleTeen: "Младший брат или сестра бесит больше всех? Подумай, что именно тебя так задевает. Может, это что-то о тебе."
    },
    en: {
      title: "The people closest to you are your teachers",
      essence: "Those you live with every day show you yourself better than anyone.",
      why: "Kabat-Zinn calls children live-in teachers: they press your buttons with perfect aim and show you where you're impatient, stubborn or not listening. A partner, parents, a brother or sister, a best friend work the same way. Strong irritation at someone close often hints that something in you got touched. If you see those moments as a lesson rather than a war, you can learn from the people around you every day. It doesn't mean putting up with everything — it means looking at your half too.",
      example: "Your child or partner got under your skin again? Afterwards, ask: which button of mine did they press, and why is it so sensitive?",
      exampleTeen: "Your little brother or sister annoys you most of all? Think about what exactly gets to you. Maybe it says something about you."
    }
  },
  {
    id: "ownership-1", source: "ownership", tags: ["leadership"],
    ru: {
      title: "Экстремальная ответственность",
      essence: "Всё, что происходит в твоей зоне, — твоё. Даже чужие ошибки.",
      why: "Когда что-то пошло не так, первая реакция — найти виноватого: подчинённого, обстоятельства, неудачу. Виллинк и Бабин предлагают противоположное: признать, что за результат отвечаешь ты, — ты мог лучше объяснить, проверить, подготовить. Это не самобичевание и не взятие на себя чужой вины ради красоты, а позиция, из которой можно что-то исправить: пока виноваты другие, ты бессилен. Парадокс в том, что человек, который открыто берёт ответственность, вызывает больше уважения, а не меньше, — и команда начинает делать так же.",
      example: "Проект сорвал сроки из-за подрядчика? Прежде чем жаловаться, спроси: как я выбирал его, что не проверил, о чём не договорился? Исправь это в следующий раз.",
      exampleTeen: "Проиграли в групповом проекте, потому что один не сделал свою часть? Подумай, что ты мог сделать: раньше спросить, разделить работу понятнее, предложить помощь."
    },
    en: {
      title: "Extreme ownership",
      essence: "Everything that happens in your world is yours. Even other people's mistakes.",
      why: "When something goes wrong, the first reflex is to find who's to blame: a team member, the circumstances, bad luck. Willink and Babin propose the opposite: accept that the result is on you — you could have explained, checked or prepared better. It isn't self-punishment or taking blame to look noble; it's the only position from which you can fix anything: while others are at fault, you're powerless. The paradox is that someone who openly takes ownership earns more respect, not less — and the team starts doing the same.",
      example: "A project missed its deadline because of a contractor? Before complaining, ask: how did I choose them, what didn't I check, what didn't I agree on? Fix that next time.",
      exampleTeen: "Your group project flopped because one person didn't do their part? Think about what you could have done: asked earlier, split the work more clearly, offered help."
    }
  },
  {
    id: "ownership-2", source: "ownership", tags: ["leadership","relationships"],
    ru: {
      title: "Нет плохих команд, есть плохие лидеры",
      essence: "Одна и та же команда проигрывает или побеждает в зависимости от того, кто её ведёт.",
      why: "В книге есть история о двух лодочных экипажах на тренировке: один всё время побеждал, другой всё время был последним. Командиров поменяли местами — и худший экипаж почти сразу начал выигрывать. Люди те же, условия те же, другой лидер и другие ожидания. Отсюда вывод: если команда плохо работает, сначала смотри не на людей, а на то, как ты ставишь задачу, чего ждёшь и во что веришь. Это касается не только начальников: семья, класс, компания друзей тоже часто живут на том уровне, который задаёт самый влиятельный человек.",
      example: "Считаешь, что команда «слабая»? Попробуй месяц ставить задачи яснее и хвалить за конкретное — и посмотри, изменится ли «слабая» команда.",
      exampleTeen: "Ты капитан, а команда «никакая»? Начни сам приходить первым и подбадривать каждого. Посмотри, что будет через пару недель."
    },
    en: {
      title: "No bad teams, only bad leaders",
      essence: "The same team loses or wins depending on who leads it.",
      why: "The book tells of two boat crews in training: one kept winning, the other kept coming last. Their leaders were swapped — and the worst crew started winning almost at once. Same people, same conditions, a different leader and different expectations. The lesson: if a team works badly, look first not at the people but at how you set the task, what you expect and what you believe. It isn't only about bosses: a family, a class or a group of friends often lives at the level set by its most influential person.",
      example: "Think your team is 'weak'? Spend a month setting clearer tasks and praising specific things — then see if the 'weak' team changes.",
      exampleTeen: "You're captain and the team is 'hopeless'? Start showing up first and cheering everyone on yourself. See what happens in a couple of weeks."
    }
  },
  {
    id: "ownership-3", source: "ownership", tags: ["leadership","boundaries"],
    ru: {
      title: "Что ты терпишь, то и становится нормой",
      essence: "Важно не то, что ты говоришь о стандартах, а то, что ты позволяешь.",
      why: "Можно сколько угодно говорить о качестве, честности и сроках. Но если ты один раз принял небрежную работу без слова, все поняли настоящий стандарт — именно этот. Люди ориентируются на то, что реально проходит, а не на лозунги. Поэтому каждое «ладно, пусть будет так» — это решение о норме на будущее. Держать стандарт не значит кричать: достаточно спокойно и каждый раз возвращать к тому, о чём договорились.",
      example: "Договорились в семье убирать за собой, но ты молча моешь чужие кружки? Норма уже другая. Спокойно верни кружку хозяину — в первый раз и каждый следующий.",
      exampleTeen: "В вашей компании принято опаздывать на час, и ты тоже стал? Скажи, что будешь ждать 15 минут, — и держи слово."
    },
    en: {
      title: "What you tolerate becomes the standard",
      essence: "What matters isn't what you say about standards but what you let slide.",
      why: "You can talk about quality, honesty and deadlines all you like. But if you accept sloppy work once without a word, everyone has learned the real standard — that one. People go by what actually passes, not by slogans. So every 'fine, let it be' is a decision about the norm going forward. Holding a standard doesn't mean shouting: it's enough to calmly bring things back to what was agreed, every single time.",
      example: "Your family agreed everyone cleans up after themselves, but you silently wash other people's mugs? The norm has already changed. Calmly hand the mug back — the first time and every time after.",
      exampleTeen: "Your friends always turn up an hour late, and now you do too? Say you'll wait 15 minutes — and stick to it."
    }
  },
  {
    id: "ownership-4", source: "ownership", tags: ["leadership","work"],
    ru: {
      title: "Поверь в «зачем»",
      essence: "Нельзя повести людей туда, во что не веришь сам. Не понимаешь зачем — спрашивай, пока не поймёшь.",
      why: "Когда тебе спускают решение, с которым ты не согласен, легко передать его дальше с интонацией «мне сказали». Команда это чувствует мгновенно и делает вполсилы. Виллинк и Бабин советуют другое: сначала разобраться, зачем это нужно, — задать вопросы, увидеть картину шире. Чаще всего причина находится, и тогда ты можешь объяснить её своими словами и вести за собой по-настоящему. А если, разобравшись, ты всё равно не согласен, — это повод честно говорить об этом наверх, а не саботировать внизу.",
      example: "Начальство ввело новый отчёт, который кажется бессмысленным? Прежде чем передать команде, спроси, какую проблему он решает. Объясни им именно это.",
      exampleTeen: "Учитель ввёл правило «телефоны в коробку на уроке»? Спроси себя или его, зачем это. Когда понимаешь причину, спорить и злиться хочется меньше."
    },
    en: {
      title: "Believe in the why",
      essence: "You can't lead people into something you don't believe in. If you don't get why, ask until you do.",
      why: "When a decision you disagree with comes down to you, it's easy to pass it on with a 'they told me to' tone. The team picks that up instantly and does it half-heartedly. Willink and Babin advise otherwise: first figure out why it's needed — ask questions, see the bigger picture. Usually there is a reason, and then you can explain it in your own words and truly lead. And if, after understanding it, you still disagree, that's a reason to say so honestly upward, not to quietly sabotage below.",
      example: "Management introduced a new report that seems pointless? Before passing it to your team, ask what problem it solves. Explain exactly that to them.",
      exampleTeen: "Your teacher brought in a 'phones in the box during class' rule? Ask yourself or them why. Once you see the reason, there's less to argue and be angry about."
    }
  },
  {
    id: "ownership-5", source: "ownership", tags: ["leadership","self-worth"],
    ru: {
      title: "Проверь своё эго",
      essence: "Гордость мешает признать ошибку и учиться. Это тихий враг ответственности.",
      why: "Эго звучит разумно: «я же профессионал», «это не моя зона», «они не поймут». Но именно оно мешает сказать «я ошибся», попросить помощи или принять чужую идею, которая лучше твоей. Уверенность нужна — без неё никто не поведёт за собой. Опасна не уверенность, а момент, когда защищать свой образ становится важнее, чем результат. Проверка простая: если тебе трудно признать ошибку, это сигнал присмотреться к себе, а не к ошибке.",
      example: "Подчинённый предложил решение лучше твоего? Скажи об этом вслух и возьми его. Команда запомнит не то, что ты был не прав, а то, как ты это принял.",
      exampleTeen: "Друг показал, как решить задачу проще, чем ты? Скажи «круто, не знал» — от этого ты станешь только сильнее."
    },
    en: {
      title: "Check your ego",
      essence: "Pride keeps you from admitting mistakes and learning. It's the quiet enemy of ownership.",
      why: "Ego sounds reasonable: 'I'm the professional', 'that's not my area', 'they wouldn't understand'. But it's exactly what stops you saying 'I was wrong', asking for help or taking someone else's better idea. Confidence is needed — without it nobody follows. The danger isn't confidence; it's the moment protecting your image matters more than the result. The test is simple: if admitting a mistake feels hard, look at yourself, not at the mistake.",
      example: "A team member suggested a better solution than yours? Say so out loud and take it. The team will remember not that you were wrong but how you handled it.",
      exampleTeen: "A friend showed you an easier way to solve a problem? Say 'cool, didn't know that' — it only makes you stronger."
    }
  },
  {
    id: "ownership-6", source: "ownership", tags: ["leadership","relationships","work"],
    ru: {
      title: "Прикрой и двигайся",
      essence: "Побеждает команда, а не «моя часть готова, остальное не моё».",
      why: "В книге это базовый боевой приём: одна группа прикрывает, пока другая продвигается, и наоборот. Без этого каждая погибает поодиночке. В жизни то же: отдел, который гордится своей идеальной частью, пока проект в целом проваливается, тоже проиграл. Легко начать соревноваться с соседями по команде и видеть в них соперников. Но главный противник снаружи — сама задача, и выиграть можно только вместе. Помочь другому продвинуться — значит продвинуться самому.",
      example: "Твоя часть проекта готова, а у коллеги завал? Вместо того чтобы ждать, предложи забрать один кусок. Сдаёте вы общий результат, а не свои части.",
      exampleTeen: "В эстафете твой этап прошёл отлично, а команда проиграла? Значит, проиграл и ты. На тренировке помоги тому, кто отстаёт."
    },
    en: {
      title: "Cover and move",
      essence: "The team wins, not 'my part's done, the rest isn't mine'.",
      why: "In the book it's a basic tactic: one group covers while the other advances, then they switch. Without it, each fails on its own. Life is the same: a department proud of its perfect piece while the whole project fails has also lost. It's easy to start competing with your own teammates and see them as rivals. But the real opponent is outside — the task itself — and you can only win together. Helping someone else move forward is moving forward yourself.",
      example: "Your part of the project is done, and a colleague is swamped? Instead of waiting, offer to take one piece. You deliver one result together, not separate parts.",
      exampleTeen: "You ran your relay leg great, but the team lost? Then you lost too. At practice, help whoever's falling behind."
    }
  },
  {
    id: "ownership-7", source: "ownership", tags: ["leadership","work","focus"],
    ru: {
      title: "Проще",
      essence: "Если люди не могут пересказать план своими словами, он развалится.",
      why: "Сложный план красиво смотрится на бумаге, но в жизни что-то всегда идёт не так — и тогда люди теряются, потому что не понимают, что главное. Простой план выдерживает хаос: каждый знает цель и свою роль и может принять решение сам. Проверка — попросить кого-то пересказать задачу. Если не получается, проблема не в нём, а в объяснении. Это касается и инструкций, и правил дома, и твоих собственных планов на день.",
      example: "Объяснил команде задачу на совещании? Попроси одного человека повторить её в двух предложениях. Если он сбивается — упрости.",
      exampleTeen: "Планируете с друзьями поездку и чат на сто сообщений? Напиши одним сообщением: куда, когда, что взять. Всё остальное — детали."
    },
    en: {
      title: "Keep it simple",
      essence: "If people can't repeat the plan in their own words, it will fall apart.",
      why: "A complex plan looks great on paper, but in real life something always goes wrong — and then people get lost because they don't know what matters most. A simple plan survives chaos: everyone knows the goal and their role and can decide on their own. The test is to ask someone to repeat the task back. If they can't, the problem isn't them but the explanation. It applies to instructions, house rules and your own plan for the day.",
      example: "Explained a task to your team in a meeting? Ask one person to repeat it in two sentences. If they stumble, simplify.",
      exampleTeen: "Planning a trip with friends and the chat has a hundred messages? Write one message: where, when, what to bring. The rest is detail."
    }
  },
  {
    id: "ownership-8", source: "ownership", tags: ["focus","productivity","emotions"],
    ru: {
      title: "Определи главное и сделай",
      essence: "Когда горит всё сразу, отступи на шаг, выбери одно самое важное, сделай его — и бери следующее.",
      why: "Под давлением хочется бросаться на всё одновременно — и в итоге ничего не получается. Виллинк советует в такой момент буквально расслабиться, оглядеться и решить: что сейчас важнее всего? Сосредоточиться на этом, довести до конца и только потом переходить к следующему. Это не про спокойные дни со списком дел, а про хаос, когда паника заставляет хватать всё подряд. Шаг назад здесь не трата времени, а единственный способ увидеть картину целиком.",
      example: "Утро понедельника: пять срочных писем, горящий отчёт и звонок клиента? Сделай вдох, выбери одно, что сильнее всего влияет на остальное, — и начни с него.",
      exampleTeen: "Перед четвертью висят три контрольные и проект? Не мечись между ними. Выбери ближайшую и самую важную, подготовься — потом следующую."
    },
    en: {
      title: "Prioritize and execute",
      essence: "When everything's on fire, step back, pick the one most important thing, do it — then the next.",
      why: "Under pressure you want to rush at everything at once — and end up getting nothing done. Willink advises, in that moment, to literally relax, look around and decide: what matters most right now? Focus on it, finish it, and only then move to the next. This isn't about calm days with a to-do list; it's about chaos, when panic makes you grab at everything. Stepping back here isn't wasted time — it's the only way to see the whole picture.",
      example: "Monday morning: five urgent emails, an overdue report and a client call? Take a breath, pick the one thing that most affects the rest — and start there.",
      exampleTeen: "End of term with three tests and a project? Don't jump between them. Pick the nearest and most important, prepare — then the next."
    }
  },
  {
    id: "ownership-9", source: "ownership", tags: ["leadership","work","relationships","communication"],
    ru: {
      title: "Объясни замысел, а не только задачу",
      essence: "Когда люди понимают «зачем», они принимают хорошие решения без тебя.",
      why: "Один человек не может контролировать всё — особенно когда события развиваются быстро. Если люди знают только «что делать», они встанут, как только ситуация изменится, и будут ждать указаний. Если они понимают замысел — какой результат нужен и почему, — они сами найдут правильный ход. Это требует доверия и чётких границ: вот цель, вот рамки, внутри решай сам. Хороший лидер делает себя всё менее нужным в мелочах, чтобы смотреть дальше.",
      example: "Поручаешь коллеге встречу с клиентом? Вместо списка фраз объясни, чего ты хочешь добиться и где границы уступок. Дальше он справится сам.",
      exampleTeen: "Оставляешь младшего брата на хозяйстве? Вместо десяти правил скажи главное: «чтобы все были целы и дома был порядок к приходу мамы»."
    },
    en: {
      title: "Explain the intent, not just the task",
      essence: "When people understand why, they make good decisions without you.",
      why: "One person can't control everything — especially when things move fast. If people know only 'what to do', they freeze the moment the situation changes and wait for orders. If they understand the intent — what result is needed and why — they find the right move themselves. It takes trust and clear limits: here's the goal, here are the boundaries, inside them you decide. A good leader makes themselves less and less needed in the details, so they can look further ahead.",
      example: "Sending a colleague to a client meeting? Instead of a script, explain what you want to achieve and how far they can give ground. They'll handle the rest.",
      exampleTeen: "Leaving your younger brother in charge? Instead of ten rules, say the main thing: 'everyone safe and the house tidy by the time mum's home'."
    }
  },
  {
    id: "ownership-10", source: "ownership", tags: ["leadership","relationships","work","communication"],
    ru: {
      title: "Веди не только вниз, но и вверх",
      essence: "Если начальник, тренер или родитель тебя не поддерживает, часть этого — на тебе: объясни лучше.",
      why: "Легко решить, что «наверху ничего не понимают». Но у них другая картина: десятки задач, другие риски, меньше деталей о твоей ситуации. Виллинк и Бабин предлагают и здесь взять ответственность: если тебе не дают нужного, значит, ты пока не показал это так, чтобы было понятно. Дай им информацию, говори на языке их целей, предлагай решение, а не жалобу. Это не подхалимство, а уважение: и вверх, и вниз ведут одинаково — объяснением и доверием.",
      example: "Руководитель не даёт бюджет на нужный инструмент? Вместо «он не понимает» покажи на одной странице, сколько времени и денег это сэкономит.",
      exampleTeen: "Родители не отпускают на поездку с друзьями? Вместо спора расскажи план: кто едет, где будете, как с тобой связаться. Им станет спокойнее."
    },
    en: {
      title: "Lead up, not only down",
      essence: "If your boss, coach or parent doesn't back you, part of that is on you: explain better.",
      why: "It's easy to decide 'they don't get it up there'. But they see a different picture: dozens of tasks, other risks, fewer details about your situation. Willink and Babin suggest taking ownership here too: if you're not getting what you need, you haven't yet shown it in a way they can understand. Give them information, speak in terms of their goals, bring a solution rather than a complaint. It isn't flattery — it's respect: you lead up and down the same way, with explanation and trust.",
      example: "Your manager won't fund a tool you need? Instead of 'they don't get it', show on one page how much time and money it saves.",
      exampleTeen: "Your parents won't let you go on a trip with friends? Instead of arguing, share the plan: who's going, where you'll be, how to reach you. They'll feel calmer."
    }
  },
  {
    id: "ownership-11", source: "ownership", tags: ["leadership","mindset"],
    ru: {
      title: "Решай без полной картины",
      essence: "Ста процентов информации не будет никогда. Решай, смотри и поправляй курс.",
      why: "Ожидание полной ясности — тоже решение, и часто худшее: пока ты ждёшь, ситуация меняется без тебя. Хороший лидер собирает столько, сколько можно за разумное время, принимает решение — и внимательно следит, что из этого выходит, готовый скорректировать. Важно не путать это с поспешностью: решать быстро не значит решать навсегда. Смелость здесь в том, чтобы действовать, зная, что можешь ошибиться, и спокойно менять курс, когда появляются новые данные.",
      example: "Не можешь выбрать между двумя поставщиками и ждёшь ещё неделю? Выбери того, что лучше по известным данным, и договорись о пробном месяце.",
      exampleTeen: "Не можешь решить, на какой кружок записаться? Выбери один на месяц. Не понравится — поменяешь, а не потеряешь полгода на сомнения."
    },
    en: {
      title: "Decide without the full picture",
      essence: "You'll never have 100% of the information. Decide, watch, and adjust course.",
      why: "Waiting for complete clarity is also a decision, and often the worst one: while you wait, the situation changes without you. A good leader gathers as much as they reasonably can in the time available, makes the call — and watches closely what comes of it, ready to correct. Don't confuse this with haste: deciding quickly doesn't mean deciding forever. The courage here is acting while knowing you might be wrong, and calmly changing course when new facts appear.",
      example: "Can't choose between two suppliers and waiting another week? Pick the better one on what you know, and agree a trial month.",
      exampleTeen: "Can't decide which club to join? Pick one for a month. If you don't like it, you'll switch — instead of losing half a year to doubt."
    }
  },
  {
    id: "ownership-12", source: "ownership", tags: ["habits","productivity","self-worth"],
    ru: {
      title: "Дисциплина — это свобода",
      essence: "Ранний подъём, режим и трудное дело первым — именно это покупает тебе свободное время и выбор.",
      why: "Дисциплину часто представляют как клетку: правила, «надо», никакой спонтанности. Виллинк видит наоборот: кто держит режим, тот свободен — у него есть время, силы, деньги и возможность выбирать. Кто живёт как хочется в моменте, вскоре оказывается в плену у дедлайнов, долгов и усталости. Дисциплина начинается с малого: встать по будильнику, сделать неприятное первым, закончить начатое. Каждый такой выбор — маленький вклад в свободу завтра.",
      example: "Каждый вечер обещаешь себе разобраться с документами «завтра»? Сделай это первым делом утром за 20 минут — и весь день будет твоим.",
      exampleTeen: "Сделай домашку сразу после школы, а не в 11 вечера. Весь вечер будет свободен — и без тревоги."
    },
    en: {
      title: "Discipline equals freedom",
      essence: "Early rising, routine and doing the hard thing first are what buy you free time and choice.",
      why: "Discipline is often pictured as a cage: rules, 'musts', no spontaneity. Willink sees the opposite: whoever keeps the routine is free — they have time, energy, money and choices. Whoever lives as they feel in the moment soon ends up captive to deadlines, debts and fatigue. Discipline starts small: get up with the alarm, do the unpleasant thing first, finish what you started. Each such choice is a small deposit in tomorrow's freedom.",
      example: "Every evening you promise yourself to sort the paperwork 'tomorrow'? Do it first thing in the morning for 20 minutes — and the whole day is yours.",
      exampleTeen: "Do your homework right after school, not at 11 pm. The whole evening is free — and worry-free."
    }
  },
  {
    id: "ownership-13", source: "ownership", tags: ["leadership","relationships"],
    ru: {
      title: "Держи равновесие противоположностей",
      essence: "Уверенный, но не самоуверенный. Твёрдый, но не жёсткий. Лидер, который умеет и следовать.",
      why: "Почти у каждого полезного качества лидера есть обратная сторона, если довести его до крайности. Уверенность превращается в высокомерие, требовательность — в давление, забота — в опеку, а умение вести — в неумение слушать. Хороший лидер всё время держит баланс: знает, когда настоять, а когда уступить, когда вмешаться, а когда отпустить. Это не середина между хорошим и плохим, а умение чувствовать, какой стороны сейчас слишком много. Проверка — спросить себя: «в какую крайность я сейчас ушёл?»",
      example: "Ты требовательный руководитель, и команда стала бояться ошибаться? Сдвинься к другой стороне: на неделю — меньше замечаний, больше вопросов.",
      exampleTeen: "Ты капитан и всё решаешь сам? Попробуй на одной тренировке дать вести другому и просто быть игроком."
    },
    en: {
      title: "Balance the opposites",
      essence: "Confident but not arrogant. Firm but not harsh. A leader who can also follow.",
      why: "Almost every useful leadership quality has a flip side when pushed to the extreme. Confidence turns into arrogance, high standards into pressure, care into micromanaging, and leading into not listening. A good leader keeps adjusting the balance: knowing when to insist and when to yield, when to step in and when to let go. It isn't a midpoint between good and bad; it's sensing which side there's too much of right now. The test: ask yourself, 'which extreme have I drifted to?'",
      example: "You're a demanding manager and the team has become afraid of mistakes? Shift to the other side: for a week, fewer remarks, more questions.",
      exampleTeen: "You're captain and decide everything yourself? At one practice, let someone else lead and just be a player."
    }
  },
  {
    id: "lastman-1", source: "lastman", tags: ["mindset"],
    ru: {
      title: "Комфорт — плохая главная цель",
      essence: "Можно построить очень удобную жизнь и потерять к ней аппетит.",
      why: "Ницше описывал «последнего человека»: того, кто больше ничего не хочет, кроме уюта и безопасности, и называет это счастьем. Сегодня это узнаваемо: работа, дом, отпуск — всё есть, а внутри пусто и непонятно почему. Ницше не был против удобства: он сам искал места, где ему легче жить и работать. Опасно другое — когда избегание неудобства становится главным принципом. Растение, которое никогда не встречает ветра, не набирает силы; так и человек без трудностей лишается условий, из которых вырастают гордость, сила и настоящее удовлетворение. Убирая весь риск, мы незаметно убираем и рост.",
      example: "Всё стабильно, но по воскресеньям вечером тоскливо? Спроси себя: когда я в последний раз делал что-то, в чём мог не справиться?",
      exampleTeen: "Всё свободное время уходит на то, что не требует усилий: сериалы, игры, ленту? Выбери одно дело, где можно и не справиться, — и попробуй."
    },
    en: {
      title: "Comfort is a poor main goal",
      essence: "You can build a very comfortable life and lose your appetite for it.",
      why: "Nietzsche described the 'last man': someone who wants nothing more than coziness and safety and calls that happiness. Today it's recognizable: job, home, holidays — it's all there, yet inside it feels empty and you can't say why. Nietzsche wasn't against comfort: he himself looked for places where living and working were easier for him. The danger is when avoiding discomfort becomes the main principle. A plant that never meets wind never gains strength; likewise a person without difficulty loses the conditions that pride, strength and real satisfaction grow from. Removing all risk, we quietly remove growth too.",
      example: "Everything's stable, but Sunday evenings feel bleak? Ask yourself: when did I last do something I might fail at?",
      exampleTeen: "All your free time goes on things that take no effort: shows, games, the feed? Pick one thing where you might not succeed — and try it."
    }
  },
  {
    id: "lastman-2", source: "lastman", tags: ["spirit","emotions"],
    ru: {
      title: "Боль со смыслом легче боли без смысла",
      essence: "У кого есть «зачем», тот вынесет почти любое «как».",
      why: "Обычная жизнь не избавляет от трудностей: всё равно рано вставать, сидеть на скучных встречах, терпеть тяжёлые разговоры. Разница в том, служит ли это чему-то, что тебе важно. Бегун на марафоне жалуется на боль меньше, чем человек, который ненавидит дорогу на работу: одно страдание выбрано и куда-то направлено, другое просто случается. Эту мысль Ницше позже развил Виктор Франкл, наблюдая, кто выживает в самых тяжёлых условиях. Это не значит, что любую боль надо терпеть ради смысла, — но если трудно в любом случае, лучше пусть трудно будет ради своего.",
      example: "Работа выматывает, а ради чего — уже не помнишь? Запиши, чему она служит в твоей жизни. Если ответа нет, это повод что-то менять — либо работу, либо то, ради чего ты её делаешь.",
      exampleTeen: "Тренировки по утрам кажутся мукой? Вспомни, ради чего ты начал: турнир, команда, хочется стать сильнее. С ясным «зачем» вставать легче."
    },
    en: {
      title: "Pain with meaning is easier than pain without it",
      essence: "Whoever has a why can bear almost any how.",
      why: "An ordinary life doesn't get rid of difficulty: you still get up early, sit through dull meetings, endure hard conversations. The difference is whether it serves something you care about. A marathon runner complains about pain less than someone who dreads the commute: one suffering is chosen and pointed somewhere, the other just happens. Viktor Frankl later developed Nietzsche's thought, watching who survives the harshest conditions. It doesn't mean every pain must be endured for a meaning — but if things are going to be hard anyway, let them be hard for something that's yours.",
      example: "Work wears you out, and you no longer remember what for? Write down what it serves in your life. If there's no answer, that's a reason to change something — either the work or what you do it for.",
      exampleTeen: "Morning practice feels like torture? Remember why you started: a tournament, the team, wanting to get stronger. With a clear 'why', getting up is easier."
    }
  },
  {
    id: "lastman-3", source: "lastman", tags: ["spirit"],
    ru: {
      title: "Счастье — побочный продукт",
      essence: "За счастьем нельзя гнаться. Его можно только заработать — делом, борьбой, любовью.",
      why: "«Последний человек» считает счастье чувством, которое можно получить: купить, съесть, посмотреть. Поэтому он гонится за маленькими удовольствиями — и они быстро заканчиваются. Ницше видел иначе: настоящая радость приходит как следствие — когда ты создаёшь, преодолеваешь, любишь, становишься кем-то. Удовольствие от того, что ты должен, и удовлетворение от трудной, самим выбранной задачи — разные вещи, и путать их опасно. И радость с трудностью не разделить: пытаясь убрать всё неприятное, ты убираешь и то, что делает жизнь полной. Поэтому лучший вопрос не «как стать счастливым?», а «чему стоит отдать себя?».",
      example: "Отпуск закончился, а радости хватило на два дня? Вспомни, когда ты был по-настоящему доволен собой, — скорее всего, после трудного дела, а не после покупки.",
      exampleTeen: "Новая игра радует неделю, а гордость за собранную своими руками модель или выученную песню — гораздо дольше. Заметь разницу."
    },
    en: {
      title: "Happiness is a byproduct",
      essence: "You can't chase happiness. You can only earn it — through work, struggle, love.",
      why: "The 'last man' treats happiness as a feeling you can get: buy it, eat it, watch it. So he chases small pleasures — and they run out fast. Nietzsche saw it differently: real joy arrives as a consequence — when you create, overcome, love, become someone. The pleasure of doing what you must and the satisfaction of finishing a hard task you chose yourself are different things, and confusing them is dangerous. And joy can't be separated from difficulty: trying to remove everything unpleasant, you remove what makes life full too. So the better question isn't 'how do I become happy?' but 'what is worth giving myself to?'.",
      example: "The holiday's over and the joy lasted two days? Remember when you were truly pleased with yourself — most likely after something hard, not after a purchase.",
      exampleTeen: "A new game makes you happy for a week, but pride in a model you built or a song you learned lasts much longer. Notice the difference."
    }
  },
  {
    id: "lastman-4", source: "lastman", tags: ["growth","self-worth"],
    ru: {
      title: "Перерастай себя",
      essence: "Стать собой — не найти себя однажды, а всё время вырастать из того, кем ты был.",
      why: "Ницше просил стать тем, кто ты есть, — не тем, кем тебе сказали быть, а тем, кто ты под всеми подражаниями. Но это не находка, а процесс: он называл его самопреодолением. Старые ценности и привычки отживают, и новые приходится строить самому — чужие не подойдут по размеру. Проще поддерживать сложившуюся жизнь, чем строить свою, поэтому многие пропускают эту внутреннюю работу. Перерастать себя не значит отвергать прошлое: прежний ты был нужен, чтобы дойти сюда. Но если ты сегодня думаешь и живёшь точно так же, как пять лет назад, стоит спросить, что ты перестал в себе растить.",
      example: "Ты до сих пор держишься взглядов и правил, которые выбрал десять лет назад? Пересмотри одно: подходит ли оно тому, кем ты стал?",
      exampleTeen: "Тебе всё ещё нравится то, что нравится друзьям, или ты уже понял, что тебе по-настоящему интересно? Попробуй одно своё, даже если это не «в тренде»."
    },
    en: {
      title: "Outgrow yourself",
      essence: "Becoming yourself isn't finding yourself once — it's constantly growing out of who you were.",
      why: "Nietzsche asked us to become who we are — not who we were told to be, but who we are beneath all the imitation. But it's a process, not a discovery: he called it self-overcoming. Old values and habits outlive their use, and new ones have to be built by you — borrowed ones won't fit. It's easier to maintain the life you've got than to build your own, so many people skip this inner work. Outgrowing yourself doesn't mean rejecting the past: your former self was needed to get you here. But if you think and live exactly as you did five years ago, it's worth asking what you've stopped growing in yourself.",
      example: "Still holding views and rules you chose ten years ago? Review one: does it fit who you've become?",
      exampleTeen: "Do you still like things because your friends like them, or have you figured out what really interests you? Try one thing of your own, even if it isn't 'trending'."
    }
  },
  {
    id: "lastman-5", source: "lastman", tags: ["focus","spirit"],
    ru: {
      title: "Собери себя в одно целое",
      essence: "Жизнь, разбросанная по десятку дел и ролей, распадается на части. Нужна одна нить, которая их связывает.",
      why: "Ницше с ужасом писал, что видит вокруг не людей, а обломки — фрагменты и случайности, которые не складываются в целое. Сегодня это знакомо: мы разбросаны по приложениям, обязанностям и ролям, и в каждой — немного другой человек. Каждая часть по отдельности может быть в порядке, но вместе они не образуют жизни, которую ты бы назвал своей. Собирает человека общая цель или задача — то, ради чего стоит отказаться от части лишнего. Это не значит иметь одну роль: можно быть родителем, специалистом и другом. Но полезно знать, что из этого объединяет остальное.",
      example: "Работа, семья, подработка, спорт, чаты — и всё по чуть-чуть? Попробуй сформулировать одну фразу: ради чего всё это вместе. Что в неё не помещается — кандидат на отказ.",
      exampleTeen: "Учёба, три кружка, пять чатов и куча игр? Подумай, что из этого правда твоё, а что просто заполняет время."
    },
    en: {
      title: "Gather yourself into one whole",
      essence: "A life scattered across a dozen tasks and roles falls into pieces. You need one thread that ties them together.",
      why: "Nietzsche wrote with horror that around him he saw not people but fragments — pieces and accidents that never add up to a whole. Today it's familiar: we're scattered across apps, obligations and roles, and in each one we're a slightly different person. Each part may be fine on its own, but together they don't make a life you'd call your own. What gathers a person is a shared aim or task — something worth dropping some of the excess for. It doesn't mean having one role: you can be a parent, a professional and a friend. But it helps to know which of them ties the rest together.",
      example: "Work, family, side job, sport, chats — a little of everything? Try writing one sentence: what it's all for together. Whatever doesn't fit is a candidate to drop.",
      exampleTeen: "School, three clubs, five group chats and a pile of games? Think about which of these is really yours and which just fills time."
    }
  },
  {
    id: "lastman-6", source: "lastman", tags: ["growth","habits"],
    ru: {
      title: "Выбирай свои трудности сам",
      essence: "Не выберешь вызов сам — жизнь назначит его тебе: стрессом, скукой и сожалением.",
      why: "Избежать трудностей нельзя — можно только решить, какие они будут. Если не выбирать их сознательно, они приходят сами: в виде стресса от нелюбимого дела, скуки и сожалений о несделанном. Выбранная трудность — проект, который пугает, творческая работа, сложная цель без гарантий — тоже тяжела, но она что-то в тебе строит. Для этого не нужно бросать работу или переворачивать жизнь: достаточно одного дела, которое требует от тебя многого и не имеет коротких путей. Будет неприятно, захочется отступить в привычное. Именно в этот момент и стоит продолжить — и заодно убрать мелкие удовольствия, которые ничего у тебя не просят и ничего не дают.",
      example: "Давно думаешь о своём проекте, но «не время»? Выдели на него два вечера в неделю на ближайший месяц. Это и есть выбранная трудность.",
      exampleTeen: "Хочешь выступить на школьном концерте, но страшно? Запишись. Волнение пройдёт, а смелость останется."
    },
    en: {
      title: "Choose your struggles yourself",
      essence: "If you don't choose your challenge, life will assign one: as stress, boredom and regret.",
      why: "You can't avoid difficulty — you can only decide what it will be. If you don't choose it deliberately, it arrives on its own: as stress from work you don't love, boredom and regret over what you never did. A chosen difficulty — a project that scares you, creative work, a hard goal with no guarantees — is also hard, but it builds something in you. You don't need to quit your job or turn your life upside down: one thing that asks a lot of you and has no shortcuts is enough. It will feel bad, and you'll want to retreat into the familiar. That's exactly the moment to keep going — and to cut the small pleasures that ask nothing of you and give nothing back.",
      example: "Been thinking about your own project for ages, but 'it's not the right time'? Give it two evenings a week for the next month. That's a chosen struggle.",
      exampleTeen: "Want to perform at the school concert but scared? Sign up. The nerves will pass; the courage will stay."
    }
  },
  {
    id: "sixmonths-1", source: "sixmonths", tags: ["mindset"],
    ru: {
      title: "Поверь на срок",
      essence: "Убеждение не обязательно сначала доказывать. Его можно принять как эксперимент со сроком — и судить по результату.",
      why: "В 28 лет Уильям Джеймс был в тяжёлом кризисе: нелюбимый диплом врача, родительский дом, ощущение тупика. Прочитав философа Ренувье, он решил: до следующего года буду считать, что свобода воли не иллюзия, — и посмотрю, что будет. Дальше были Гарвард, «Принципы психологии» и роль одного из основателей современной психологии. Сила этого шага в том, что он обходит бесконечный спор с собой: «я не такой человек», «у меня не получится» — это тоже убеждения, просто их никто не проверял. Срок делает решение безопасным: ты не клянёшься навсегда, а ставишь опыт. Важно, что вера здесь — не самовнушение, а рабочая гипотеза: ты действуешь так, будто она верна, и честно смотришь на факты в конце.",
      example: "Уверен, что «не умеешь продавать»? Реши: следующие три месяца я считаю, что умею, — и действую соответственно: звоню, предлагаю, прошу. В конце посмотри на цифры, а не на ощущения.",
      exampleTeen: "Думаешь, что «не создан для математики»? Попробуй четверть вести себя как человек, у которого получится: решать каждый день по чуть-чуть и задавать вопросы. Оценки в конце скажут больше, чем старая уверенность."
    },
    en: {
      title: "Believe it for a set time",
      essence: "A belief doesn't have to be proven first. You can adopt it as an experiment with a deadline — and judge it by the results.",
      why: "At 28, William James was in a deep crisis: a medical degree he didn't want, his parents' house, a sense of a dead end. After reading the philosopher Renouvier, he decided: until next year, I'll assume free will is no illusion — and see what happens. What followed was Harvard, The Principles of Psychology and a place among the founders of modern psychology. The power of this move is that it sidesteps the endless argument with yourself: 'I'm not that kind of person', 'it won't work for me' are beliefs too — nobody ever tested them. The deadline makes the decision safe: you aren't swearing an oath forever, you're running an experiment. The belief here isn't self-hypnosis but a working hypothesis: you act as if it's true and honestly look at the facts at the end.",
      example: "Sure you're 'bad at selling'? Decide: for the next three months I assume I can — and act accordingly: call, pitch, ask. At the end, look at the numbers, not the feelings.",
      exampleTeen: "Think you're 'not a maths person'? For one term, act like someone who'll get it: a little practice every day, and ask questions. Your grades at the end will say more than the old belief."
    }
  },
  {
    id: "sixmonths-2", source: "sixmonths", tags: ["emotions","habits"],
    ru: {
      title: "Сначала действие — потом чувство",
      essence: "Не жди, пока почувствуешь себя готовым. Чувство приходит после того, как начал.",
      why: "Мы привыкли думать, что сначала нужно захотеть, вдохновиться, почувствовать уверенность — а потом действовать. Уильям Джеймс заметил обратное: мы грустим отчасти потому, что плачем; тело идёт первым, чувство догоняет. Поэтому ждать, когда почувствуешь себя писателем, чтобы начать писать, — значит ждать не того: это чувство появляется у тех, кто уже пишет. Действие нам подчиняется напрямую, а чувство — нет; но, управляя действием, мы косвенно управляем и чувством. Это не значит игнорировать эмоции или заставлять себя силой: речь о маленьком первом шаге, который делаешь, не дожидаясь настроения, — и который часто это настроение создаёт.",
      example: "Нет настроения на тренировку после работы? Договорись с собой только переодеться и сделать пять минут разминки. Чаще всего желание появится уже на третьей минуте.",
      exampleTeen: "Не хочется садиться за доклад, «нет вдохновения»? Напиши одно предложение, любое. Вдохновение обычно приходит на втором абзаце, а не до первого."
    },
    en: {
      title: "Action first, feeling follows",
      essence: "Don't wait to feel ready. The feeling arrives after you've started.",
      why: "We're used to thinking we first need to want it, get inspired, feel confident — and then act. William James noticed the reverse: we feel sorry partly because we cry; the body goes first and the feeling catches up. So waiting to feel like a writer before you write is waiting for the wrong thing: that feeling shows up in people who already write. Action obeys us directly, feeling doesn't; but by steering the action, we indirectly steer the feeling. It doesn't mean ignoring emotions or forcing yourself: it's about a small first step you take without waiting for the mood — and which often creates the mood.",
      example: "No mood for a workout after work? Agree with yourself only to change and do five minutes of warm-up. Most often the desire shows up by minute three.",
      exampleTeen: "Don't feel like starting your report, 'no inspiration'? Write one sentence, any sentence. Inspiration usually comes in the second paragraph, not before the first."
    }
  },
  {
    id: "sixmonths-3", source: "sixmonths", tags: ["growth","habits","self-worth"],
    ru: {
      title: "Чувство самозванца — значит, работает",
      essence: "Когда новое поведение спорит со старым образом себя, становится неуютно. Это не знак остановиться, а знак, что ты меняешься.",
      why: "Через пару недель новой привычки часто приходит странное чувство: будто притворяешься. Ты уже бегаешь, пишешь или встаёшь рано, а внутренний голос говорит: «это не ты». Психолог Леон Фестингер назвал это когнитивным диссонансом: поведение и образ себя расходятся, и что-то одно должно уступить. Большинство в этот момент сдаётся — и уступает поведение. Но если продолжать, уступит образ: дискомфорт — это и есть перестройка. Тут же подстерегает вторая ловушка — пропуск: «один раз не считается». Джеймс был строг и советовал не делать исключений, пока привычка не укоренится; исследования мягче — один пропуск почти ничего не ломает. Работает оба: не позволяй пропускам копиться и после сбоя возвращайся как можно скорее, пусть даже совсем маленьким повтором.",
      example: "Месяц ведёшь блог и чувствуешь себя «не настоящим автором»? Это нормально. Продолжай публиковать — через полгода ты будешь человеком, который пишет, без кавычек.",
      exampleTeen: "Начал ходить в спортзал и кажется, что все видят, что ты новичок? Это пройдёт, если не бросишь. Пропустил тренировку — приди на следующую, даже на полчаса."
    },
    en: {
      title: "Feeling like a fake means it's working",
      essence: "When new behaviour clashes with your old self-image, it feels uncomfortable. That's not a sign to stop — it's a sign you're changing.",
      why: "A couple of weeks into a new habit, a strange feeling often arrives: as if you're pretending. You already run, write or get up early, yet an inner voice says 'this isn't you'. The psychologist Leon Festinger called it cognitive dissonance: behaviour and self-image disagree, and one of them has to give. Most people quit at this point — and the behaviour gives way. But if you keep going, the self-image gives way instead: the discomfort is the rebuilding. A second trap waits here too — the missed day: 'just this once doesn't count'. James was strict and advised no exceptions until the habit takes root; research is gentler — a single miss barely breaks anything. Both hold: don't let misses pile up, and after a slip come back as soon as you can, even with a tiny repetition.",
      example: "A month into your blog and you feel like 'not a real writer'? That's normal. Keep publishing — in six months you'll be someone who writes, no quote marks.",
      exampleTeen: "Started going to the gym and it feels like everyone can see you're new? That passes if you don't quit. Missed a session? Go to the next one, even for half an hour."
    }
  },
  {
    id: "undergoing-1", source: "undergoing", tags: ["growth","spirit"],
    ru: {
      title: "Не застревай в одном состоянии",
      essence: "Жизнь — это переход из состояния в состояние. Попытка остановиться в одном, даже хорошем, — тихий способ перестать жить.",
      why: "Писательница Анаис Нин заметила: люди терпят неудачу, когда выбирают одно состояние и пытаются в нём остаться. Мы хотим заморозить удачный период — работу, где всё понятно, отношения, где спокойно, роль, в которой нас хвалят, — и стоять так всегда. Но жизнь складывается из смены состояний: радость и потеря, подъём и усталость, привязанность и разлука. Пытаясь удержать одно, мы начинаем защищать его от перемен — и перестаём расти, рисковать, пробовать. Это не значит гнаться за переменами ради перемен или не ценить хорошее. Это значит держать хорошее легко и не путать временную остановку с местом, где нужно провести всю жизнь. Счастье Лоуренса — не точка, куда приходят, а движение через эти состояния.",
      example: "Пять лет на удобной должности, где всё знакомо, и страшно что-то менять? Спроси себя: я здесь, потому что расту, или потому что боюсь выйти из привычного?",
      exampleTeen: "Привык быть «лучшим в классе по рисованию» и не идёшь в художественную школу, где будешь одним из многих? Может, пора выйти из удобного состояния и снова стать учеником."
    },
    en: {
      title: "Don't get stuck in one state",
      essence: "Life is a passage from state to state. Trying to stop in one, even a good one, is a quiet way of ceasing to live.",
      why: "The writer Anaïs Nin observed that people fail when they choose one state and try to remain in it. We want to freeze a good period — a job where everything is clear, a relationship where it's calm, a role we're praised for — and stay there forever. But life is made of changing states: joy and loss, rise and fatigue, closeness and parting. Holding on to one, we start defending it from change — and stop growing, risking, trying. It doesn't mean chasing change for its own sake or not valuing the good. It means holding the good lightly and not mistaking a temporary stop for the place to spend your whole life. Lawrence's happiness isn't a point you arrive at; it's the movement through these states.",
      example: "Five years in a comfortable role where everything is familiar, and changing anything feels scary? Ask yourself: am I here because I'm growing, or because I'm afraid to leave the familiar?",
      exampleTeen: "Used to being 'the best at drawing in class', so you avoid the art school where you'd be one of many? Maybe it's time to leave the comfortable state and be a learner again."
    }
  },
  {
    id: "undergoing-2", source: "undergoing", tags: ["self-worth"],
    ru: {
      title: "Посмотри, чем ты гордишься",
      essence: "Оглянись: больше всего гордишься обычно тем, что было трудно. Это подсказка, что выбирать сейчас.",
      why: "Если вспомнить, чем ты по-настоящему гордишься, почти никогда это не будут лёгкие времена. Это работа, которая чуть не сломала, отношения, которые потребовали всего, провал, после которого пришлось строить заново. Тогда это ощущалось как боль, но именно это сделало тебя тобой. Хемингуэй писал, что мир ломает каждого, и многие потом становятся крепче в местах излома. Это не значит, что боль хороша сама по себе или что её надо искать: трудность без смысла остаётся просто страданием. Но этот взгляд назад даёт честный компас для решений сейчас: когда выбираешь между лёгким и тем, что потребует тебя целиком, спроси, о чём из этого ты будешь рад рассказать через десять лет.",
      example: "Выбираешь между спокойным проектом и тем, который пугает, но очень хочется? Представь себя через десять лет и спроси, какой из двух ты захочешь вспоминать.",
      exampleTeen: "Можно остаться в запасе или попробоваться в основной состав и, может, проиграть место. Вспомни, какие твои победы ты помнишь лучше всего, — лёгкие или трудные?"
    },
    en: {
      title: "Look at what you're proud of",
      essence: "Look back: what you're proudest of is usually what was hard. That's a hint for what to choose now.",
      why: "If you recall what you're truly proud of, it's almost never the easy times. It's the job that nearly broke you, the relationship that demanded everything, the failure after which you had to rebuild. Back then it felt like pain, but it's what made you you. Hemingway wrote that the world breaks everyone, and afterwards many are strong at the broken places. It doesn't mean pain is good in itself or that you should seek it: difficulty without meaning is just suffering. But this look back gives an honest compass for choices now: when you're choosing between the easy thing and the one that will take all of you, ask which you'll be glad to tell about in ten years.",
      example: "Choosing between a calm project and one that scares you but you really want? Picture yourself ten years from now and ask which of the two you'll want to remember.",
      exampleTeen: "You can stay on the bench or try out for the starting line-up and maybe lose your spot. Think about which of your wins you remember best — the easy ones or the hard ones?"
    }
  },
  {
    id: "aurelius-1", source: "aurelius", tags: ["emotions","communication","self-worth"],
    ru: {
      title: "Лучшая месть — не стать таким же",
      essence: "Когда тебя задели, главная победа — не ответить тем же.",
      why: "Обида толкает отплатить той же монетой: съязвить, унизить, ударить словом побольнее. В этот момент кажется, что ты восстанавливаешь справедливость, а на деле ты позволяешь обидчику решать, каким тебе быть. Если ты ответил грубостью на грубость, у него стало на одного единомышленника больше. Это не значит молчать и терпеть: можно твёрдо сказать «так со мной нельзя» и уйти. Разница в том, что ты действуешь по своим правилам, а не по его.",
      example: "Коллега на встрече язвительно прошёлся по твоей работе. Вместо ответной колкости спокойно скажи: «По сути замечания согласен, а тон давай оставим» — и вернись к делу.",
      exampleTeen: "Одноклассник выложил обидный мем про тебя. Самый сильный ход — не делать мем в ответ, а сказать ему лично, что это не смешно, и не опускаться до его уровня."
    },
    en: {
      title: "The best revenge is not to become like them",
      essence: "When someone hurts you, the real win is not paying them back in kind.",
      why: "Hurt pushes you to hit back the same way: a sharper jab, a bigger put-down. In that moment it feels like justice, but really you're letting the other person decide who you'll be. Answer rudeness with rudeness and there are now two rude people instead of one. This doesn't mean staying silent and taking it: you can say firmly 'you can't talk to me like that' and walk away. The difference is that you act by your own rules, not theirs.",
      example: "A colleague makes a snide remark about your work in a meeting. Instead of a jab back, say calmly: 'I agree with the point, let's drop the tone' — and get back to the task.",
      exampleTeen: "A classmate posts a mean meme about you. The strongest move isn't a meme back — it's telling them in person it isn't funny and refusing to sink to their level."
    }
  },
  {
    id: "aurelius-2", source: "aurelius", tags: ["time","spirit","focus"],
    ru: {
      title: "Помни, что жизнь конечна",
      essence: "Мысль о конце жизни не пугает, а помогает отбросить лишнее.",
      why: "Мы живём так, будто впереди бесконечно много времени, поэтому откладываем важное и тратим дни на обиды, споры и мелочи. Стоики советовали регулярно вспоминать, что жизнь может закончиться в любой момент. Это не про страх и не про мрачность: такая мысль работает как фильтр. Рядом с ней пустой спор теряет вес, а невысказанное «спасибо» или «прости» становится срочным. Вопрос не «сколько мне осталось», а «стоит ли то, чем я занят, моей жизни».",
      example: "Ты неделю не разговариваешь с братом из-за глупой ссоры. Спроси себя: если бы это был последний месяц, ты бы так его провёл? Позвони сегодня.",
      exampleTeen: "Ты весь вечер листаешь ленту, хотя давно собирался позвать друга погулять. Время с людьми не копится на потом — напиши ему сейчас."
    },
    en: {
      title: "Remember that life is finite",
      essence: "Thinking about the end doesn't frighten — it helps you drop what doesn't matter.",
      why: "We live as if we had endless time, so we put off what matters and spend our days on grudges, arguments and trivia. The Stoics advised reminding yourself regularly that life could end at any moment. This isn't about fear or gloom: the thought works as a filter. Next to it, a pointless argument loses its weight, and an unsaid 'thank you' or 'sorry' becomes urgent. The question isn't 'how long do I have' but 'is what I'm doing worth my life'.",
      example: "You haven't spoken to your brother for a week over a silly fight. Ask yourself: if this were the last month, would you spend it like this? Call today.",
      exampleTeen: "You've spent the whole evening scrolling, though you've been meaning to ask a friend to hang out. Time with people doesn't save up for later — text them now."
    }
  },
  {
    id: "aurelius-3", source: "aurelius", tags: ["mindset","growth","emotions"],
    ru: {
      title: "Препятствие становится дорогой",
      essence: "То, что мешает делу, само может стать делом.",
      why: "Обычно мы видим помеху как стену: пока её нет, можно жить, а с ней — нельзя. Марк Аврелий предлагал другой взгляд: каждое препятствие — это материал для какой-то добродетели. Грубый человек — повод потренировать терпение, провал — смелость начать заново, нехватка денег — смекалку. Это не то же самое, что искать обходной путь: иногда обхода нет, и тогда сама трудность становится упражнением. Ты не можешь выбрать препятствие, но можешь выбрать, чему оно тебя научит.",
      example: "Проект урезали вдвое по бюджету. Вместо того чтобы считать дни до краха, спроси: что здесь можно сделать проще и лучше, чем было задумано?",
      exampleTeen: "Ты сломал руку перед сезоном. Пока нельзя играть, можно смотреть записи игр и учиться читать поле — вернёшься умнее."
    },
    en: {
      title: "The obstacle becomes the way",
      essence: "What stands in the way of the work can become the work.",
      why: "We usually see an obstacle as a wall: without it life works, with it it doesn't. Marcus Aurelius offered another view: every obstacle is material for some virtue. A rude person is a chance to practise patience, a failure is a chance for the courage to start again, a lack of money a chance for ingenuity. This isn't the same as looking for a way around: sometimes there's no way around, and then the difficulty itself becomes the exercise. You can't choose the obstacle, but you can choose what it teaches you.",
      example: "Your project's budget got cut in half. Instead of counting down to failure, ask: what here can be done simpler and better than planned?",
      exampleTeen: "You broke your arm before the season. While you can't play, watch game footage and learn to read the field — you'll come back smarter."
    }
  },
  {
    id: "aurelius-4", source: "aurelius", tags: ["mindset","emotions","spirit"],
    ru: {
      title: "Взгляд сверху",
      essence: "Посмотри на проблему с высоты — и она примет настоящий размер.",
      why: "Когда мы внутри проблемы, она занимает всё поле зрения и кажется огромной. Стоики предлагали упражнение: мысленно подняться выше — над комнатой, городом, страной, а потом посмотреть сквозь годы. С высоты видно, сколько людей прямо сейчас переживают похожее и сколько похожих бурь уже прошло. Это не обесценивает чувства: проблема реальна, но перестаёт быть всем миром. С этого расстояния проще понять, что действительно важно, а что раздуто волнением.",
      example: "Ты не спишь из-за неудачной презентации. Представь, как этот день выглядит из следующего года: скорее всего, ты едва его вспомнишь.",
      exampleTeen: "Ты весь день переживаешь, что неловко ответил у доски. Подумай, сколько таких моментов было у всего класса за год — кто их помнит?"
    },
    en: {
      title: "The view from above",
      essence: "Look at a problem from high up — and it shrinks to its real size.",
      why: "When we're inside a problem, it fills our whole view and seems enormous. The Stoics suggested an exercise: rise in your mind above the room, the city, the country, and then look across the years. From up there you see how many people are going through something similar right now and how many such storms have already passed. This doesn't dismiss your feelings: the problem is real, but it stops being the whole world. From that distance it's easier to tell what truly matters and what worry has blown up.",
      example: "You can't sleep after a presentation went badly. Picture this day from a year from now: you'll most likely barely remember it.",
      exampleTeen: "You've worried all day about an awkward answer in front of the class. Think how many moments like that the whole class has had this year — who remembers them?"
    }
  },
  {
    id: "aurelius-5", source: "aurelius", tags: ["focus","relationships","mindset","friendship"],
    ru: {
      title: "Не гадай, что думают другие",
      essence: "Время на догадки о чужих мыслях отнято у твоего дела.",
      why: "«Что он имел в виду?», «Она на меня обиделась?», «Что про меня подумали?» — такие вопросы могут крутиться часами. Проблема в том, что ответа у тебя нет: ты достраиваешь чужие мысли из своих страхов. Марк Аврелий советовал не тратить на это жизнь, кроме случаев, когда от этого зависит общее дело. Если важно знать — спроси прямо. Если не важно — вернись к тому, что зависит от тебя.",
      example: "Начальник коротко ответил «ок» на твоё письмо, и ты полдня гадаешь, недоволен ли он. Либо спроси одной фразой, либо займись следующей задачей.",
      exampleTeen: "Друг не ответил смайликом на твоё сообщение, и ты уже придумал, что он злится. Спроси его лично или просто подожди — скорее всего, он занят."
    },
    en: {
      title: "Don't guess what others are thinking",
      essence: "Time spent guessing other people's thoughts is taken from your own work.",
      why: "'What did they mean?', 'Are they upset with me?', 'What do they think of me?' — questions like these can spin for hours. The trouble is you don't have the answer: you're filling in other people's thoughts from your own fears. Marcus Aurelius advised not spending your life on it, except where the common work depends on it. If it matters to know, ask directly. If it doesn't, get back to what's yours to do.",
      example: "Your boss replied 'ok' to your email, and you've spent half the day wondering if they're unhappy. Either ask in one sentence or move on to the next task.",
      exampleTeen: "A friend didn't react to your message, and you've already decided they're angry. Ask them in person or just wait — they're most likely busy."
    }
  },
  {
    id: "aurelius-6", source: "aurelius", tags: ["emotions","health","mindset"],
    ru: {
      title: "Боль либо терпима, либо проходит",
      essence: "Большинство трудностей можно вынести, а невыносимое не длится долго.",
      why: "В тяжёлый момент к самой боли добавляется страх: «я этого не выдержу», «это никогда не кончится». Этот страх часто тяжелее, чем сама боль. Марк Аврелий, который много болел, напоминал себе: если боль можно терпеть — значит, я её вытерплю; если нельзя — значит, она скоро закончится. Мысль помогает перестать бороться с тем, что уже происходит, и прожить трудный отрезок шаг за шагом. Это не про то, чтобы терпеть то, что можно исправить, — к врачу и за помощью идти нужно.",
      example: "Тяжёлая неделя: дедлайн, болеет ребёнок, ты не высыпаешься. Не думай про всю неделю — проживи сегодняшний вечер, потом следующее утро.",
      exampleTeen: "Последний круг на тренировке, ноги горят. Не думай «я не добегу» — добеги до следующего столба, потом до следующего."
    },
    en: {
      title: "Pain is either bearable or it passes",
      essence: "Most hardships can be borne, and what's unbearable doesn't last long.",
      why: "In a hard moment, fear piles on top of the pain itself: 'I can't take this', 'this will never end'. That fear is often heavier than the pain. Marcus Aurelius, who was often ill, reminded himself: if the pain can be borne, I'll bear it; if it can't, it will soon be over. The thought helps you stop fighting what's already happening and get through the hard stretch step by step. It's not about putting up with what can be fixed — you should still see a doctor and ask for help.",
      example: "A tough week: a deadline, a sick child, not enough sleep. Don't think about the whole week — get through this evening, then tomorrow morning.",
      exampleTeen: "Last lap at practice and your legs are burning. Don't think 'I won't make it' — run to the next post, then the next."
    }
  },
  {
    id: "aurelius-7", source: "aurelius", tags: ["relationships","spirit","work"],
    ru: {
      title: "Мы созданы помогать друг другу",
      essence: "Люди работают вместе, как руки и ноги одного тела.",
      why: "Легко видеть в других помеху или соперников. Марк Аврелий смотрел иначе: люди устроены для совместной работы, как руки, ноги и глаза одного тела, и мешать друг другу — против нашей природы. Из этого следует простая вещь: помогать — естественно, а не подвиг, за который ждут благодарности. Хороший поступок ценен сам по себе, как виноградная лоза ценна тем, что приносит виноград, а не аплодисменты. Чем меньше ты ждёшь отдачи, тем легче помогать.",
      example: "Новый сотрудник путается в системе, а у тебя дедлайн. Десять минут объяснения — не жертва, а часть общей работы, на которой держится и твой результат.",
      exampleTeen: "Соседу по парте не даётся тема, которую ты понял. Объясни ему — не ради «спасибо», а потому что команда сильна, когда тянут все."
    },
    en: {
      title: "We're made to help each other",
      essence: "People work together like the hands and feet of one body.",
      why: "It's easy to see others as obstacles or rivals. Marcus Aurelius saw it differently: people are built to work together, like the hands, feet and eyes of one body, and working against each other goes against our nature. A simple thing follows: helping is natural, not a heroic act that deserves thanks. A good deed is worth something in itself, the way a vine is valued for its grapes, not for applause. The less you expect in return, the easier it is to help.",
      example: "A new colleague is lost in the system and you're on a deadline. Ten minutes of explaining isn't a sacrifice — it's part of the shared work your own results rest on.",
      exampleTeen: "The kid next to you can't get a topic you understand. Explain it — not for a 'thanks', but because a team is strong when everyone pulls."
    }
  },
  {
    id: "aurelius-8", source: "aurelius", tags: ["emotions","focus","mindset"],
    ru: {
      title: "Раздели на «моё» и «не моё»",
      essence: "Сначала раздели тревогу на два списка, потом трать силы только на первый.",
      why: "Тревога смешивает всё в один клубок: погоду, чужие решения, свои ошибки, будущее. Стоики предлагали простой метод — разобрать клубок на два списка. В первом то, что зависит от тебя: твои мысли, решения, поступки, усилия. Во втором всё остальное: чужое мнение, результат, обстоятельства. Силы и внимание идут только на первый список, а второй ты отпускаешь — не потому что безразлично, а потому что там твои усилия ничего не меняют. Часто после такого разбора тревога становится меньше и понятнее.",
      example: "Перед собеседованием ты боишься, что выберут другого. Это не твой список. Твой — подготовить три истории о своей работе и выспаться.",
      exampleTeen: "Перед матчем ты переживаешь, что соперники сильнее. Их силу не изменить. Твой список — разминка, план на игру и то, как ты поддержишь команду."
    },
    en: {
      title: "Split it into 'mine' and 'not mine'",
      essence: "Sort your worries into two lists, then spend your energy only on the first.",
      why: "Worry tangles everything into one knot: the weather, other people's decisions, your own mistakes, the future. The Stoics offered a simple method — untangle the knot into two lists. The first holds what depends on you: your thoughts, decisions, actions, effort. The second holds everything else: other people's opinions, the outcome, circumstances. Your energy and attention go only to the first list, and you let go of the second — not because you don't care, but because your effort changes nothing there. After sorting like this, worry often gets smaller and clearer.",
      example: "Before an interview you're afraid they'll pick someone else. That's not your list. Yours is preparing three stories about your work and getting a good night's sleep.",
      exampleTeen: "Before a match you worry the other team is stronger. You can't change that. Your list is the warm-up, the game plan and how you'll back up your team."
    }
  },
  {
    id: "housel-1", source: "housel", tags: ["money","mindset","spirit"],
    ru: {
      title: "Знай своё «достаточно»",
      essence: "Опасно не то, что мало, а то, что не знаешь, когда хватит.",
      why: "Сколько бы ни было, всегда найдётся тот, у кого больше, и планка «нормально» уезжает вверх с каждым шагом. Без своего «достаточно» гонка не кончается: ради «ещё» люди рискуют тем, что у них уже есть, — здоровьем, временем, отношениями, репутацией. «Достаточно» — это не отказ от амбиций, а знание, ради чего ты стараешься и где остановиться. Это одна из самых трудных финансовых привычек, потому что её не видно со стороны.",
      example: "Тебе предлагают повышение с удвоенной зарплатой и работой по выходным. Сначала ответь себе: чего не хватает сейчас? Если ничего важного — цена может быть слишком высокой.",
      exampleTeen: "У тебя нормальный телефон, но у друга вышла новая модель. Спроси себя: тебе правда чего-то не хватает или просто хочется не отставать?"
    },
    en: {
      title: "Know your 'enough'",
      essence: "The danger isn't having little — it's not knowing when you have enough.",
      why: "However much you have, someone always has more, and the bar for 'normal' moves up with every step. Without your own 'enough' the race never ends: for the sake of 'more' people risk what they already have — health, time, relationships, reputation. 'Enough' isn't giving up ambition; it's knowing what you're working for and where to stop. It's one of the hardest money habits because nobody can see it from outside.",
      example: "You're offered a promotion with double the pay and weekend work. First answer this: what's missing right now? If nothing important, the price may be too high.",
      exampleTeen: "Your phone works fine, but a friend just got the new model. Ask yourself: are you actually missing something, or do you just not want to fall behind?"
    }
  },
  {
    id: "housel-2", source: "housel", tags: ["money","habits"],
    ru: {
      title: "Богатство — то, чего не видно",
      essence: "Богатство — не купленные вещи, а деньги, которые ты не потратил.",
      why: "Мы судим о достатке по тому, что видно: машина, вещи, отпуск. Но то, что видно, — это уже потраченные деньги. Настоящее богатство — запас, который лежит и даёт свободу: его не видно ни соседям, ни в соцсетях. Поэтому легко перепутать «выглядеть богатым» и «быть богатым»: первое часто съедает второе. Каждый раз, когда ты не покупаешь то, что можно было бы показать, ты строишь то, что показать нельзя, но что работает на тебя.",
      example: "Получил премию. Можно обновить машину, а можно отложить и полгода спать спокойно, зная, что есть подушка. Второе никто не увидит — но почувствуешь ты.",
      exampleTeen: "Тебе подарили деньги на день рождения. Вместо модных кроссовок можно отложить на камеру, о которой давно мечтаешь. Сейчас этого не видно — потом будет видно, что ты снимаешь."
    },
    en: {
      title: "Wealth is what you don't see",
      essence: "Wealth isn't the things you bought — it's the money you didn't spend.",
      why: "We judge how well off someone is by what we can see: the car, the stuff, the holidays. But what's visible is money already spent. Real wealth is the reserve that sits there and gives you freedom: neither the neighbours nor social media can see it. That's why it's easy to confuse looking rich with being rich — the first often eats the second. Every time you don't buy something you could show off, you build something you can't show that works for you.",
      example: "You got a bonus. You could upgrade the car, or you could save it and sleep easy for six months knowing there's a cushion. Nobody will see the second — but you'll feel it.",
      exampleTeen: "You got birthday money. Instead of trendy trainers you could save for the camera you've wanted for ages. Nobody sees it now — later they'll see what you film."
    }
  },
  {
    id: "housel-3", source: "housel", tags: ["money","time","boundaries"],
    ru: {
      title: "Главный дивиденд денег — свобода",
      essence: "Лучшее, что дают деньги, — право самому решать, что делать со своим временем.",
      why: "Деньги легко воспринимать как способ купить больше вещей. Но самое ценное, что они дают, — контроль над временем: возможность уйти с плохой работы, взять паузу, подождать хорошего предложения, побыть с семьёй, когда это нужно. Исследования счастья раз за разом показывают, что чувство «я распоряжаюсь своей жизнью» сильнее связано с благополучием, чем доход сам по себе. Поэтому даже небольшой запас ценен: он превращает «я обязан» в «я выбираю».",
      example: "У тебя три месячные зарплаты в запасе. Это значит, что при токсичном начальнике ты можешь уйти и спокойно искать новое место, а не терпеть годами.",
      exampleTeen: "Ты копишь с подработки. Когда друзья позовут в поездку, тебе не придётся выпрашивать у родителей — ты сможешь решить сам."
    },
    en: {
      title: "Money's biggest dividend is freedom",
      essence: "The best thing money buys is the right to decide what to do with your time.",
      why: "It's easy to see money as a way to buy more things. But the most valuable thing it gives is control over your time: the ability to leave a bad job, take a break, wait for a good offer, be with your family when it matters. Happiness research keeps finding that the feeling 'I'm in charge of my life' is more closely tied to wellbeing than income itself. That's why even a small reserve is valuable: it turns 'I have to' into 'I choose to'.",
      example: "You have three months' pay saved. That means if your boss is toxic, you can leave and look for a new job calmly instead of putting up with it for years.",
      exampleTeen: "You're saving from a part-time job. When friends invite you on a trip, you won't have to beg your parents — you can decide yourself."
    }
  },
  {
    id: "housel-4", source: "housel", tags: ["money","habits","mindset"],
    ru: {
      title: "Оставь запас на ошибку",
      essence: "Планируй так, чтобы пережить, если что-то пойдёт не так.",
      why: "Мы строим планы на лучший сценарий: зарплата будет расти, здоровье не подведёт, сроки сдвинутся не сильно. Но жизнь регулярно подкидывает то, чего никто не ждал. Запас прочности — деньги в резерве, лишнее время в графике, план Б — выглядит как недополученная выгода, пока всё хорошо. Зато когда случается непредвиденное, именно он отделяет неприятность от катастрофы. Главное правило — не попасть в положение, из которого нельзя выбраться, чтобы остаться в игре и дождаться хорошего.",
      example: "Ремонт по смете стоит миллион. Держи в уме полтора и закладывай месяц сверху: почти любой ремонт так и заканчивается.",
      exampleTeen: "Доклад сдавать в пятницу. Планируй закончить в среду — тогда заболевший принтер или внезапная тренировка ничего не сломают."
    },
    en: {
      title: "Leave room for error",
      essence: "Plan so you can survive it when things go wrong.",
      why: "We plan for the best case: pay will rise, health will hold, deadlines won't slip much. But life regularly throws things nobody expected. A margin of safety — money in reserve, slack in the schedule, a plan B — looks like a missed opportunity while things are fine. But when the unexpected happens, it's what separates a setback from a disaster. The main rule is never to end up in a position you can't get out of, so you stay in the game long enough for good things to happen.",
      example: "The renovation is quoted at ten thousand. Budget fifteen and add a month: almost every renovation ends up like that.",
      exampleTeen: "The project's due Friday. Plan to finish Wednesday — then a broken printer or a surprise practice won't wreck it."
    }
  },
  {
    id: "housel-5", source: "housel", tags: ["money","habits","time"],
    ru: {
      title: "Не прерывай сложный процент",
      essence: "Большие результаты дают не рывки, а долгое терпение.",
      why: "Сложный процент — это когда рост идёт не от вложенного, а от уже выросшего: сначала прибавка едва заметна, а потом начинает ускоряться. Так растут не только деньги, но и знания, навыки, репутация, дружба. Главная ошибка — прервать процесс, пока он ещё не заметен, и начать заново с нуля. Поэтому важнее не стартовать идеально, а не бросать: тот, кто стабильно делает средне, но долго, часто обгоняет того, кто делает блестяще, но рывками.",
      example: "Ты откладываешь небольшую сумму каждый месяц и думаешь, что это бессмысленно. Посчитай, что будет через 20 лет, — и не трогай без крайней нужды.",
      exampleTeen: "Ты учишь английский по 15 минут в день, и кажется, что ничего не меняется. Через год ты вдруг начнёшь понимать фильмы без субтитров — если не бросишь."
    },
    en: {
      title: "Don't interrupt compounding",
      essence: "Big results come not from bursts but from long patience.",
      why: "Compounding is when growth comes not from what you put in but from what has already grown: at first the gains are barely visible, then they start to speed up. It's not just money that grows this way, but knowledge, skills, reputation and friendships too. The main mistake is to stop while the process is still invisible and start again from zero. So it matters less to start perfectly than not to quit: someone who does an average job steadily for years often overtakes someone brilliant who works in bursts.",
      example: "You set aside a small sum every month and it feels pointless. Work out what it'll be in 20 years — and don't touch it unless you really have to.",
      exampleTeen: "You practise English 15 minutes a day and nothing seems to change. In a year you'll suddenly understand films without subtitles — if you don't quit."
    }
  },
  {
    id: "housel-6", source: "housel", tags: ["money","self-worth"],
    ru: {
      title: "Тобой восхищаются меньше, чем ты думаешь",
      essence: "Люди смотрят на дорогую вещь и представляют себя — а не тебя.",
      why: "Покупая что-то заметное, мы часто тайно рассчитываем на уважение и восхищение. Но когда человек видит красивую машину, он почти не думает о водителе — он думает «вот бы мне такую». Вещь работает как зеркало для чужих желаний, а не как прожектор на тебя. Уважение приходит от доброты, надёжности и того, как ты ведёшь себя с людьми, а не от того, что у тебя есть. Поняв это, легче тратить на то, что нужно тебе, а не на впечатление.",
      example: "Ты подумываешь о дорогих часах «для статуса» на переговорах. Партнёры заметят, что ты подготовлен и держишь слово, а не марку на руке.",
      exampleTeen: "Ты хочешь брендовую толстовку, чтобы тебя больше уважали в классе. Уважают того, с кем весело и на кого можно положиться, а не того, у кого логотип."
    },
    en: {
      title: "People admire you less than you think",
      essence: "People look at the expensive thing and picture themselves — not you.",
      why: "When we buy something eye-catching, we often secretly hope for respect and admiration. But when someone sees a beautiful car, they hardly think about the driver — they think 'I wish I had that'. The thing works as a mirror for other people's wishes, not a spotlight on you. Respect comes from kindness, reliability and how you treat people, not from what you own. Once you see this, it's easier to spend on what you need rather than on an impression.",
      example: "You're thinking of an expensive watch 'for status' in negotiations. Partners will notice that you're prepared and keep your word, not the brand on your wrist.",
      exampleTeen: "You want a designer hoodie so people respect you more at school. People respect someone who's fun and dependable, not someone with a logo."
    }
  },
  {
    id: "housel-7", source: "housel", tags: ["mindset","money","work"],
    ru: {
      title: "Удача и риск — две стороны одного",
      essence: "Не суди о решении только по результату.",
      why: "Когда у кого-то всё получилось, мы видим в этом мастерство, а когда провалилось — глупость. Но в любом результате есть доля случая: хорошее решение может закончиться плохо, а рискованное — повезти. Если учиться у отдельных историй, легко скопировать чужую удачу или испугаться чужого невезения. Полезнее смотреть на закономерности: что обычно работает у многих людей на длинной дистанции. А к своим успехам относиться скромнее, а к провалам — мягче.",
      example: "Знакомый вложил всё в одну акцию и разбогател. Это не значит, что так стоит делать тебе: ты видишь одного выигравшего, а не сотню проигравших.",
      exampleTeen: "Друг не готовился и написал контрольную на пятёрку. Это удача, а не стратегия: в следующий раз может не повезти."
    },
    en: {
      title: "Luck and risk are two sides of one coin",
      essence: "Don't judge a decision by its outcome alone.",
      why: "When things work out for someone, we see skill; when they fail, we see stupidity. But every outcome has an element of chance: a good decision can end badly, and a risky one can get lucky. If you learn from individual stories, it's easy to copy someone's luck or be frightened by someone's bad luck. It's more useful to look at patterns: what usually works for many people over the long run. And to be more modest about your successes and gentler about your failures.",
      example: "An acquaintance put everything into one stock and got rich. That doesn't mean you should: you're seeing one winner, not the hundred who lost.",
      exampleTeen: "A friend didn't study and aced the test. That's luck, not a strategy: next time it may not hold."
    }
  },
  {
    id: "housel-8", source: "housel", tags: ["money","habits","emotions"],
    ru: {
      title: "Разумно лучше, чем идеально",
      essence: "Лучше план, с которым ты сможешь жить, чем идеальный, который бросишь.",
      why: "На бумаге всегда есть самое правильное решение: максимальная выгода, строгий бюджет, идеальный режим. Но мы не таблицы — нам бывает страшно, скучно, хочется радоваться жизни. Идеальный план, который противоречит твоему характеру, ты рано или поздно бросишь, а разумный — выдержишь годами. Поэтому хороший план учитывает не только цифры, но и то, сможешь ли ты спать спокойно и не возненавидеть его через месяц. Долгосрочность важнее идеальности.",
      example: "Ты составил бюджет без единой траты на удовольствия — и сорвался через три недели. Заложи небольшую сумму на радости, и бюджет проживёт годами.",
      exampleTeen: "План заниматься по 3 часа в день каждый день разваливается за неделю. 40 минут, но стабильно, дадут больше."
    },
    en: {
      title: "Reasonable beats perfect",
      essence: "A plan you can live with beats a perfect one you'll abandon.",
      why: "On paper there's always a 'right' answer: maximum return, a strict budget, a flawless routine. But we're not spreadsheets — we get scared, bored, and want to enjoy life. A perfect plan that fights your nature will be abandoned sooner or later, while a reasonable one can last for years. So a good plan accounts not only for the numbers but for whether you can sleep at night and won't hate it in a month. Staying power matters more than perfection.",
      example: "You wrote a budget with zero spending on fun — and broke it in three weeks. Set aside a small amount for treats and the budget will last for years.",
      exampleTeen: "A plan to study 3 hours every single day falls apart in a week. 40 minutes, but steady, gets you further."
    }
  },
  {
    id: "nvc-1", source: "nvc", tags: ["communication","relationships"],
    ru: {
      title: "Наблюдай, не оценивая",
      essence: "Скажи, что произошло, а не какой человек — тогда тебя услышат.",
      why: "«Ты вечно опаздываешь», «ты эгоист», «ты меня никогда не слушаешь» — это не факты, а оценки. Услышав оценку, человек начинает защищаться, и разговор превращается в спор о том, кто он такой. Наблюдение звучит иначе: «ты пришёл в восемь, а договаривались в семь». С фактом трудно спорить, и его можно обсудить. Слова «всегда» и «никогда» — почти верный признак, что наблюдение превратилось в приговор.",
      example: "Вместо «ты совсем не помогаешь по дому» скажи: «Эту неделю посуду мыл только я». Это можно обсудить, а не оправдываться.",
      exampleTeen: "Вместо «ты всегда меня кидаешь» скажи другу: «Ты дважды отменил встречу в последний момент». Так проще договориться, а не поругаться."
    },
    en: {
      title: "Observe without judging",
      essence: "Say what happened, not what kind of person they are — then you'll be heard.",
      why: "'You're always late', 'you're selfish', 'you never listen to me' — these aren't facts but judgements. When someone hears a judgement, they start defending themselves, and the conversation turns into an argument about who they are. An observation sounds different: 'you arrived at eight, and we agreed on seven'. A fact is hard to argue with, and it can be discussed. The words 'always' and 'never' are almost a sure sign an observation has turned into a verdict.",
      example: "Instead of 'you never help around the house', say: 'This week I was the only one who did the dishes.' That can be discussed rather than defended against.",
      exampleTeen: "Instead of 'you always bail on me', tell your friend: 'You cancelled twice at the last minute.' It's easier to sort out than to fight about."
    }
  },
  {
    id: "nvc-2", source: "nvc", tags: ["communication","emotions"],
    ru: {
      title: "Чувство — не обвинение",
      essence: "«Я чувствую, что ты меня не ценишь» — это мысль о другом, а не чувство.",
      why: "Мы часто прячем обвинение в форму чувства: «я чувствую, что ты меня игнорируешь», «я чувствую себя преданным». В этих словах больше о том, что сделал другой, чем о том, что происходит внутри. Чувство звучит проще и честнее: «мне обидно», «я растерян», «мне одиноко». Когда ты называешь своё чувство, а не чужую вину, человеку легче услышать тебя без обороны. А тебе самому становится яснее, что ты на самом деле переживаешь.",
      example: "Вместо «я чувствую, что ты меня не замечаешь» скажи партнёру: «Мне одиноко по вечерам, когда мы сидим в телефонах».",
      exampleTeen: "Вместо «я чувствую, что ты меня бросил» скажи другу: «Мне было обидно, когда вы пошли в кино без меня»."
    },
    en: {
      title: "A feeling isn't an accusation",
      essence: "'I feel like you don't value me' is a thought about them, not a feeling.",
      why: "We often hide an accusation inside the shape of a feeling: 'I feel like you ignore me', 'I feel betrayed'. These words say more about what the other person did than about what's going on inside you. A feeling sounds simpler and more honest: 'I'm hurt', 'I'm confused', 'I feel lonely'. When you name your feeling instead of their fault, it's easier for them to hear you without getting defensive. And it becomes clearer to you what you're actually going through.",
      example: "Instead of 'I feel like you don't notice me', tell your partner: 'I feel lonely in the evenings when we're both on our phones.'",
      exampleTeen: "Instead of 'I feel like you ditched me', tell your friend: 'I was hurt when you all went to the cinema without me.'"
    }
  },
  {
    id: "nvc-3", source: "nvc", tags: ["emotions","communication","self-worth"],
    ru: {
      title: "За каждым чувством — потребность",
      essence: "Злость, обида и тревога подсказывают, чего тебе не хватает.",
      why: "Чувства — не случайная погода, а сигналы. Обида часто говорит о потребности в уважении, тревога — в ясности или безопасности, раздражение — в отдыхе или помощи. Пока мы спорим о том, кто виноват, потребность остаётся без ответа, и чувство возвращается снова и снова. Если найти её и назвать, разговор меняется: вместо «ты меня бесишь» звучит «мне нужен час тишины после работы». С потребностью уже можно что-то сделать — и тебе, и другому.",
      example: "Ты злишься на семью каждый вечер. Возможно, дело не в них, а в том, что тебе нужно 20 минут побыть одному после дороги. Скажи об этом.",
      exampleTeen: "Тебя бесит младший брат, когда ты делаешь уроки. Может, тебе просто нужно тихое место. Попроси договориться о времени, когда тебя не трогают."
    },
    en: {
      title: "Behind every feeling is a need",
      essence: "Anger, hurt and worry point to what you're missing.",
      why: "Feelings aren't random weather but signals. Hurt often speaks of a need for respect, worry of a need for clarity or safety, irritation of a need for rest or help. While we argue about who's to blame, the need goes unmet and the feeling keeps coming back. If you find it and name it, the conversation changes: instead of 'you're driving me crazy' it becomes 'I need an hour of quiet after work'. A need is something both you and the other person can actually do something about.",
      example: "You snap at your family every evening. Maybe it's not them — maybe you need 20 minutes alone after the commute. Say so.",
      exampleTeen: "Your little brother drives you mad while you do homework. Maybe you just need a quiet spot. Ask to agree on a time when you're left alone."
    }
  },
  {
    id: "nvc-4", source: "nvc", tags: ["communication","boundaries","relationships"],
    ru: {
      title: "Просьба, а не требование",
      essence: "Настоящая просьба оставляет место для «нет».",
      why: "Слова могут звучать вежливо — «можешь, пожалуйста…» — но если за отказ последуют обида, давление или наказание, это требование. Люди это чувствуют и сопротивляются, даже если выполняют. Настоящая просьба конкретна («в субботу до обеда», а не «помогай больше») и готова услышать «нет», чтобы вместе искать другой вариант. Как ни странно, именно возможность отказаться делает людей охотнее соглашаться. А на своё «нет» у другого тоже есть причина, которую стоит услышать.",
      example: "Вместо «ты должен забирать детей хотя бы иногда» спроси: «Сможешь забирать их по средам? Если нет — давай подумаем, какой день подойдёт».",
      exampleTeen: "Вместо «дай списать, ты же друг» спроси: «Объяснишь мне эту задачу после уроков?» — и прими, если сегодня он не может."
    },
    en: {
      title: "A request, not a demand",
      essence: "A real request leaves room for 'no'.",
      why: "Words can sound polite — 'could you please…' — but if a refusal brings sulking, pressure or punishment, it was a demand. People sense this and resist, even if they comply. A real request is specific ('Saturday before lunch', not 'help more') and ready to hear 'no' so you can look for another option together. Oddly, the freedom to refuse is exactly what makes people more willing to agree. And the other person's 'no' has a reason behind it too, worth hearing.",
      example: "Instead of 'you should pick up the kids at least sometimes', ask: 'Could you pick them up on Wednesdays? If not, let's figure out which day works.'",
      exampleTeen: "Instead of 'let me copy, you're my friend', ask: 'Could you explain this problem after class?' — and accept it if they can't today."
    }
  },
  {
    id: "nvc-5", source: "nvc", tags: ["communication","relationships","love","friendship"],
    ru: {
      title: "Слушай, а не чини",
      essence: "Когда человеку плохо, ему чаще нужно быть услышанным, а не получить совет.",
      why: "Когда близкий делится бедой, хочется сразу помочь: дать совет, утешить, рассказать похожую историю про себя. Но всё это уводит разговор от его переживания к нашей реакции. Человеку важнее почувствовать, что его поняли: «звучит так, будто ты очень устал и тебя никто не поддержал». Часто после этого он сам находит решение, а если нет — спросит совета. Простой вопрос «тебе сейчас нужен совет или просто выговориться?» снимает много недоразумений.",
      example: "Партнёр жалуется на начальника. Вместо пяти советов скажи: «Похоже, ты чувствуешь, что тебя не ценят» — и дай договорить.",
      exampleTeen: "Друг расстроен, что его не взяли в команду. Не говори сразу «да забей» — спроси, что он чувствует, и просто побудь рядом."
    },
    en: {
      title: "Listen, don't fix",
      essence: "When someone is hurting, they usually need to be heard, not advised.",
      why: "When someone close shares a problem, we want to help straight away: give advice, comfort them, tell a similar story about ourselves. But all of this pulls the conversation away from their experience towards our reaction. What matters more to them is feeling understood: 'it sounds like you're exhausted and nobody backed you up'. Often they find the answer themselves after that, and if not, they'll ask for advice. The simple question 'do you want advice, or just to vent?' clears up a lot of misunderstandings.",
      example: "Your partner is complaining about their boss. Instead of five tips, say: 'It sounds like you feel unappreciated' — and let them finish.",
      exampleTeen: "Your friend is upset they didn't make the team. Don't jump to 'forget it' — ask how they feel and just be there."
    }
  },
  {
    id: "nvc-6", source: "nvc", tags: ["emotions","communication"],
    ru: {
      title: "Злость — сигнал, а не приговор",
      essence: "За злостью стоит мысль «он должен был» — найди потребность под ней.",
      why: "Злость кажется реакцией на чужой поступок, но её разжигает наша мысль о нём: «он должен был позвонить», «так нельзя поступать». Пока мы держимся за эти «должен», злость растёт и ищет виноватого. Если остановиться и спросить себя, чего мне на самом деле не хватает, под злостью обычно найдётся понятная потребность: в уважении, надёжности, отдыхе. Злость не надо подавлять — она полезный сигнал. Но выражать лучше то, что под ней, а не её саму.",
      example: "Ты в ярости, что коллега сорвал срок. Под злостью — потребность в надёжности. Скажи: «Мне важно знать о задержке заранее, чтобы перестроить план».",
      exampleTeen: "Ты злишься на маму, что она зашла в комнату без стука. Под этим — потребность в личном пространстве. Попроси стучать, вместо того чтобы хлопать дверью."
    },
    en: {
      title: "Anger is a signal, not a verdict",
      essence: "Behind anger sits the thought 'they should have' — find the need underneath.",
      why: "Anger feels like a reaction to what someone did, but it's fuelled by our thoughts about it: 'they should have called', 'you don't do that'. While we cling to those 'shoulds', anger grows and looks for someone to blame. If you stop and ask what you're actually missing, under the anger there's usually an understandable need: for respect, reliability, rest. Anger shouldn't be suppressed — it's a useful signal. But it's better to express what's under it than the anger itself.",
      example: "You're furious a colleague missed a deadline. Under the anger is a need for reliability. Say: 'I need to hear about delays early so I can rework the plan.'",
      exampleTeen: "You're angry your mum came into your room without knocking. Under that is a need for privacy. Ask her to knock instead of slamming the door."
    }
  },
  {
    id: "nvc-7", source: "nvc", tags: ["mindset","self-worth","boundaries"],
    ru: {
      title: "Не «я должен», а «я выбираю»",
      essence: "Замени «должен» на «выбираю, потому что…» — и увидишь, где твоя воля.",
      why: "Мы говорим «я должен» о десятках вещей: работать допоздна, ехать к родственникам, отвечать на сообщения. От этих слов дела кажутся навязанными, и мы делаем их с раздражением. Попробуй сказать иначе: «я выбираю это, потому что…». Иногда найдётся причина, которая тебе важна, — и дело станет твоим, а не повинностью. А иногда причины не найдётся, и станет ясно, что это можно перестать делать. В обоих случаях ты возвращаешь себе выбор.",
      example: "«Я должен ехать к тёще в воскресенье» → «Я выбираю поехать, потому что мне важно, чтобы дети знали бабушку». Поездка та же, а ощущение другое.",
      exampleTeen: "«Я должен ходить на музыку» → «Я выбираю ходить, потому что хочу играть с друзьями в группе». А если причины нет — поговори с родителями честно."
    },
    en: {
      title: "Not 'I have to' but 'I choose to'",
      essence: "Swap 'have to' for 'choose to, because…' — and see where your will is.",
      why: "We say 'I have to' about dozens of things: work late, visit relatives, answer messages. Those words make tasks feel imposed, so we do them resentfully. Try saying it differently: 'I choose to do this because…'. Sometimes you'll find a reason that matters to you, and the task becomes yours rather than a duty. Sometimes you won't, and it becomes clear you could stop doing it. Either way, you take the choice back.",
      example: "'I have to visit my in-laws on Sunday' becomes 'I choose to go because I want the kids to know their grandma.' Same trip, different feeling.",
      exampleTeen: "'I have to go to music lessons' becomes 'I choose to go because I want to play in a band with friends.' And if there's no reason — talk to your parents honestly."
    }
  },
  {
    id: "weeks-1", source: "weeks", tags: ["time","focus"],
    ru: {
      title: "Около четырёх тысяч недель",
      essence: "Жизнь длится примерно 4000 недель — выбирай, на что их тратить.",
      why: "Если дожить до восьмидесяти, это около четырёх тысяч недель. Число звучит пугающе мало, но в нём нет повода для паники — есть повод для честности. Мы ведём себя так, будто время бесконечно и когда-нибудь появится «свободный период» для главного. Его не будет: главное делается из тех же обычных недель, что и всё остальное. Посчитать, сколько недель уже прожито, — способ спросить себя, на что уходят оставшиеся.",
      example: "Ты пять лет собираешься научиться играть на гитаре «когда будет время». Это 260 недель. Начни с двадцати минут в эту субботу.",
      exampleTeen: "До конца школы осталось, например, 150 недель. Спроси себя: что ты хочешь успеть за них — кроме оценок?"
    },
    en: {
      title: "About four thousand weeks",
      essence: "A life lasts roughly 4,000 weeks — choose what to spend them on.",
      why: "If you live to eighty, that's about four thousand weeks. The number sounds frighteningly small, but it's not a reason to panic — it's a reason to be honest. We act as though time were endless and a 'free period' for the important things will turn up someday. It won't: the important things are made of the same ordinary weeks as everything else. Counting the weeks you've already lived is a way to ask what the rest are going to.",
      example: "You've been meaning to learn guitar 'when there's time' for five years. That's 260 weeks. Start with twenty minutes this Saturday.",
      exampleTeen: "There might be about 150 weeks left until you finish school. Ask yourself: what do you want to do with them — besides grades?"
    }
  },
  {
    id: "weeks-2", source: "weeks", tags: ["time","focus","boundaries"],
    ru: {
      title: "Всё успеть нельзя — выбери, что упустить",
      essence: "Свобода начинается, когда сознательно решаешь, что останется несделанным.",
      why: "Мы надеемся, что при правильной системе успеем всё: работу, семью, спорт, книги, друзей, хобби. Но желаний всегда больше, чем часов, и эта арифметика не меняется. Пока мы отрицаем её, мы мечемся и чувствуем вину за всё несделанное сразу. Буркеман предлагает обратное: признать, что часть важного точно останется за бортом, и выбрать это самому. Тогда несделанное перестаёт быть провалом и становится ценой выбора, который ты сделал осознанно.",
      example: "В этом году ты выбираешь семью и новую работу. Значит, марафон и второй язык подождут — и это не лень, а решение.",
      exampleTeen: "Нельзя одновременно играть в трёх секциях, хорошо учиться и высыпаться. Выбери, что сейчас главное, а что честно отложишь."
    },
    en: {
      title: "You can't do it all — choose what to miss",
      essence: "Freedom starts when you deliberately decide what will stay undone.",
      why: "We hope that with the right system we'll fit everything in: work, family, sport, books, friends, hobbies. But there are always more wishes than hours, and that arithmetic never changes. While we deny it, we rush around and feel guilty about everything undone at once. Burkeman suggests the opposite: accept that some important things will definitely be left out, and choose them yourself. Then what's undone stops being a failure and becomes the price of a choice you made on purpose.",
      example: "This year you're choosing your family and a new job. So the marathon and the second language will wait — that's not laziness, it's a decision.",
      exampleTeen: "You can't do three clubs, get top grades and sleep enough all at once. Pick what matters most now and what you'll honestly put aside."
    }
  },
  {
    id: "weeks-3", source: "weeks", tags: ["time","productivity","work"],
    ru: {
      title: "Ловушка эффективности",
      essence: "Чем быстрее разгребаешь дела, тем больше их приходит.",
      why: "Кажется, что если работать быстрее, то освободится время на жизнь. Но выходит наоборот: тот, кто быстро отвечает на письма, получает больше писем, а тот, кто всё успевает, получает больше поручений. Скорость не опустошает очередь — она её привлекает. Поэтому выход не в том, чтобы разгрести всё до конца, а в том, чтобы решить, что важно, и делать это первым, пока очередь ещё полна. Пустого ящика «входящие» не будет никогда — и это нормально.",
      example: "Ты стал отвечать на рабочие сообщения за минуту, и тебе стали писать втрое чаще. Отвечай два раза в день — а лучшие часы отдай главной задаче.",
      exampleTeen: "Ты быстрее всех делаешь групповые проекты, и теперь на тебя скидывают всю работу. Помогать хорошо, но сначала договорись, кто что делает."
    },
    en: {
      title: "The efficiency trap",
      essence: "The faster you clear your tasks, the more of them arrive.",
      why: "It seems that if you work faster, you'll free up time for life. But the opposite happens: whoever answers emails quickly gets more emails, and whoever gets everything done gets more assignments. Speed doesn't empty the queue — it attracts more. So the way out isn't clearing everything, but deciding what matters and doing that first while the queue is still full. The inbox will never be empty — and that's fine.",
      example: "You started replying to work messages within a minute, and now you get three times as many. Reply twice a day — and give your best hours to the main task.",
      exampleTeen: "You're the fastest in group projects, and now everyone dumps the work on you. Helping is good, but first agree who does what."
    }
  },
  {
    id: "weeks-4", source: "weeks", tags: ["time","energy","self-worth"],
    ru: {
      title: "Делай что-то просто так",
      essence: "Занятие, которое ни к чему не ведёт, — не трата времени, а отдых от вечного «зачем».",
      why: "Мы привыкли оценивать всё по пользе: бег — для здоровья, книги — для развития, хобби — чтобы когда-нибудь превратить в доход. Из-за этого даже отдых становится ещё одной задачей, а настоящее «сейчас» всё время приносится в жертву будущему. Буркеман советует завести занятие, которое ценно само по себе, даже если ты в нём посредственен: рисовать кривые картинки, петь, собирать модели. Это одно из немногих мест, где жизнь проживается, а не готовится.",
      example: "Ты бросил рисование, потому что «всё равно не художник». Возьми карандаш на полчаса в воскресенье — без цели стать лучше.",
      exampleTeen: "Ты играешь на гитаре и переживаешь, что не станешь музыкантом. Не обязательно: играй, потому что тебе нравится, а не ради сцены."
    },
    en: {
      title: "Do something just because",
      essence: "An activity that leads nowhere isn't wasted time — it's a rest from the endless 'what for'.",
      why: "We're used to judging everything by its use: running for health, books for self-improvement, hobbies we might turn into income someday. Because of that, even rest becomes another task, and the present keeps being sacrificed for the future. Burkeman advises having an activity that's valuable in itself, even if you're mediocre at it: drawing wonky pictures, singing, building models. It's one of the few places where life is lived rather than prepared for.",
      example: "You gave up drawing because you're 'not an artist anyway'. Pick up a pencil for half an hour on Sunday — with no goal of getting better.",
      exampleTeen: "You play guitar and worry you'll never be a musician. You don't have to be: play because you enjoy it, not for the stage."
    }
  },
  {
    id: "weeks-5", source: "weeks", tags: ["time","relationships","family","friendship"],
    ru: {
      title: "Время ценно, когда оно общее",
      essence: "Свободный час дорог, когда он совпадает со временем близких.",
      why: "Гибкий график кажется идеалом: работай когда хочешь, отдыхай когда хочешь. Но у такой свободы есть цена: если у всех разное время, вместе почти не получается. Радость от ужина с семьёй, игры с друзьями или общего праздника возникает именно потому, что люди оказываются в одном времени. Поэтому общие ритуалы — воскресный завтрак, вечер игр, ежегодная поездка — стоят того, чтобы ради них чем-то жертвовать. Время, проведённое вместе, ценнее времени, проведённого как хочется.",
      example: "Все в семье едят в разное время и в телефонах. Заведите один общий ужин в неделю — без гаджетов и без переноса.",
      exampleTeen: "Друзья договариваются встретиться «когда-нибудь», и это никогда не случается. Предложи постоянный день — например, футбол каждую пятницу."
    },
    en: {
      title: "Time is precious when it's shared",
      essence: "A free hour is worth most when it lines up with the people you love.",
      why: "A flexible schedule seems ideal: work when you like, rest when you like. But that freedom has a price: if everyone's time is different, being together hardly happens. The joy of a family dinner, a game with friends or a shared celebration comes precisely from people being in the same time. That's why shared rituals — Sunday breakfast, a games night, a yearly trip — are worth giving things up for. Time spent together is worth more than time spent exactly as you please.",
      example: "Everyone in the family eats at different times, on their phones. Set up one shared dinner a week — no gadgets, no rescheduling.",
      exampleTeen: "Your friends keep saying 'let's meet sometime', and it never happens. Suggest a fixed day — like football every Friday."
    }
  },
  {
    id: "weeks-6", source: "weeks", tags: ["time","spirit","self-worth"],
    ru: {
      title: "Не обязательно оставить след",
      essence: "Тебе не нужно сделать что-то великое, чтобы жизнь была стоящей.",
      why: "Многих давит ощущение, что жизнь удалась, только если ты изменил мир, прославился или оставил что-то после себя. По сравнению с этой планкой обычная жизнь кажется недостаточной. Но во вселенной, которой миллиарды лет, никакая человеческая жизнь не будет «значительной» в таком масштабе — и в этом облегчение. Планку можно опустить с невозможной на реальную: хорошо воспитать ребёнка, быть надёжным другом, делать работу честно. Это не мелко — это и есть стоящая жизнь.",
      example: "Тебя мучает, что в сорок лет ты «так ничего и не достиг». Перечисли, кому ты помог и кого поддержал. Это и есть твой след.",
      exampleTeen: "Кажется, что все вокруг уже знают своё призвание, а ты нет. Не нужно сейчас найти великое дело — достаточно делать хорошо то, что перед тобой."
    },
    en: {
      title: "You don't have to leave a mark",
      essence: "You don't need to do something great for your life to be worth it.",
      why: "Many people are weighed down by the sense that life only counts if you change the world, become famous or leave something behind. Next to that bar, an ordinary life feels not enough. But in a universe billions of years old, no human life will be 'significant' on that scale — and that's a relief. You can lower the bar from impossible to real: raise a child well, be a reliable friend, do honest work. That isn't small — that is a life worth living.",
      example: "It torments you that at forty you 'haven't achieved anything'. List the people you've helped and supported. That's your mark.",
      exampleTeen: "It seems everyone around you already knows their calling, and you don't. You don't need to find a great purpose now — it's enough to do well what's in front of you."
    }
  },
  {
    id: "faber-1", source: "faber", tags: ["family","communication","emotions"],
    ru: {
      title: "Сначала признай чувство",
      essence: "Прежде чем решать проблему, покажи, что видишь, что человек чувствует.",
      why: "Когда кто-то расстроен, мы спешим его переубедить: «да ничего страшного», «не из-за чего плакать», «сам виноват». Человек слышит в этом, что его чувство неправильное, и расстраивается ещё сильнее или закрывается. Если сначала просто назвать то, что видишь («ты очень разочарован»), напряжение падает: его поняли, бороться больше не за что. Признать чувство не значит согласиться с поведением — можно понимать злость и всё равно не разрешать драться. Сначала чувство, потом решение.",
      example: "Сын рыдает, что не поедет к другу. Вместо «прекрати, это ерунда» скажи: «Ты так ждал этой поездки, обидно, правда?» — а потом ищите вместе другой день.",
      exampleTeen: "Младшая сестра ревёт из-за сломанной игрушки. Не говори «подумаешь» — скажи «жалко, да, она была любимая», и увидишь, как она быстрее успокоится."
    },
    en: {
      title: "Acknowledge the feeling first",
      essence: "Before solving the problem, show you see what they're feeling.",
      why: "When someone is upset, we rush to talk them out of it: 'it's no big deal', 'nothing to cry about', 'your own fault'. They hear that their feeling is wrong, and they get more upset or shut down. If you first simply name what you see ('you're really disappointed'), the tension drops: they've been understood, there's nothing left to fight for. Acknowledging a feeling doesn't mean approving of the behaviour — you can understand anger and still not allow hitting. Feeling first, solution second.",
      example: "Your son is sobbing because he can't go to his friend's. Instead of 'stop it, it's nothing', say: 'You were really looking forward to it — that's disappointing, isn't it?' Then find another day together.",
      exampleTeen: "Your little sister is wailing over a broken toy. Don't say 'so what' — say 'that's a shame, it was your favourite', and watch her calm down faster."
    }
  },
  {
    id: "faber-2", source: "faber", tags: ["family","communication"],
    ru: {
      title: "Опиши и объясни, а не командуй",
      essence: "Скажи, что видишь и почему это важно, — человек сам поймёт, что делать.",
      why: "Приказы и упрёки («сколько раз повторять!», «немедленно убери!») вызывают сопротивление, даже когда мы правы. Работает другой ход: описать ситуацию и дать информацию. «Мокрое полотенце на кровати — матрас отсыреет» оставляет человеку возможность самому сделать правильный шаг и не потерять лицо. Так ты обращаешься к его уму, а не к страху. Иногда хватает одного слова-напоминания вместо лекции: «Полотенце!» звучит легче, чем десять фраз.",
      example: "Вместо «опять бросил куртку, сколько можно!» скажи: «Куртка на полу — по ней будут ходить». Скорее всего, её поднимут без спора.",
      exampleTeen: "Вместо «ты опять взял мою зарядку!» скажи брату: «Зарядки нет на месте, а у меня телефон садится». Так проще договориться, чем поругаться."
    },
    en: {
      title: "Describe and inform, don't order",
      essence: "Say what you see and why it matters — they'll work out what to do.",
      why: "Orders and reproaches ('how many times do I have to say it!', 'tidy up right now!') trigger resistance even when we're right. Another move works better: describe the situation and give information. 'The wet towel is on the bed — the mattress will get damp' leaves the other person room to take the right step themselves without losing face. You're appealing to their good sense, not their fear. Sometimes a single word does the job instead of a lecture: 'Towel!' lands lighter than ten sentences.",
      example: "Instead of 'you dropped your coat again, honestly!' say: 'The coat's on the floor — people will walk on it.' It'll most likely be picked up without a fight.",
      exampleTeen: "Instead of 'you took my charger again!' tell your brother: 'The charger's gone and my phone's dying.' It's easier to sort out than to fight about."
    }
  },
  {
    id: "faber-3", source: "faber", tags: ["family","relationships","communication"],
    ru: {
      title: "Решайте вместе, а не наказывай",
      essence: "У того, кто участвует в решении, больше причин его выполнять.",
      why: "Наказание кажется логичным ответом на проступок, но учит оно чаще другому: обидеться, затаиться и в следующий раз не попасться. Ответственность так не растёт. Фабер и Мазлиш предлагают решать проблему вместе: выслушать чувства и потребности обеих сторон, вместе придумать варианты, выбрать тот, что устроит всех, и договориться, как проверить. Так человек учится исправлять ошибки, а не прятать их. А решение, которое он предложил сам, он гораздо охотнее выполняет.",
      example: "Дочь третий раз возвращается позже договорённого. Вместо запрета на месяц сядьте и обсудите: почему так выходит и какое правило будет работать для обоих.",
      exampleTeen: "Вы с братом ссоритесь из-за приставки каждый вечер. Вместо того чтобы жаловаться родителям, сядьте и вместе составьте расписание."
    },
    en: {
      title: "Solve it together instead of punishing",
      essence: "People who help make a decision have more reason to keep it.",
      why: "Punishment seems a logical answer to wrongdoing, but more often it teaches something else: to resent, to lie low and not get caught next time. Responsibility doesn't grow that way. Faber and Mazlish suggest solving the problem together: hear out both sides' feelings and needs, brainstorm options together, pick one that works for everyone and agree how to check it. That way people learn to fix their mistakes instead of hiding them. And a solution they suggested themselves is one they're much more willing to stick to.",
      example: "Your daughter has come home later than agreed for the third time. Instead of a month's grounding, sit down and talk: why does it keep happening, and what rule would work for both of you?",
      exampleTeen: "You and your brother fight over the console every evening. Instead of complaining to your parents, sit down and draw up a schedule together."
    }
  },
  {
    id: "faber-4", source: "faber", tags: ["family","self-worth","communication"],
    ru: {
      title: "Ярлыки становятся ролями",
      essence: "Назови человека «ленивым» или «умником» — и он начнёт играть эту роль.",
      why: "«Он у нас растяпа», «она — умница», «ты вечно всё портишь» — ярлыки кажутся простым описанием. Но человек, которого так называют годами, начинает в это верить и вести себя соответственно. Даже хорошие ярлыки давят: «умнице» страшно ошибиться, «спортсмену» — признаться, что ему нравится рисовать. Помогает говорить о поступке, а не о характере, и показывать человеку себя с другой стороны: «помнишь, как ты сам всё собрал к походу?» Роли не высечены в камне — их можно переписать.",
      example: "Сына в семье зовут «неряхой». Поймай момент, когда он аккуратно что-то сделал, и скажи об этом вслух при всех.",
      exampleTeen: "В классе тебя записали в «шутники», и ты чувствуешь, что серьёзно говорить нельзя. Попробуй с одним другом — ярлык не обязан быть навсегда."
    },
    en: {
      title: "Labels become roles",
      essence: "Call someone 'lazy' or 'the clever one' — and they'll start playing the part.",
      why: "'He's our scatterbrain', 'she's the smart one', 'you always ruin everything' — labels seem like simple descriptions. But someone called that for years starts to believe it and act accordingly. Even good labels weigh on people: 'the smart one' is afraid to make mistakes, 'the sporty one' afraid to admit they love drawing. It helps to talk about the action, not the character, and to show the person another side of themselves: 'remember when you packed for the trip all on your own?' Roles aren't set in stone — they can be rewritten.",
      example: "Your son is 'the messy one' in the family. Catch a moment when he does something neatly and say so out loud in front of everyone.",
      exampleTeen: "At school you've been cast as 'the joker', and it feels like you can't be serious. Try with one friend — a label doesn't have to be forever."
    }
  },
  {
    id: "faber-5", source: "faber", tags: ["family","communication","self-worth"],
    ru: {
      title: "Хвали описанием, а не оценкой",
      essence: "Опиши, что видишь, — и человек сам сделает вывод о себе.",
      why: "«Молодец!», «гений!», «лучший!» звучат приятно, но мало что дают: непонятно, за что именно, и легко не поверить. Иногда такая похвала даже давит — а вдруг в следующий раз не получится? Описательная похвала работает иначе: «ты дописал сочинение, хотя тема была скучная» или «ты собрал всю команду вовремя». Человек слышит конкретное усилие и сам делает вывод: «я умею доводить дело до конца». Такой вывод держится гораздо крепче, чем чужое «молодец».",
      example: "Вместо «отличная работа» скажи коллеге: «Ты разложил отчёт так, что я нашёл нужное за минуту». Он поймёт, что именно ценно.",
      exampleTeen: "Вместо «круто играешь» скажи другу: «Ты отдал два паса, хотя мог бить сам». Ему будет приятнее — и он поймёт, что ты правда смотрел."
    },
    en: {
      title: "Praise by describing, not rating",
      essence: "Describe what you see — and they'll draw the conclusion about themselves.",
      why: "'Well done!', 'genius!', 'the best!' sound nice but do little: it's unclear what exactly earned it, and easy not to believe. Sometimes such praise even adds pressure — what if next time it doesn't work out? Descriptive praise works differently: 'you finished the essay even though the topic was boring' or 'you got the whole team there on time'. The person hears a specific effort and draws the conclusion themselves: 'I can see things through'. That conclusion holds far more firmly than someone else's 'well done'.",
      example: "Instead of 'great job', tell a colleague: 'You laid out the report so clearly I found what I needed in a minute.' They'll know exactly what was valuable.",
      exampleTeen: "Instead of 'you played well', tell a friend: 'You passed twice when you could have shot yourself.' They'll be more pleased — and know you were really watching."
    }
  },
  {
    id: "faber-6", source: "faber", tags: ["family","communication","boundaries"],
    ru: {
      title: "Дай выбор вместо приказа",
      essence: "Выбор сохраняет достоинство и снижает сопротивление.",
      why: "Приказ оставляет два пути: подчиниться или сопротивляться, и многие выбирают второе просто чтобы не чувствовать себя под контролем. Выбор внутри рамок меняет картину: «сначала душ или сначала уроки?», «синюю куртку или красную?». Главное всё равно произойдёт, но у человека остаётся ощущение, что он сам решает. Это работает не только с детьми: взрослые тоже охотнее соглашаются, когда им предлагают варианты, а не ультиматум. Важно только, чтобы все варианты были для тебя приемлемы.",
      example: "Вместо «иди спать немедленно» спроси: «Почитаем одну главу или две, а потом свет?» Сон тот же, а спора меньше.",
      exampleTeen: "Друзья никак не решат, что делать. Вместо «идём в кино, и всё» предложи: «кино или боулинг?» — решат быстрее и без обид."
    },
    en: {
      title: "Offer a choice instead of an order",
      essence: "A choice preserves dignity and lowers resistance.",
      why: "An order leaves two paths: obey or resist, and many choose the second just to avoid feeling controlled. A choice within limits changes the picture: 'shower first or homework first?', 'the blue jacket or the red one?'. The important thing still happens, but the person keeps the sense that they're deciding. This works not only with children: adults also agree more readily when offered options rather than an ultimatum. The only rule is that every option has to be acceptable to you.",
      example: "Instead of 'go to bed right now', ask: 'One chapter or two, then lights out?' Same bedtime, less arguing.",
      exampleTeen: "Your friends can't decide what to do. Instead of 'we're going to the cinema, end of story', offer: 'cinema or bowling?' — they'll decide faster and nobody sulks."
    }
  },
  {
    id: "franco-1", source: "franco", tags: ["friendship","relationships","habits"],
    ru: {
      title: "Дружба не случается сама",
      essence: "Взрослым друзья не достаются «сами» — кто-то должен позвать первым.",
      why: "В детстве дружба возникала почти без усилий: один класс, один двор, много свободного времени. Многие взрослые так и ждут, что друзья появятся сами, а когда этого не происходит, решают, что с ними что-то не так. Но исследования показывают другое: те, кто верит, что дружба требует усилий, со временем оказываются менее одинокими, чем те, кто верит в удачу. Инициатива — не навязчивость и не признак отчаяния: почти все вокруг тоже ждут, что позовут их. Поэтому позвать первым — это не риск выглядеть глупо, а услуга, которую ты оказываешь обоим.",
      example: "После переезда ты полгода ждёшь, что коллеги позовут тебя куда-нибудь. Позови сам двоих на обед в пятницу — скорее всего, они тоже этого ждали.",
      exampleTeen: "В новой секции ты ни с кем не общаешься, потому что «они уже все дружат». Предложи после тренировки одному из ребят пойти вместе до остановки."
    },
    en: {
      title: "Friendship doesn't just happen",
      essence: "Adults don't get friends 'naturally' — someone has to reach out first.",
      why: "In childhood friendship formed almost without effort: the same class, the same street, lots of free time. Many adults keep waiting for friends to appear on their own, and when it doesn't happen, decide something is wrong with them. But research suggests otherwise: people who believe friendship takes effort end up less lonely over time than those who believe in luck. Reaching out isn't being pushy or desperate: nearly everyone around you is also waiting to be asked. So asking first isn't a risk of looking silly — it's a favour you do for both of you.",
      example: "Six months after moving you're still waiting for colleagues to invite you somewhere. Invite two of them to lunch on Friday — they were probably waiting too.",
      exampleTeen: "At your new club you don't talk to anyone because 'they're all friends already'. After practice, ask one of them to walk to the bus stop together."
    }
  },
  {
    id: "franco-2", source: "franco", tags: ["friendship","self-worth","mindset"],
    ru: {
      title: "Ты нравишься людям больше, чем думаешь",
      essence: "После разговора мы почти всегда занижаем, насколько понравились собеседнику.",
      why: "Психологи называют это «разрывом симпатии»: после знакомства люди систематически недооценивают, насколько они понравились другому. Мы прокручиваем свои неловкие паузы и неудачные шутки, а собеседник их почти не заметил — он был занят своими. Эта ошибка дорого стоит: решив, что «не зашло», мы не пишем второй раз, и возможная дружба обрывается в самом начале. Полезно помнить, что твой внутренний критик — плохой свидетель того, как тебя видят другие. Скорее всего, тебя запомнили теплее, чем ты сам себя.",
      example: "Ты познакомился с интересным человеком на конференции, но решил, что был скучным, и не пишешь. Напиши: «Было приятно поговорить — продолжим за кофе?»",
      exampleTeen: "На дне рождения ты болтал с новым парнем, а потом весь вечер думал, что сказал глупость. Скорее всего, он думает о тебе хорошо — добавь его и напиши."
    },
    en: {
      title: "People like you more than you think",
      essence: "After a conversation we almost always underestimate how much the other person liked us.",
      why: "Psychologists call this the 'liking gap': after meeting someone, people consistently underestimate how much the other person liked them. We replay our awkward pauses and failed jokes, while the other person barely noticed — they were busy with their own. The mistake is costly: deciding 'it didn't click', we don't follow up, and a possible friendship ends before it starts. It's worth remembering that your inner critic is a poor witness to how others see you. Most likely, they remember you more warmly than you remember yourself.",
      example: "You met someone interesting at a conference but decided you were boring and haven't written. Write: 'Great talking to you — coffee sometime?'",
      exampleTeen: "At a party you chatted with a new kid, then spent all evening thinking you'd said something stupid. They probably think well of you — add them and say hi."
    }
  },
  {
    id: "franco-3", source: "franco", tags: ["friendship","mindset","emotions"],
    ru: {
      title: "Жди, что тебя примут",
      essence: "Ожидание отказа делает тебя холоднее — и отказ сбывается.",
      why: "Когда мы заранее уверены, что нас отвергнут, мы ведём себя иначе: меньше улыбаемся, меньше спрашиваем, держимся настороженно. Люди считывают эту холодность и отвечают тем же — и наш страх подтверждается. Исследования показывают и обратное: если человек входит в разговор с ожиданием, что его примут, он становится теплее и открытее, а окружающие действительно лучше к нему относятся. Это не самообман и не гарантия, что понравишься всем. Это выбор исходной позиции, которая чаще всего оказывается правдой.",
      example: "Ты идёшь на родительское собрание и заранее уверен, что все там уже знакомы и тебе не рады. Попробуй войти с мыслью «здесь есть с кем поговорить» — и сам начни разговор.",
      exampleTeen: "Ты переходишь в новую школу и боишься, что класс не примет. Если идти с ожиданием, что найдутся свои люди, ты будешь улыбаться и спрашивать — и они найдутся быстрее."
    },
    en: {
      title: "Expect to be accepted",
      essence: "Expecting rejection makes you colder — and the rejection comes true.",
      why: "When we're sure in advance that we'll be rejected, we act differently: we smile less, ask fewer questions, stay guarded. People pick up on that coldness and respond in kind — and our fear is confirmed. Research shows the reverse too: when people go into a conversation expecting acceptance, they become warmer and more open, and others really do respond better to them. This isn't self-deception or a guarantee that everyone will like you. It's choosing a starting point that most often turns out to be true.",
      example: "You're going to a school parents' evening, sure everyone there knows each other and won't welcome you. Go in thinking 'there's someone here to talk to' — and start a conversation yourself.",
      exampleTeen: "You're moving to a new school and afraid the class won't accept you. If you go in expecting to find your people, you'll smile and ask questions — and you'll find them faster."
    }
  },
  {
    id: "franco-4", source: "franco", tags: ["friendship","emotions","communication"],
    ru: {
      title: "Открывайся постепенно",
      essence: "Дружба растёт, когда оба по шагу открывают о себе чуть больше.",
      why: "Близость не появляется от количества встреч — можно годами общаться и так и не узнать друг друга. Она растёт, когда люди понемногу делятся тем, что для них правда важно: сомнениями, радостями, ошибками. Ключ — во взаимности и темпе: открылся ты, открылся другой, и каждый шаг чуть глубже предыдущего. Если вывалить всё сразу, человек может растеряться; если держаться за стеной, дружба останется поверхностной. Уязвимость пугает, но именно её люди обычно воспринимают как смелость, а не слабость.",
      example: "С коллегой вы два года обсуждаете только работу. В следующий раз расскажи, что тебя сейчас по-настоящему волнует, — и спроси, как у него.",
      exampleTeen: "С другом вы всегда только играете и шутите. Расскажи ему, что переживаешь из-за экзамена, — возможно, он переживает о том же."
    },
    en: {
      title: "Open up step by step",
      essence: "Friendship grows when both people share a little more of themselves, step by step.",
      why: "Closeness doesn't come from the number of meetings — you can spend years together and never really know each other. It grows when people gradually share what truly matters to them: doubts, joys, mistakes. The key is reciprocity and pace: you open up, they open up, each step a little deeper than the last. Dump everything at once and the other person may feel lost; stay behind a wall and the friendship stays shallow. Vulnerability is scary, but people usually see it as courage, not weakness.",
      example: "You and a colleague have talked only about work for two years. Next time, tell them what's really on your mind lately — and ask how they are.",
      exampleTeen: "You and a friend only ever play games and joke around. Tell them you're worried about an exam — they might be worried about the same thing."
    }
  },
  {
    id: "franco-5", source: "franco", tags: ["friendship","relationships"],
    ru: {
      title: "Дружба держится на щедрости",
      essence: "Время, помощь и внимание к мелочам — не долг, а материал дружбы.",
      why: "Дружбу легко воспринимать как то, что даёт нам: поддержку, веселье, компанию. Но исследования показывают, что держится она на обратном — на том, что друзья отдают друг другу. Помочь с переездом, запомнить важный для друга день, принести суп, когда он болеет, — такие поступки говорят «ты мне важен» громче любых слов. Щедрость не про большие жертвы, а про регулярные маленькие проявления внимания. И важно не вести счёт: дружба, где каждый проверяет, кто кому больше должен, быстро превращается в сделку.",
      example: "У друга завтра собеседование. Напиши утром «держу кулаки» и вечером спроси, как прошло, — это займёт минуту, а запомнится надолго.",
      exampleTeen: "Друг пропустил неделю из-за болезни. Скинь ему конспекты и расскажи, что было, — не потому что надо, а потому что вы друзья."
    },
    en: {
      title: "Friendship runs on generosity",
      essence: "Time, help and attention to small things aren't a duty — they're what friendship is made of.",
      why: "It's easy to see friendship as what it gives us: support, fun, company. But research suggests it rests on the opposite — on what friends give each other. Helping with a move, remembering a day that matters to a friend, bringing soup when they're ill — acts like these say 'you matter to me' louder than any words. Generosity isn't about big sacrifices but regular small acts of attention. And it's important not to keep score: a friendship where everyone checks who owes whom quickly turns into a transaction.",
      example: "Your friend has a job interview tomorrow. Text 'fingers crossed' in the morning and ask how it went in the evening — it takes a minute and they'll remember it.",
      exampleTeen: "Your friend missed a week being ill. Send them your notes and tell them what happened — not because you have to, but because you're friends."
    }
  },
  {
    id: "franco-6", source: "franco", tags: ["friendship","communication","love"],
    ru: {
      title: "Скажи другу, что ценишь его",
      essence: "Мы сильно недооцениваем, как важно человеку услышать тёплые слова.",
      why: "Нам кажется, что друзья и так знают, как мы к ним относимся, а говорить это вслух — неловко и лишне. Исследования показывают обратное: люди, получившие письмо с благодарностью, радуются гораздо сильнее, чем ожидал автор, а неловкость, которой он боялся, почти не ощущается. Слова привязанности делают дружбу надёжнее: человек знает, что он важен, и меньше сомневается в паузах и ссорах. Особенно ценно, когда похвала конкретная: не «ты классный», а «помню, как ты приехал ко мне ночью». Тёплые слова почти ничего не стоят тому, кто говорит, и очень много значат для того, кто слышит.",
      example: "Старый друг двадцать лет рядом, но ты ни разу не сказал, что он для тебя значит. Напиши ему сегодня три предложения о том, за что ты ему благодарен.",
      exampleTeen: "Друг поддержал тебя, когда ты проиграл важный матч. Скажи ему: «Спасибо, что тогда был рядом, мне это правда помогло»."
    },
    en: {
      title: "Tell your friend you value them",
      essence: "We greatly underestimate how much people want to hear warm words.",
      why: "We assume our friends already know how we feel about them, and that saying it out loud would be awkward and unnecessary. Research shows the opposite: people who receive a thank-you letter are far happier than the writer expected, and the awkwardness the writer feared is barely felt. Words of affection make friendships more secure: the person knows they matter and doubts less during silences and fights. It's especially valuable when the praise is specific: not 'you're great' but 'I remember you coming over in the middle of the night'. Warm words cost the speaker almost nothing and mean a great deal to the listener.",
      example: "An old friend has been there for twenty years, but you've never told them what they mean to you. Write them three sentences today about what you're grateful for.",
      exampleTeen: "A friend backed you up when you lost a big match. Tell them: 'Thanks for being there that day — it really helped.'"
    }
  },
  {
    id: "franco-7", source: "franco", tags: ["friendship","habits","time"],
    ru: {
      title: "Дружба рождается из повторения",
      essence: "Близость растёт из регулярных встреч в одном и том же месте.",
      why: "Психологи давно заметили: нам больше нравятся люди, которых мы видим часто, даже если поначалу мы почти не общаемся. Поэтому большинство дружб рождаются не из одной яркой встречи, а из повторения — общий класс, команда, хор, кружок, соседи. Одна вечеринка редко даёт друга, а десять тренировок с одними и теми же людьми — часто. Если хочешь новых друзей, ищи не разовые события, а то, что повторяется каждую неделю, и приходи туда снова и снова. Дружба растёт из привычки быть рядом.",
      example: "Ты ходишь на разные мероприятия и ни с кем не сближаешься. Выбери одно — бег по субботам или книжный клуб — и ходи туда три месяца подряд.",
      exampleTeen: "Ты пробуешь новую секцию каждый месяц и везде новенький. Останься в одной на полгода — там и появятся друзья."
    },
    en: {
      title: "Friendship grows from repetition",
      essence: "Closeness grows from meeting regularly in the same place.",
      why: "Psychologists noticed long ago that we like people more the more often we see them, even if at first we barely talk. That's why most friendships come not from one exciting meeting but from repetition — a shared class, a team, a choir, a club, neighbours. One party rarely brings a friend; ten practices with the same people often do. If you want new friends, look not for one-off events but for something that happens every week, and keep coming back. Friendship grows from the habit of being around.",
      example: "You go to lots of different events and never get close to anyone. Pick one — Saturday running or a book club — and go for three months straight.",
      exampleTeen: "You try a new club every month and you're always the new kid. Stay in one for half a year — that's where friends will appear."
    }
  },
  {
    id: "franco-8", source: "franco", tags: ["friendship","communication","emotions"],
    ru: {
      title: "Конфликт — не конец дружбы",
      essence: "Сказать, что тебя задело, — знак, что дружба тебе важна.",
      why: "Многие избегают трудных разговоров с друзьями: кажется, что любое недовольство разрушит дружбу. Поэтому обиды копятся молча, человек отдаляется, и однажды дружба просто тихо заканчивается — без ссоры, но и без шанса всё исправить. Исследования показывают, что дружбы, где умеют говорить о проблемах, оказываются крепче, а не слабее. Сказать «мне было обидно, давай разберёмся» — значит сказать «ты мне достаточно важен, чтобы за нас бороться». Важно говорить о своём чувстве и конкретной ситуации, а не обвинять и не перечислять старые грехи.",
      example: "Подруга третий раз отменяет встречу в последний момент, и ты уже думаешь просто перестать звать. Лучше скажи: «Мне грустно, когда планы срываются, — что происходит?»",
      exampleTeen: "Друг рассказал твой секрет другим, и ты молча от него отдалился. Скажи прямо, что тебя это задело, — у него будет шанс извиниться."
    },
    en: {
      title: "Conflict isn't the end of a friendship",
      essence: "Saying that something hurt you shows the friendship matters to you.",
      why: "Many people avoid difficult conversations with friends: it feels like any complaint will destroy the friendship. So hurts pile up in silence, the person drifts away, and one day the friendship quietly ends — without a fight, but also without a chance to fix it. Research suggests friendships where people can talk about problems are stronger, not weaker. Saying 'that hurt, let's sort it out' means 'you matter enough to me to fight for us'. The key is to talk about your feeling and the specific situation, not to blame or list old sins.",
      example: "A friend has cancelled at the last minute for the third time, and you're thinking of just not inviting her anymore. Instead say: 'I feel sad when plans fall through — what's going on?'",
      exampleTeen: "A friend told others your secret, and you've silently pulled away. Tell them straight that it hurt — they'll get a chance to apologise."
    }
  },
  {
    id: "franco-9", source: "franco", tags: ["friendship","emotions","self-worth"],
    ru: {
      title: "Твоя тревога решает за тебя",
      essence: "Заметь свой стиль в дружбе — и действуй надёжно, а не по привычке.",
      why: "У каждого из нас есть привычный способ держаться в отношениях, который сложился ещё в детстве. Тревожный видит подвох в каждой паузе: друг не ответил — значит, обиделся или разлюбил. Избегающий держит дистанцию и уходит, как только становится слишком близко. Эти реакции кажутся правдой о других, но чаще это эхо нашего прошлого. Стиль — не приговор: заметив его, можно сознательно поступать так, как поступает надёжный человек, — спрашивать, а не додумывать, оставаться, а не убегать. Со временем такое поведение меняет и сам стиль.",
      example: "Друг два дня не отвечает, и ты уже уверен, что он на тебя злится. Заметь знакомую тревогу и просто спроси: «Всё в порядке? Как ты?»",
      exampleTeen: "Когда новый друг зовёт тебя чаще, тебе хочется исчезнуть. Заметь это желание и не убегай — попробуй согласиться хотя бы на одну встречу."
    },
    en: {
      title: "Your anxiety decides for you",
      essence: "Notice your friendship style — and act securely, not out of habit.",
      why: "Each of us has a habitual way of relating that took shape in childhood. The anxious person sees a threat in every silence: a friend didn't reply, so they must be upset or have gone off us. The avoidant person keeps their distance and leaves as soon as things get too close. These reactions feel like the truth about others, but more often they're an echo of our past. Style isn't destiny: once you notice it, you can deliberately do what a secure person does — ask instead of imagining, stay instead of running. Over time, acting that way changes the style itself.",
      example: "A friend hasn't replied for two days and you're already sure they're angry with you. Notice the familiar worry and simply ask: 'Everything OK? How are you?'",
      exampleTeen: "When a new friend invites you more often, you feel like disappearing. Notice that urge and don't run — try saying yes to at least one meet-up."
    }
  },
  {
    id: "gottman-1", source: "gottman", tags: ["love","communication","relationships"],
    ru: {
      title: "Четыре разрушителя",
      essence: "Критика, презрение, оборона и глухая стена разрушают любые отношения.",
      why: "Готтман десятилетиями наблюдал за парами и заметил, что ссоры сами по себе не опасны — опасно то, как люди ссорятся. Четыре привычки предсказывают разрыв надёжнее всего: критика (нападать на личность, а не на поступок), презрение (насмешка, сарказм, закатывание глаз), оборона (оправдываться и переводить стрелки вместо того, чтобы услышать) и глухая стена (замолчать и отгородиться). У каждой есть противоядие: жалоба вместо критики, уважение вместо презрения, ответственность за свою часть вместо обороны и пауза вместо стены. Узнать их в себе — уже половина дела: они появляются у всех, важно вовремя заметить.",
      example: "Партнёр забыл оплатить счёт. Вместо «ты вечно всё забываешь» (критика) скажи: «Счёт не оплачен, а срок завтра — сможешь сегодня?» И не уходи молча, если разговор пошёл не так.",
      exampleTeen: "Друг опоздал, и ты закатил глаза и замолчал. Это два разрушителя сразу. Скажи прямо: «Я ждал 20 минут, мне было неприятно»."
    },
    en: {
      title: "The four destroyers",
      essence: "Criticism, contempt, defensiveness and stonewalling wreck any relationship.",
      why: "Gottman spent decades watching couples and noticed that arguments themselves aren't dangerous — how people argue is. Four habits predict a break-up most reliably: criticism (attacking the person rather than the act), contempt (mockery, sarcasm, eye-rolling), defensiveness (making excuses and shifting blame instead of listening) and stonewalling (going silent and shutting the other person out). Each has an antidote: a complaint instead of criticism, respect instead of contempt, owning your part instead of defending, and a break instead of a wall. Recognising them in yourself is half the battle: everyone does them sometimes; what matters is catching them in time.",
      example: "Your partner forgot to pay a bill. Instead of 'you always forget everything' (criticism), say: 'The bill isn't paid and it's due tomorrow — can you do it today?' And don't walk off in silence if the talk goes badly.",
      exampleTeen: "A friend was late, so you rolled your eyes and went quiet. That's two destroyers at once. Say it straight: 'I waited 20 minutes and it annoyed me.'"
    }
  },
  {
    id: "gottman-2", source: "gottman", tags: ["love","relationships","family"],
    ru: {
      title: "Восхищение — противоядие от презрения",
      essence: "Привычка замечать хорошее в близком защищает от насмешки и снисходительности.",
      why: "Из четырёх разрушителей Готтман считал презрение самым опасным: насмешка и снисходительность говорят «я выше тебя», и это ранит глубже любой критики. Презрение растёт незаметно — из накопленных обид и привычки замечать в человеке только недостатки. Противоядие — обратная привычка: каждый день замечать, что тебе нравится и за что ты уважаешь близкого, и иногда говорить это вслух. Это не притворство: в любом человеке, которого ты когда-то выбрал, есть то, что тебя восхищало. Пары, которые сохраняют нежность и восхищение, переживают кризисы, которые ломают другие.",
      example: "Ты привык подшучивать над тем, как жена водит машину. Замени одну шутку в день на искреннее: «Как здорово ты договорилась с мастером».",
      exampleTeen: "Ты постоянно подкалываешь младшую сестру. Попробуй неделю каждый день замечать, что у неё хорошо получается, — и скажи об этом хотя бы раз."
    },
    en: {
      title: "Admiration is the antidote to contempt",
      essence: "The habit of noticing the good in someone close protects against mockery and condescension.",
      why: "Of the four destroyers, Gottman considered contempt the most dangerous: mockery and condescension say 'I'm above you', and that wounds deeper than any criticism. Contempt grows quietly — out of piled-up grievances and the habit of noticing only someone's flaws. The antidote is the opposite habit: every day, notice what you like and respect in the person, and sometimes say it out loud. This isn't pretending: in anyone you once chose there's something that impressed you. Couples who keep their fondness and admiration survive crises that break others.",
      example: "You've got into the habit of joking about how your wife drives. Swap one joke a day for something sincere: 'You handled that repairman brilliantly.'",
      exampleTeen: "You're always teasing your little sister. For one week, notice every day something she's good at — and tell her at least once."
    }
  },
  {
    id: "gottman-3", source: "gottman", tags: ["communication","love","relationships"],
    ru: {
      title: "Как начнёшь — так и закончишь",
      essence: "Разговор, начатый с упрёка, почти всегда кончается ссорой.",
      why: "Готтман заметил удивительную вещь: по первым трём минутам спора можно с большой точностью предсказать, чем он закончится. Если начать с нападения — «ты опять…», «сколько можно…» — другой сразу защищается, и разговор уходит в оборону и встречные обвинения. Мягкий старт звучит иначе: говоришь о себе и о ситуации, а не о характере другого, и заканчиваешь просьбой. «Я устал и мне нужна помощь с ужином» вместо «ты вообще ничего не делаешь». Мягко — не значит молчать о проблеме: просто ты выбираешь начало, после которого человек способен тебя услышать.",
      example: "Партнёр снова допоздна в телефоне. Вместо «тебе телефон важнее меня» начни: «Я соскучился по нашим вечерам — давай сегодня без экранов?»",
      exampleTeen: "Брат без спроса взял твои наушники. Вместо «ты вор!» начни: «Мне нужны наушники, и я хочу, чтобы ты спрашивал, прежде чем брать»."
    },
    en: {
      title: "How you start is how you finish",
      essence: "A conversation that opens with blame almost always ends in a fight.",
      why: "Gottman noticed something remarkable: the first three minutes of an argument predict with high accuracy how it will end. Open with an attack — 'you always…', 'how many times…' — and the other person immediately gets defensive, and the talk turns into counter-accusations. A gentle start sounds different: you talk about yourself and the situation rather than the other person's character, and end with a request. 'I'm tired and need help with dinner' instead of 'you never do anything'. Gentle doesn't mean staying silent about the problem: you're choosing a start after which the other person can actually hear you.",
      example: "Your partner is on their phone late again. Instead of 'your phone matters more than me', start with: 'I miss our evenings — shall we go screen-free tonight?'",
      exampleTeen: "Your brother took your headphones without asking. Instead of 'you thief!', start with: 'I need my headphones, and I want you to ask before taking them.'"
    }
  },
  {
    id: "gottman-4", source: "gottman", tags: ["love","relationships","friendship"],
    ru: {
      title: "Отвечай на маленькие заявки",
      essence: "Из мелких «посмотри!» и ответов на них складываются отношения.",
      why: "Готтман назвал «заявками» маленькие попытки привлечь внимание близкого: «смотри, какая птица», вздох, шутка, вопрос о погоде. На каждую можно ответить тремя способами: повернуться (откликнуться, заинтересоваться), отвернуться (не заметить) или пойти против (огрызнуться). В его исследовании пары, которые остались вместе спустя годы, поворачивались к заявкам почти всегда, а распавшиеся — гораздо реже. Отношения строятся не на больших жестах раз в год, а на сотнях маленьких откликов каждый день. Особенно легко пропустить заявки, когда смотришь в экран.",
      example: "Муж за ужином говорит: «Странную статью сегодня прочитал». Это заявка. Отложи телефон и спроси: «Какую? Расскажи».",
      exampleTeen: "Мама показывает тебе видео, которое её рассмешило, а ты буркнул «угу». Посмотри и засмейся вместе — для неё это больше, чем кажется."
    },
    en: {
      title: "Respond to small bids",
      essence: "Relationships are built from little 'look!'s and how we answer them.",
      why: "Gottman called them 'bids': small attempts to get someone's attention — 'look at that bird', a sigh, a joke, a comment about the weather. Each can be answered in three ways: turn towards (respond, show interest), turn away (not notice) or turn against (snap). In his research, couples still together years later turned towards bids almost all the time; those who split up did so far less often. Relationships are built not on grand gestures once a year but on hundreds of small responses every day. Bids are especially easy to miss when you're looking at a screen.",
      example: "At dinner your husband says, 'I read a strange article today.' That's a bid. Put your phone down and ask, 'Which one? Tell me.'",
      exampleTeen: "Your mum shows you a video that made her laugh, and you mumble 'mm'. Watch it and laugh with her — it means more to her than you think."
    }
  },
  {
    id: "gottman-5", source: "gottman", tags: ["love","habits","relationships"],
    ru: {
      title: "Пять хороших на одно плохое",
      essence: "В крепких отношениях на каждый трудный момент приходится примерно пять тёплых.",
      why: "Наблюдая за спорами пар, Готтман заметил: у счастливых пар во время конфликта на одно негативное действие (упрёк, раздражение) приходится около пяти позитивных — шутка, улыбка, согласие, прикосновение, интерес. У пар, которые шли к разрыву, соотношение было близко к один к одному. Это не значит, что ссориться нельзя: негатив неизбежен и даже полезен. Но плохое весит больше хорошего, и его нужно уравновешивать с запасом. Тёплые моменты — это как сбережения: если их накоплено много, одна ссора не разорит отношения.",
      example: "Ты заметил, что последние недели с партнёром общаешься в основном о делах и претензиях. Добавь в день пару тёплых мелочей: обнять, поблагодарить, вспомнить смешное.",
      exampleTeen: "С отцом вы в последнее время только спорите об оценках. Найди повод для хорошего: позови вместе посмотреть матч или помоги ему с чем-нибудь."
    },
    en: {
      title: "Five good for every bad",
      essence: "In strong relationships, every hard moment is balanced by about five warm ones.",
      why: "Watching couples argue, Gottman noticed that happy couples had around five positive moves — a joke, a smile, agreement, a touch, interest — for every negative one, even during conflict. Couples heading for a break-up were closer to one to one. This doesn't mean you can't argue: negativity is inevitable and even useful. But bad weighs more than good, so it has to be outweighed generously. Warm moments are like savings: if you've built up plenty, one fight won't bankrupt the relationship.",
      example: "You notice that for weeks you and your partner have mostly talked about chores and complaints. Add a couple of small warm things a day: a hug, a thank-you, a shared joke.",
      exampleTeen: "Lately you and your dad only argue about grades. Find a reason for something good: invite him to watch a match together or help him with something."
    }
  },
  {
    id: "gottman-6", source: "gottman", tags: ["love","family","relationships"],
    ru: {
      title: "Знай мир близкого",
      essence: "Чем он сейчас живёт, чего боится, о чём мечтает? Эта «карта» спасает в трудные времена.",
      why: "Готтман называл это «картой любви» — тем, как подробно ты знаешь внутренний мир близкого: кто его раздражает на работе, чего он сейчас боится, о чём мечтает, какие у него планы на следующий год. Пары с подробными картами гораздо легче переживают большие перемены — рождение ребёнка, переезд, потерю работы, — потому что не теряют друг друга из виду. Карта устаревает: люди меняются, и то, что было правдой пять лет назад, может уже не быть. Поэтому её нужно обновлять — задавать открытые вопросы и по-настоящему слушать ответы.",
      example: "Ты знаешь, какой кофе пьёт жена, но не знаешь, о чём она сейчас мечтает. Спроси за ужином: «Если бы ты могла поменять в своей жизни одну вещь — что бы это было?»",
      exampleTeen: "Ты давно живёшь с родителями, но знаешь ли ты, о чём мечтал папа в твоём возрасте? Спроси — ответ может удивить."
    },
    en: {
      title: "Know their world",
      essence: "What are they living with now, what do they fear, what do they dream of? That 'map' carries you through hard times.",
      why: "Gottman called it a 'love map' — how well you know the inner world of the person close to you: who annoys them at work, what they're afraid of right now, what they dream of, what their plans are for next year. Couples with detailed maps cope far better with big changes — a new baby, a move, a lost job — because they don't lose sight of each other. The map goes out of date: people change, and what was true five years ago may not be now. So it needs updating — by asking open questions and really listening to the answers.",
      example: "You know how your wife takes her coffee but not what she dreams about these days. Ask at dinner: 'If you could change one thing in your life, what would it be?'",
      exampleTeen: "You've lived with your parents your whole life, but do you know what your dad dreamed of at your age? Ask — the answer might surprise you."
    }
  },
  {
    id: "gottman-7", source: "gottman", tags: ["love","relationships","leadership"],
    ru: {
      title: "Позволяй себя убедить",
      essence: "Отношения крепче, когда оба готовы учитывать мнение другого, а не только ждать уступок.",
      why: "В исследованиях Готтмана одним из самых сильных признаков прочного брака оказалась готовность «принимать влияние» — всерьёз учитывать мнение и чувства партнёра при решениях. Когда один всегда настаивает на своём, а другой вынужден уступать, второй постепенно перестаёт чувствовать себя партнёром и отдаляется. Принимать влияние — не значит всегда соглашаться. Это значит искать в позиции другого то, что разумно, и позволять ей менять твоё решение. Такой человек кажется не слабее, а сильнее: с ним можно договориться.",
      example: "Ты уже выбрал, куда ехать в отпуск, а жена сомневается. Вместо того чтобы убеждать, спроси, что её смущает, — и будь готов поменять план.",
      exampleTeen: "Ты всегда решаешь, во что вы с друзьями играете. В следующий раз спроси, что хотят они, и согласись на их вариант, даже если он не твой любимый."
    },
    en: {
      title: "Let yourself be persuaded",
      essence: "Relationships are stronger when both are willing to take in the other's view, not just wait for concessions.",
      why: "In Gottman's research, one of the strongest signs of a lasting marriage was a willingness to 'accept influence' — to take your partner's opinions and feelings seriously when making decisions. When one person always insists and the other has to give way, the second gradually stops feeling like a partner and pulls back. Accepting influence doesn't mean always agreeing. It means looking for what's reasonable in the other's position and letting it change your decision. A person like that seems not weaker but stronger: you can reach an agreement with them.",
      example: "You've already picked where to go on holiday, but your wife has doubts. Instead of persuading her, ask what's bothering her — and be ready to change the plan.",
      exampleTeen: "You always decide what game you and your friends play. Next time, ask what they want and go with their choice, even if it's not your favourite."
    }
  },
  {
    id: "gottman-8", source: "gottman", tags: ["love","communication","mindset"],
    ru: {
      title: "Многие споры — навсегда",
      essence: "Большинство разногласий не решаются окончательно — с ними учатся жить.",
      why: "Готтман обнаружил, что около двух третей конфликтов в парах — «вечные»: они вытекают из разницы характеров, привычек и ценностей и возвращаются снова и снова. Один любит порядок, другой — свободу; один экономит, другой тратит. Пытаться окончательно победить в таком споре — путь к тупику, где каждый окапывается и считает другого упрямым. Счастливые пары не решают такие споры, а научились о них разговаривать: с любопытством, юмором и пониманием, что стоит за позицией другого. Цель — не согласие, а диалог, в котором обоим не больно.",
      example: "Вы десять лет спорите о том, когда приезжать в аэропорт. Перестаньте выяснять, кто прав, — договоритесь о компромиссе и шутите о своей «вечной теме».",
      exampleTeen: "Ты аккуратный, а твой сосед по комнате — нет, и вы каждый день из-за этого ругаетесь. Его не переделать: договоритесь о минимальных правилах и не воюйте за остальное."
    },
    en: {
      title: "Many arguments last forever",
      essence: "Most disagreements never get fully solved — you learn to live with them.",
      why: "Gottman found that about two-thirds of couples' conflicts are 'perpetual': they come from differences in personality, habits and values, and keep coming back. One likes order, the other freedom; one saves, the other spends. Trying to win such an argument once and for all leads to gridlock, where each digs in and sees the other as stubborn. Happy couples don't solve these arguments — they've learned to talk about them: with curiosity, humour and an understanding of what's behind the other's position. The goal isn't agreement but a dialogue that doesn't hurt either of you.",
      example: "You've been arguing for ten years about when to leave for the airport. Stop deciding who's right — agree on a compromise and joke about your 'eternal topic'.",
      exampleTeen: "You're tidy and your roommate isn't, and you fight about it every day. You can't remake them: agree on a few basic rules and stop battling over the rest."
    }
  },
  {
    id: "gottman-9", source: "gottman", tags: ["emotions","communication","health"],
    ru: {
      title: "Когда захлестнуло — пауза",
      essence: "Когда ты на взводе, разговор бесполезен. Возьми двадцать минут — и вернись.",
      why: "В сильном споре тело переходит в режим тревоги: пульс подскакивает, дыхание сбивается, и мозг буквально хуже слышит и думает. Готтман называл это «затоплением». В таком состоянии люди говорят то, о чём потом жалеют, или каменеют и замолкают. Продолжать разговор бесполезно — нужна пауза минимум минут на двадцать, чтобы тело успокоилось. Важно не хлопнуть дверью, а договориться: «Мне нужно остыть, вернёмся к этому через полчаса». И в паузе не прокручивать обиды, а заняться чем-то успокаивающим.",
      example: "Спор с мужем о деньгах накаляется, и ты чувствуешь, что сейчас сорвёшься. Скажи: «Я на взводе, давай продолжим через полчаса» — и выйди пройтись.",
      exampleTeen: "Ссора с другом в переписке набирает обороты, руки уже дрожат. Напиши: «Давай договорим завтра, я сейчас злюсь» — и отложи телефон."
    },
    en: {
      title: "When you're flooded, take a break",
      essence: "When you're worked up, talking is useless. Take twenty minutes — then come back.",
      why: "In a heated argument the body switches into alarm mode: your pulse jumps, your breathing goes ragged, and your brain literally hears and thinks less well. Gottman called this 'flooding'. In that state people say things they regret, or freeze and go silent. Carrying on is pointless — you need a break of at least twenty minutes for your body to calm down. The key is not to storm off but to agree: 'I need to cool down, let's come back to this in half an hour.' And during the break, don't replay the hurt — do something soothing.",
      example: "An argument with your husband about money is heating up and you feel you're about to snap. Say: 'I'm worked up, let's continue in half an hour' — and go for a walk.",
      exampleTeen: "A fight with a friend over text is escalating and your hands are shaking. Write: 'Let's finish this tomorrow, I'm angry right now' — and put the phone down."
    }
  },
  {
    id: "gottman-10", source: "gottman", tags: ["love","communication","relationships"],
    ru: {
      title: "Умей мириться посреди ссоры",
      essence: "Шутка, «прости, давай заново», рука на плече — попытки примириться важно делать и принимать.",
      why: "Ссорятся все пары, но счастливые отличаются тем, что умеют остановить ссору, пока она не зашла далеко. Готтман называл это «попытками примирения»: шутка, извинение, «давай я начну сначала», улыбка, прикосновение, «ты прав в этом». Сами попытки делают почти все, разница — в том, принимает ли их другой. Если отношения полны обид, даже искреннее «прости» не слышат. Поэтому важно и самому чаще протягивать руку, и замечать, когда её протягивают тебе, — и не отталкивать из гордости.",
      example: "Посреди спора партнёр вдруг улыбается: «Мы оба похожи на сердитых ежей». Не продолжай спор — улыбнись в ответ и сбавь тон.",
      exampleTeen: "Ты поругался с другом, и он через час прислал смешной мем. Это попытка помириться — ответь, даже если ещё немного обижен."
    },
    en: {
      title: "Know how to make up mid-fight",
      essence: "A joke, 'sorry, let me start again', a hand on the shoulder — make repair attempts and accept them.",
      why: "Every couple argues, but happy ones can stop an argument before it goes too far. Gottman called these 'repair attempts': a joke, an apology, 'let me start over', a smile, a touch, 'you're right about that'. Nearly everyone makes them; the difference is whether the other person accepts them. If a relationship is full of resentment, even a sincere 'sorry' goes unheard. So it matters both to reach out more often yourself and to notice when someone reaches out to you — and not push them away out of pride.",
      example: "In the middle of an argument your partner suddenly smiles: 'We both look like grumpy hedgehogs.' Don't keep arguing — smile back and lower your tone.",
      exampleTeen: "You fell out with a friend, and an hour later they sent a funny meme. That's an attempt to make up — reply, even if you're still a bit upset."
    }
  },
  {
    id: "johnson-1", source: "johnson", tags: ["love","emotions","relationships"],
    ru: {
      title: "За ссорой — вопрос «ты со мной?»",
      essence: "Спорим о посуде и деньгах, а на деле спрашиваем: я тебе важен?",
      why: "Сью Джонсон опирается на теорию привязанности: потребность в близком, на которого можно опереться, заложена в нас так же глубоко, как потребность в еде и безопасности. Поэтому большинство тяжёлых ссор на самом деле не о том, о чём кажутся. За «ты опять опоздал» часто стоит «я не уверен, что важен тебе», а за холодным молчанием — «я боюсь, что не справляюсь». Пока спорят о поверхности, главный вопрос остаётся без ответа, и ссора повторяется. Если услышать его и ответить — «да, ты мне важен, я рядом», — тема спора часто теряет остроту сама.",
      example: "Жена злится, что ты снова задержался на работе. Вместо оправданий про дедлайны ответь на вопрос под злостью: «Я понимаю, тебе одиноко. Ты для меня важнее работы — давай выберем вечер только для нас».",
      exampleTeen: "Друг обиделся, что ты не позвал его на игру. Дело не в игре, а в вопросе «я тебе ещё друг?». Скажи ему, что он для тебя важен, и позови в следующий раз первым."
    },
    en: {
      title: "Behind the fight: 'are you there for me?'",
      essence: "We argue about dishes and money, but we're really asking: do I matter to you?",
      why: "Sue Johnson builds on attachment theory: the need for someone close to lean on runs as deep in us as the need for food and safety. That's why most painful fights aren't really about what they seem to be about. Behind 'you're late again' there's often 'I'm not sure I matter to you', and behind a cold silence 'I'm afraid I'm failing'. While people argue about the surface, the main question goes unanswered and the fight repeats. If you hear it and answer it — 'yes, you matter to me, I'm here' — the topic of the fight often loses its sting by itself.",
      example: "Your wife is angry you stayed late at work again. Instead of explaining deadlines, answer the question under the anger: 'I get it, you feel lonely. You matter more than work — let's pick an evening just for us.'",
      exampleTeen: "A friend is hurt you didn't invite him to a game. It's not about the game but about 'am I still your friend?'. Tell him he matters to you, and invite him first next time."
    }
  },
  {
    id: "johnson-2", source: "johnson", tags: ["love","communication","relationships"],
    ru: {
      title: "Враг — не человек, а танец",
      essence: "Один давит, другой уходит — объединитесь против этого круга, а не друг против друга.",
      why: "Джонсон заметила, что многие пары застревают в одном и том же «танце». Один, почувствовав отдаление, начинает давить: требует, критикует, преследует разговорами. Другой от давления закрывается и уходит в себя. Чем сильнее давит первый, тем глубже уходит второй, и наоборот — оба уверены, что всё начал другой. Выход — перестать искать виноватого и увидеть сам круг: «вот, мы снова в нашем танце». Когда враг — не партнёр, а общая ловушка, вы снова в одной команде и можете вместе из неё выйти.",
      example: "Ты пристаёшь с вопросами, жена отмалчивается, ты злишься сильнее. Остановись и скажи: «Кажется, мы опять в нашем круге — я давлю, ты уходишь. Давай попробуем иначе».",
      exampleTeen: "Мама допрашивает тебя о школе, ты отвечаешь «нормально» и уходишь, она расспрашивает ещё больше. Предложи сделку: ты сам рассказываешь за ужином, а она не устраивает допрос."
    },
    en: {
      title: "The enemy is the dance, not the person",
      essence: "One pushes, the other withdraws — team up against the cycle, not against each other.",
      why: "Johnson noticed that many couples get stuck in the same 'dance'. One, sensing distance, starts to push: demanding, criticising, chasing with conversations. The other shuts down under the pressure and withdraws. The harder the first pushes, the deeper the second withdraws, and vice versa — and each is sure the other started it. The way out is to stop looking for someone to blame and see the cycle itself: 'here we are, in our dance again'. When the enemy is a shared trap rather than your partner, you're on the same team again and can step out of it together.",
      example: "You pester with questions, your wife goes quiet, you get angrier. Stop and say: 'I think we're in our loop again — I push, you pull away. Let's try something different.'",
      exampleTeen: "Your mum quizzes you about school, you say 'fine' and leave, she asks even more. Offer a deal: you tell her about your day at dinner, and she skips the interrogation."
    }
  },
  {
    id: "johnson-3", source: "johnson", tags: ["emotions","love","communication"],
    ru: {
      title: "Под злостью — страх",
      essence: "Злость часто прикрывает страх потерять близость. Покажи то, что под ней.",
      why: "Злость — эмоция, которую легко показать: она громкая, она защищает и даёт ощущение силы. Но в близких отношениях под ней часто лежат более уязвимые чувства: страх быть брошенным, боль от того, что тебя не замечают, стыд, что ты не справляешься. Когда мы показываем только злость, другой видит нападение и защищается. Когда решаемся показать то, что под ней, — «мне страшно, что мы отдаляемся», — человек видит не врага, а того, кому больно, и ему гораздо легче ответить теплом. Это требует смелости, но именно так ссора превращается в сближение.",
      example: "Ты кричишь на мужа, что он не позвонил с командировки. Под злостью — страх, что ты для него не на первом месте. Скажи это: «Когда ты не звонишь, мне страшно, что я тебе не нужна».",
      exampleTeen: "Ты злишься на лучшего друга, что он теперь всё время с новой компанией. Под этим — страх его потерять. Скажи ему: «Я скучаю по нашим прогулкам»."
    },
    en: {
      title: "Under anger lies fear",
      essence: "Anger often covers a fear of losing closeness. Show what's underneath.",
      why: "Anger is an easy emotion to show: it's loud, it protects us and gives a sense of strength. But in close relationships, softer feelings often lie beneath it: fear of being left, the pain of not being noticed, shame at not coping. When we show only anger, the other person sees an attack and defends themselves. When we dare to show what's underneath — 'I'm scared we're drifting apart' — they see not an enemy but someone who's hurting, and it's far easier for them to respond with warmth. It takes courage, but that's how a fight turns into getting closer.",
      example: "You shout at your husband for not calling during his work trip. Under the anger is fear that you're not his priority. Say that: 'When you don't call, I'm scared you don't need me.'",
      exampleTeen: "You're angry that your best friend now spends all his time with a new crowd. Underneath is fear of losing him. Tell him: 'I miss our hang-outs.'"
    }
  },
  {
    id: "johnson-4", source: "johnson", tags: ["love","self-worth","relationships"],
    ru: {
      title: "Нуждаться в другом — не слабость",
      essence: "Надёжная опора на близкого делает человека смелее, а не беспомощнее.",
      why: "Нас учат, что взрослый человек должен справляться сам, а нуждаться в ком-то — признак слабости или зависимости. Теория привязанности говорит обратное: люди, у которых есть надёжный близкий, увереннее исследуют мир, легче переносят стресс и смелее рискуют — как ребёнок, который бегает дальше по площадке, когда знает, что мама на скамейке. Здоровая зависимость — это не раствориться в другом и не требовать, чтобы он закрыл все твои потребности. Это знать, что в трудный момент можно позвать — и тебе ответят. Признать эту нужду вслух — признак зрелости, а не слабости.",
      example: "У тебя тяжёлый период на работе, но ты молчишь дома, чтобы «не грузить». Скажи жене: «Мне сейчас трудно, мне нужна твоя поддержка» — это не слабость.",
      exampleTeen: "Перед важными соревнованиями ты делаешь вид, что совсем не волнуешься. Скажи родителям, что тебе важно, чтобы они пришли, — так тебе будет легче."
    },
    en: {
      title: "Needing someone isn't weakness",
      essence: "A secure person to lean on makes you braver, not more helpless.",
      why: "We're taught that a grown-up should cope alone and that needing someone is a sign of weakness or dependence. Attachment theory says the opposite: people who have someone secure to rely on explore the world more confidently, handle stress better and take braver risks — like a child who runs further across the playground knowing their mum is on the bench. Healthy dependence doesn't mean dissolving into someone or demanding they meet all your needs. It means knowing that in a hard moment you can call out — and someone will answer. Admitting that need out loud is a sign of maturity, not weakness.",
      example: "Work is tough right now, but you stay quiet at home so as not to 'burden' anyone. Tell your wife: 'I'm struggling and I need your support' — that isn't weakness.",
      exampleTeen: "Before a big competition you pretend you're not nervous at all. Tell your parents it matters to you that they come — it'll make it easier."
    }
  },
  {
    id: "johnson-5", source: "johnson", tags: ["love","relationships","family"],
    ru: {
      title: "Будь рядом, отзывайся, участвуй",
      essence: "Мы чувствуем любовь, когда близкий доступен, откликается и включается в наши чувства.",
      why: "Джонсон сводит то, что нужно человеку от близкого, к трём вещам. Доступность: могу ли я до тебя достучаться, когда мне плохо? Отзывчивость: откликнешься ли ты, когда я позову? Вовлечённость: важны ли тебе мои чувства, участвуешь ли ты в моей жизни? Можно жить рядом, обеспечивать семью и при этом быть недоступным — уткнувшись в работу или телефон. И наоборот, короткий звонок посреди дня с вопросом «как ты?» говорит «я рядом» сильнее подарков. Эти три вопроса — простой способ проверить любые близкие отношения.",
      example: "Ты много работаешь ради семьи, но дети жалуются, что тебя «нет». Выдели каждый вечер 15 минут, когда ты полностью с ними — без телефона и без спешки.",
      exampleTeen: "Друг написал, что у него дома проблемы, а ты ответил «держись» и вернулся к игре. Позвони ему — быть рядом значит включиться, а не отписаться."
    },
    en: {
      title: "Be there, respond, engage",
      essence: "We feel loved when the person close to us is reachable, responsive and engaged with our feelings.",
      why: "Johnson boils down what we need from someone close to three things. Accessibility: can I reach you when I'm struggling? Responsiveness: will you answer when I call? Engagement: do my feelings matter to you, are you involved in my life? You can live together, provide for a family and still be unreachable — buried in work or your phone. And the other way round: a short call in the middle of the day asking 'how are you?' says 'I'm here' louder than gifts. These three questions are a simple way to check any close relationship.",
      example: "You work hard for your family, but the kids complain you're 'never there'. Set aside 15 minutes every evening when you're fully with them — no phone, no rush.",
      exampleTeen: "A friend wrote that things are bad at home, and you replied 'hang in there' and went back to your game. Call him — being there means showing up, not just replying."
    }
  },
  {
    id: "johnson-6", source: "johnson", tags: ["love","communication","relationships"],
    ru: {
      title: "Обиду лечит то, что её увидели",
      essence: "Прощение начинается не с объяснений, а с того, что ты увидел боль другого.",
      why: "Джонсон называет «ранами привязанности» моменты, когда в важную минуту близкий не оказался рядом: не приехал, не поддержал, отмахнулся. Такие раны не проходят сами — они всплывают в каждой следующей ссоре. Обидевший обычно пытается объяснить, почему так вышло, или просит «забыть и жить дальше», но это лишь усиливает боль: человек чувствует, что его опять не услышали. Исцеление начинается, когда обидевший по-настоящему видит, как было больно другому, признаёт это без оправданий и показывает, что сожалеет. Только после этого прощение становится возможным.",
      example: "Жена до сих пор вспоминает, что ты не пришёл в больницу, когда ей было плохо. Не объясняй про работу — скажи: «Тебе было страшно и одиноко, а меня не было рядом. Мне очень жаль».",
      exampleTeen: "Ты не заступился за друга, когда над ним смеялись, и он до сих пор об этом помнит. Не оправдывайся — скажи: «Тебе было обидно, а я промолчал. Прости»."
    },
    en: {
      title: "A hurt heals when it's seen",
      essence: "Forgiveness starts not with explanations but with seeing the other person's pain.",
      why: "Johnson calls them 'attachment injuries': moments when someone close wasn't there at a crucial time — didn't come, didn't support, brushed it off. Such wounds don't heal by themselves; they resurface in every later fight. The person who hurt usually tries to explain why it happened or asks to 'forget it and move on', but that only deepens the pain: the other feels unheard once again. Healing begins when the person who caused the hurt truly sees how painful it was, acknowledges it without excuses and shows they're sorry. Only then does forgiveness become possible.",
      example: "Your wife still brings up that you didn't come to the hospital when she was unwell. Don't explain about work — say: 'You were scared and alone, and I wasn't there. I'm so sorry.'",
      exampleTeen: "You didn't stand up for a friend when others laughed at him, and he still remembers it. Don't make excuses — say: 'That hurt you, and I said nothing. I'm sorry.'"
    }
  },
  {
    id: "hooks-1", source: "hooks", tags: ["love","relationships","habits"],
    ru: {
      title: "Любовь — это глагол",
      essence: "Любовь — не только чувство, а действия: забота, уважение, честность, ответственность.",
      why: "Мы привыкли думать о любви как о чувстве, которое либо есть, либо нет, и которое должно само всё объяснять. Белл Хукс вслед за психиатром Скоттом Пеком определяет любовь иначе: это воля и действие, направленные на рост другого человека и себя. Из этого следует простая проверка: любовь видна не по словам и не по силе чувств, а по поступкам — заботе, уважению, честности, ответственности, доверию. Чувства приходят и уходят, а выбор действовать с любовью можно делать каждый день. Это делает любовь не случайностью, а тем, чему можно учиться.",
      example: "Ты говоришь, что любишь родителей, но звонишь им раз в месяц. Любовь как глагол — это звонок в среду просто так и помощь с делами, о которых они не просят.",
      exampleTeen: "Ты говоришь, что брат тебе дорог, но всегда отмахиваешься, когда он просит помочь. Любовь — это потратить на него полчаса, а не только сказать «ну ты же знаешь»."
    },
    en: {
      title: "Love is a verb",
      essence: "Love isn't only a feeling but actions: care, respect, honesty, responsibility.",
      why: "We're used to thinking of love as a feeling that's either there or not, and that should explain everything by itself. Bell Hooks, following the psychiatrist M. Scott Peck, defines love differently: as will and action aimed at the growth of another person and of yourself. This gives a simple test: love shows not in words or the strength of feelings but in deeds — care, respect, honesty, responsibility, trust. Feelings come and go, but you can choose to act lovingly every day. That makes love not a matter of luck but something you can learn.",
      example: "You say you love your parents but call them once a month. Love as a verb is a call on a Wednesday for no reason and help with things they don't ask for.",
      exampleTeen: "You say your brother matters to you, but you always brush him off when he asks for help. Love is giving him half an hour, not just saying 'you know I care'."
    }
  },
  {
    id: "hooks-2", source: "hooks", tags: ["love","boundaries","self-worth"],
    ru: {
      title: "Где жестокость — там не любовь",
      essence: "Можно испытывать сильные чувства и при этом обижать. Но любовь и жестокость вместе не живут.",
      why: "Многие оправдывают обидное поведение словами «он же меня любит» или «я делаю это из любви»: унижение, контроль, крик, угрозы. Белл Хукс настаивает на простой мысли: любовь и жестокость несовместимы. Можно испытывать к человеку сильные чувства, привязанность, ревность — и при этом причинять ему боль, но это уже не любовь, а что-то другое. Это определение важно потому, что защищает: если любовь — это забота и уважение, то тот, кто тебя унижает, не может называть это любовью. И ты сам, обижая другого, не можешь прикрываться своими чувствами.",
      example: "Друг постоянно высмеивает тебя при других, а потом говорит «я же любя». Шутка, после которой тебе больно, — не любовь. Скажи ему об этом прямо.",
      exampleTeen: "Подруга требует, чтобы ты общалась только с ней, и обижается на твоих других друзей. Контроль — не признак дружбы, даже если она говорит, что очень тебя ценит."
    },
    en: {
      title: "Where there's cruelty, there's no love",
      essence: "You can feel strongly and still hurt someone. But love and cruelty don't live together.",
      why: "Many people excuse hurtful behaviour with 'but he loves me' or 'I do it out of love': humiliation, control, shouting, threats. Bell Hooks insists on a simple idea: love and cruelty are incompatible. You can feel strong emotions, attachment, jealousy towards someone — and still cause them pain, but then it's no longer love, it's something else. This definition matters because it protects: if love means care and respect, someone who humiliates you can't call it love. And when you hurt someone, you can't hide behind your feelings either.",
      example: "A friend keeps mocking you in front of others and then says 'I'm only teasing because I care'. A joke that leaves you hurt isn't love. Tell him so directly.",
      exampleTeen: "A friend demands you hang out only with her and gets upset about your other friends. Control isn't a sign of friendship, even if she says she values you a lot."
    }
  },
  {
    id: "hooks-3", source: "hooks", tags: ["love","communication","relationships"],
    ru: {
      title: "Без честности нет близости",
      essence: "Даже маленькая привычная ложь ставит стену между людьми.",
      why: "Мы часто лжём близким по мелочам — чтобы не расстроить, избежать спора, выглядеть лучше. Такие маленькие неправды кажутся безобидными и даже заботливыми. Но Белл Хукс показывает, как они работают: каждая ложь создаёт расстояние, потому что другой любит уже не тебя настоящего, а образ, который ты показываешь. Близость возможна только там, где можно сказать правду и остаться принятым. Честность не означает жестокость — правду можно говорить бережно. Но без неё любые отношения остаются немного одинокими.",
      example: "Ты говоришь жене, что всё в порядке, хотя тебя уже месяц тревожит работа. Скажи правду — так она сможет быть рядом с настоящим тобой, а не с образом.",
      exampleTeen: "Ты говоришь родителям, что контрольная прошла хорошо, хотя завалил. Правда страшнее сейчас, но ложь будет стоить доверия потом."
    },
    en: {
      title: "No honesty, no closeness",
      essence: "Even small habitual lies put up a wall between people.",
      why: "We often lie to people close to us about small things — to avoid upsetting them, to dodge an argument, to look better. These little untruths seem harmless, even caring. But Bell Hooks shows how they work: each lie creates distance, because the other person ends up loving not the real you but the image you present. Closeness is only possible where you can tell the truth and still be accepted. Honesty doesn't mean cruelty — truth can be told gently. But without it, any relationship stays a little lonely.",
      example: "You tell your wife everything's fine, though work has been worrying you for a month. Tell her the truth — then she can be with the real you, not an image.",
      exampleTeen: "You tell your parents the test went well, though you failed it. The truth is scarier now, but the lie will cost you their trust later."
    }
  },
  {
    id: "hooks-4", source: "hooks", tags: ["self-worth","love","emotions"],
    ru: {
      title: "Любить себя — не эгоизм",
      essence: "Кто заботится о себе, может любить других, не требуя заполнить его пустоту.",
      why: "Любовь к себе часто путают с самолюбованием или эгоизмом. Белл Хукс понимает её иначе: относиться к себе с той же заботой, уважением и честностью, с какими хочешь, чтобы относились к тебе. Человек, который не умеет этого, часто ищет в другом спасителя — того, кто наконец докажет, что он достоин любви. Это непосильная задача для любого партнёра или друга, и отношения начинают трещать. Тот, кто сам себе опора, приходит в отношения не за тем, чтобы его «починили», а чтобы делиться. Любовь к себе — фундамент, а не замена любви к другим.",
      example: "Ты ждёшь, что партнёр будет постоянно подтверждать, что ты хорош, и обижаешься, когда он не замечает. Попробуй сначала сам замечать свои успехи и заботиться о себе.",
      exampleTeen: "Ты чувствуешь себя нормально, только когда друзья тебя хвалят. Начни замечать сам, что у тебя получилось за день, — тогда чужое молчание будет меньше ранить."
    },
    en: {
      title: "Loving yourself isn't selfish",
      essence: "Someone who cares for themselves can love others without demanding they fill an emptiness.",
      why: "Self-love is often confused with vanity or selfishness. Bell Hooks sees it differently: treating yourself with the same care, respect and honesty you want from others. People who can't do this often look for a rescuer in someone else — someone who will finally prove they're worthy of love. That's an impossible job for any partner or friend, and the relationship starts to crack. Someone who can support themselves comes into a relationship not to be 'fixed' but to share. Self-love is a foundation, not a substitute for loving others.",
      example: "You expect your partner to keep confirming you're good enough, and you're hurt when they don't notice. Try noticing your own successes and taking care of yourself first.",
      exampleTeen: "You only feel OK when your friends praise you. Start noticing for yourself what went well each day — then other people's silence will hurt less."
    }
  },
  {
    id: "hooks-5", source: "hooks", tags: ["love","friendship","relationships"],
    ru: {
      title: "Любовь шире пары",
      essence: "Любовь живёт в дружбе, семье и сообществе — не ставь всё на одного человека.",
      why: "Культура приучает нас считать главной и почти единственной настоящей любовью романтическую. Дружба, семья, соседи, сообщество отходят на второй план — «это не то». Белл Хукс считает это ошибкой и опасностью: когда вся потребность в любви ложится на одного человека, отношения перегружаются, а при разрыве человек остаётся ни с чем. Любовь, которая живёт во многих связях, делает жизнь богаче и устойчивее. Друзья, родные и люди вокруг — не замена паре, а самостоятельная и полноценная часть любви.",
      example: "С тех пор как ты в отношениях, ты почти перестал видеться с друзьями. Верни одну встречу в месяц — это сделает крепче и тебя, и пару.",
      exampleTeen: "Ты думаешь, что главное в жизни — найти «того самого» человека. Не забывай, что крепкая дружба — тоже настоящая любовь, и её стоит беречь."
    },
    en: {
      title: "Love is bigger than a couple",
      essence: "Love lives in friendship, family and community — don't stake everything on one person.",
      why: "Our culture teaches us that romantic love is the main, almost the only real kind of love. Friendship, family, neighbours and community fade into the background — 'that's not the same'. Bell Hooks sees this as a mistake and a danger: when all our need for love rests on one person, the relationship gets overloaded, and if it ends, we're left with nothing. Love that lives across many connections makes life richer and steadier. Friends, family and the people around us aren't a substitute for a partner but a full and equal part of love.",
      example: "Since you got into a relationship you've almost stopped seeing your friends. Bring back one meet-up a month — it'll make both you and the relationship stronger.",
      exampleTeen: "You think the main thing in life is finding 'the one'. Don't forget that a strong friendship is real love too, and worth looking after."
    }
  },
  {
    id: "hooks-6", source: "hooks", tags: ["love","emotions","growth"],
    ru: {
      title: "Любить — значит рисковать",
      essence: "Страх быть уязвимым держит людей на расстоянии. Любовь требует смелости.",
      why: "Открыться другому значит дать ему возможность ранить тебя. Поэтому многие, обжёгшись однажды, строят защиту: не показывают чувств, не просят, не привязываются слишком сильно. Это кажется безопасным, но Белл Хукс замечает цену такой безопасности: защищаясь от боли, человек закрывается и от любви. Без риска нет близости — только её имитация. Смелость в любви — не в громких признаниях, а в том, чтобы снова и снова решаться показать себя настоящего, зная, что это может не сработать.",
      example: "После тяжёлого развода ты держишь всех на расстоянии и никому не рассказываешь о себе. Начни с малого: поделись с одним другом тем, что тебе правда трудно.",
      exampleTeen: "Тебя однажды высмеяли за то, что ты рассказал, что тебе нравится, и теперь ты всё держишь при себе. Найди одного человека, с которым можно рискнуть снова."
    },
    en: {
      title: "To love is to take a risk",
      essence: "Fear of being vulnerable keeps people at a distance. Love takes courage.",
      why: "Opening up to someone means giving them the chance to hurt you. So many people, once burned, build defences: they don't show feelings, don't ask, don't get too attached. It seems safe, but Bell Hooks points out the price of that safety: in protecting yourself from pain, you shut yourself off from love too. Without risk there's no closeness — only an imitation of it. Courage in love isn't about grand declarations but about choosing again and again to show your real self, knowing it might not work out.",
      example: "After a hard divorce you keep everyone at arm's length and tell no one about yourself. Start small: share with one friend what's genuinely hard for you.",
      exampleTeen: "You were once laughed at for saying what you like, and now you keep everything to yourself. Find one person you can take that risk with again."
    }
  },
  {
    id: "dunbar-1", source: "dunbar", tags: ["friendship","time","focus"],
    ru: {
      title: "Круги близости: 5, 15, 50, 150",
      essence: "Самых близких у человека около пяти, хороших друзей — около пятнадцати. Это предел, а не недостаток.",
      why: "Данбар много лет изучал, со сколькими людьми мы способны поддерживать настоящие отношения, и увидел повторяющиеся круги. В самом близком — около пяти человек, к которым идёшь в беде. Дальше около пятнадцати хороших друзей, около пятидесяти приятелей и около ста пятидесяти тех, кого ты знаешь по-настоящему. Это не правило, а предел нашего времени и внимания: у кого-то круги чуть больше, у кого-то меньше. Знать это полезно по двум причинам. Не нужно стыдиться, что лучших друзей «всего несколько», — так у всех. И стоит честно решить, кто в твоём ближнем круге, потому что места там мало.",
      example: "Тебе кажется, что у тебя «мало друзей», потому что по-настоящему близких всего четверо. Это нормальный размер ближнего круга — береги именно их.",
      exampleTeen: "У популярного одноклассника сотни подписчиков, а у тебя три настоящих друга. По-настоящему близких у него тоже вряд ли больше пяти."
    },
    en: {
      title: "Circles of closeness: 5, 15, 50, 150",
      essence: "Most people have about five closest people and about fifteen good friends. That's a limit, not a shortcoming.",
      why: "Dunbar spent years studying how many people we can keep real relationships with, and found repeating circles. The innermost holds about five people you'd turn to in a crisis. Then come about fifteen good friends, about fifty friends you see less, and about a hundred and fifty people you genuinely know. This isn't a rule but a limit of our time and attention: some people's circles are a bit bigger, some smaller. Knowing this helps in two ways. There's no need to feel ashamed that you have 'only a few' best friends — everyone does. And it's worth deciding honestly who's in your inner circle, because there's little room there.",
      example: "You feel you have 'few friends' because only four are truly close. That's a normal inner circle — look after those four.",
      exampleTeen: "A popular classmate has hundreds of followers, and you have three real friends. They probably don't have more than five truly close people either."
    }
  },
  {
    id: "dunbar-2", source: "dunbar", tags: ["friendship","time","habits"],
    ru: {
      title: "Дружба гаснет без встреч",
      essence: "Если не видеться, близость тихо сползает во внешний круг за несколько месяцев.",
      why: "Данбар заметил, что дружба похожа на костёр: без новых дров она гаснет. Если с близким другом долго не видеться и не говорить, за несколько месяцев — год он незаметно перемещается во внешний круг, даже если никто ни на кого не обиделся. Переписка замедляет этот процесс, но полностью не заменяет живых встреч, особенно с общим смехом и делами. С родственниками это происходит медленнее, с друзьями — быстрее. Поэтому важная дружба требует не только тёплых чувств, но и регулярного «топлива» — встреч, звонков, общих событий.",
      example: "Лучший друг переехал в другой город, и за год вы созвонились дважды. Договоритесь о видеозвонке раз в две недели и о встрече хотя бы раз в год.",
      exampleTeen: "Друг из старой школы стал как будто чужим. Это не значит, что вы поссорились — просто давно не виделись. Позови его в выходные."
    },
    en: {
      title: "Friendship fades without meeting",
      essence: "Without contact, closeness quietly slips to an outer circle within months.",
      why: "Dunbar noticed that friendship is like a fire: without new wood it goes out. If you don't see or talk to a close friend for a long time, within a few months to a year they quietly move to an outer circle, even if nobody fell out. Messaging slows this down but doesn't fully replace meeting in person, especially with shared laughter and activities. With relatives it happens more slowly, with friends faster. So an important friendship needs not just warm feelings but regular 'fuel' — meetings, calls, shared events.",
      example: "Your best friend moved to another city, and in a year you've spoken twice. Agree on a video call every two weeks and a visit at least once a year.",
      exampleTeen: "A friend from your old school feels like a stranger now. You didn't fall out — you just haven't seen each other. Invite them over this weekend."
    }
  },
  {
    id: "dunbar-3", source: "dunbar", tags: ["friendship","time","focus"],
    ru: {
      title: "Время — валюта дружбы",
      essence: "Как ты делишь своё время, так и решается, кто тебе близок.",
      why: "У каждого из нас ограниченное время на общение, и Данбар показывает, что мы распределяем его очень неравномерно: около половины уходит на самый ближний круг из пяти человек. Это не случайность, а сама механика близости — чем больше времени вместе, тем ближе человек. Отсюда простой вывод: «уделять внимание всем поровну» означает не быть близким ни с кем. Если кто-то для тебя важен, это должно быть видно по календарю, а не только по чувствам. И наоборот: посмотри, на кого уходит твоё время, — это и есть твои настоящие приоритеты.",
      example: "Ты отвечаешь на сотню сообщений в рабочих чатах, а лучшему другу не звонил месяц. Перенеси полчаса с чатов на звонок — это и есть выбор, кто тебе близок.",
      exampleTeen: "Ты часами переписываешься с малознакомыми людьми в игре, а с лучшим другом видишься редко. Подумай, на кого ты хочешь тратить своё время."
    },
    en: {
      title: "Time is the currency of friendship",
      essence: "How you divide your time decides who is close to you.",
      why: "Each of us has limited time for socialising, and Dunbar shows we divide it very unevenly: about half goes to the innermost circle of five. That's not chance but the very mechanics of closeness — the more time together, the closer the person. A simple conclusion follows: 'giving everyone equal attention' means being close to no one. If someone matters to you, it should show in your calendar, not just your feelings. And the other way round: look at who gets your time — those are your real priorities.",
      example: "You answer a hundred messages in work chats but haven't called your best friend in a month. Move half an hour from the chats to a call — that's choosing who's close to you.",
      exampleTeen: "You spend hours chatting with near-strangers in a game but rarely see your best friend. Think about who you want to spend your time on."
    }
  },
  {
    id: "dunbar-4", source: "dunbar", tags: ["friendship","health","energy"],
    ru: {
      title: "Смех, песни и общий стол сближают",
      essence: "Общий смех, музыка и еда запускают химию привязанности быстрее разговоров.",
      why: "Исследования Данбара показали неожиданную вещь: людей сближают не только разговоры, но и совместные телесные действия — смеяться всей компанией, петь, танцевать, есть за одним столом. Во время них в мозге вырабатываются эндорфины, те же вещества, что отвечают за чувство тепла и привязанности. Поэтому хор, команда, общий ужин или вечер с шутками сплачивают людей быстрее, чем часы обсуждений. Это хорошая новость для тех, кому трудно говорить о чувствах: дружить можно и через общее дело и смех. Компания, которая вместе смеётся, держится вместе.",
      example: "Коллектив разобщён, и тимбилдинг-презентации не помогают. Устройте общий ужин или вечер настольных игр — смех сделает больше, чем слайды.",
      exampleTeen: "Хочешь сдружиться с новым классом? Позови ребят петь караоке или играть в смешную игру — вместе смеяться проще, чем знакомиться разговорами."
    },
    en: {
      title: "Laughter, song and a shared table bring people together",
      essence: "Shared laughter, music and food trigger the chemistry of bonding faster than talk.",
      why: "Dunbar's research showed something surprising: people bond not only through conversation but through shared physical activities — laughing as a group, singing, dancing, eating at one table. During them the brain releases endorphins, the same chemicals behind feelings of warmth and attachment. That's why a choir, a team, a shared dinner or an evening of jokes unites people faster than hours of discussion. It's good news for those who find it hard to talk about feelings: you can build friendships through shared activities and laughter too. A group that laughs together stays together.",
      example: "Your team feels disconnected and team-building presentations don't help. Arrange a shared dinner or a board-game night — laughter will do more than slides.",
      exampleTeen: "Want to bond with a new class? Invite people to karaoke or a silly game — laughing together is easier than getting to know each other by talking."
    }
  },
  {
    id: "dunbar-5", source: "dunbar", tags: ["friendship","health"],
    ru: {
      title: "Друзья — это здоровье",
      essence: "Близкие связи влияют на здоровье и продолжительность жизни сильнее многих привычных советов.",
      why: "Данбар приводит большие обзоры исследований: число и качество близких отношений предсказывает здоровье и продолжительность жизни не хуже, а иногда и лучше, чем диета, спорт или отказ от вредных привычек. Одинокие люди чаще болеют и медленнее восстанавливаются, а у тех, кому есть на кого опереться, стресс проходит легче. Это не значит, что можно забыть о сне и движении. Но это значит, что встреча с другом — не роскошь и не «трата времени», а такая же забота о себе, как пробежка. Дружбу стоит ставить в расписание так же серьёзно.",
      example: "Ты отменяешь встречи с друзьями, чтобы успеть в спортзал. Иногда лучше наоборот — или совместите: позовите друга на пробежку.",
      exampleTeen: "Перед экзаменами ты перестал видеться с друзьями «ради учёбы». Час с друзьями на выходных снимет стресс и поможет учиться лучше."
    },
    en: {
      title: "Friends are health",
      essence: "Close relationships affect health and lifespan more than much familiar advice.",
      why: "Dunbar cites large research reviews: the number and quality of close relationships predict health and lifespan as well as — sometimes better than — diet, exercise or giving up bad habits. Lonely people get ill more often and recover more slowly, while those with someone to lean on handle stress more easily. This doesn't mean you can forget about sleep and movement. But it does mean that meeting a friend isn't a luxury or 'a waste of time' — it's as much self-care as a run. Friendship deserves a place in your schedule just as seriously.",
      example: "You cancel plans with friends to make it to the gym. Sometimes it should be the other way round — or combine them: invite a friend for a run.",
      exampleTeen: "Before exams you stopped seeing friends 'to study'. An hour with friends at the weekend will ease the stress and help you study better."
    }
  },
  {
    id: "dunbar-6", source: "dunbar", tags: ["friendship","relationships"],
    ru: {
      title: "Мы дружим с похожими",
      essence: "Дружбу скрепляет сходство: откуда ты, что любишь, как шутишь и во что веришь.",
      why: "Данбар описывает «семь столпов дружбы» — то, что чаще всего объединяет друзей: язык, место, где вырос, образование, увлечения, взгляды на мир, чувство юмора и вкусы в музыке. Чем больше совпадений, тем легче и крепче связь, потому что с похожими людьми меньше нужно объяснять. Это полезно знать, когда ищешь друзей: начинай с общих интересов и мест. Но есть и ловушка: если дружить только с похожими, мир сужается. Самые интересные дружбы иногда рождаются вопреки различиям — когда одно-два сильных совпадения перевешивают всё остальное.",
      example: "Ты переехал в новую страну и не можешь найти друзей. Начни с того, что тебе близко: клуб по твоему хобби, земляки, люди с похожим чувством юмора.",
      exampleTeen: "Ты дружишь только с теми, кто играет в те же игры. Попробуй пообщаться с кем-то из другой компании — может, у вас совпадёт чувство юмора."
    },
    en: {
      title: "We befriend people like us",
      essence: "Friendship is held together by similarity: where you're from, what you love, how you joke, what you believe.",
      why: "Dunbar describes the 'seven pillars of friendship' — what most often unites friends: language, where you grew up, education, interests, worldview, sense of humour and taste in music. The more of these you share, the easier and stronger the bond, because with similar people there's less to explain. That's useful to know when you're looking for friends: start with shared interests and places. But there's a trap: if you only befriend people like you, your world shrinks. Some of the most interesting friendships form despite differences — when one or two strong matches outweigh everything else.",
      example: "You've moved to a new country and can't make friends. Start with what's close to you: a club for your hobby, people from your home country, people with your sense of humour.",
      exampleTeen: "You only hang out with people who play the same games. Try talking to someone from a different group — your sense of humour might match."
    }
  },
  {
    id: "dunbar-7", source: "dunbar", tags: ["friendship","love","boundaries"],
    ru: {
      title: "Влюбился — не теряй друзей",
      essence: "Новая любовь обычно вытесняет пару близких друзей. Заметь это — и сохрани их.",
      why: "Данбар обнаружил закономерность: когда человек влюбляется, его ближний круг не растёт — новый человек занимает место, и в среднем двое близких друзей отодвигаются дальше. Причина простая: время ограничено, а влюблённость забирает его почти целиком. Сначала это кажется естественным и даже правильным. Но если отношения закончатся или в них будет трудный период, окажется, что опереться больше не на кого. Поэтому стоит сознательно беречь хотя бы пару дружб, даже когда всё внимание тянет к одному человеку, — и не обижаться на друга, который сейчас влюблён, а напомнить о себе.",
      example: "С начала отношений ты полгода не видел лучшего друга. Позвони ему и договорись о регулярной встрече — вдвоём, без пары.",
      exampleTeen: "Лучшая подруга начала встречаться с кем-то и почти пропала. Не обижайся молча — скажи, что скучаешь, и предложи встречаться хотя бы раз в неделю."
    },
    en: {
      title: "In love? Don't lose your friends",
      essence: "New love usually pushes out a couple of close friends. Notice it — and keep them.",
      why: "Dunbar found a pattern: when someone falls in love, their inner circle doesn't grow — the new person takes a place, and on average two close friends get pushed further out. The reason is simple: time is limited, and being in love takes almost all of it. At first this seems natural, even right. But if the relationship ends or hits a hard patch, there's no one left to lean on. So it's worth deliberately protecting at least a couple of friendships, even when all your attention is pulled to one person — and not to take offence at a friend who's in love, but to remind them you're there.",
      example: "Since the relationship began, you haven't seen your best friend for six months. Call him and set up a regular meet-up — just the two of you.",
      exampleTeen: "Your best friend started going out with someone and has almost disappeared. Don't sulk silently — tell her you miss her and suggest meeting at least once a week."
    }
  },
  {
    id: "dunbar-8", source: "dunbar", tags: ["family","friendship"],
    ru: {
      title: "Семья прощает больше",
      essence: "Родственные связи переживают паузы и ссоры, а дружба без ухода рвётся.",
      why: "Данбар называет это «семейной надбавкой»: с родственниками мы обычно остаёмся связаны, даже если долго не общались или сильно поссорились. Семья тянет друг к другу, помогает без расчёта и легче прощает. Дружба устроена иначе: её держит только взаимное желание и вложенное время, поэтому без ухода она быстро слабеет. Из этого следуют два вывода. Друзьям нужно больше осознанного внимания, чем кажется. А семья — это ресурс, который не стоит принимать как должное: её прощение не бесконечно, и тепло там тоже требует заботы.",
      example: "Ты легко пропадаешь на месяцы и для друзей, и для родителей. С родителями связь переживёт паузу, а друзья могут отдалиться — пиши им первым.",
      exampleTeen: "С братом вы ругаетесь и тут же миритесь, а с другом после одной ссоры уже неделю не говорите. Дружбе нужно больше бережности — сделай шаг первым."
    },
    en: {
      title: "Family forgives more",
      essence: "Family ties survive gaps and fights; friendships without care fall apart.",
      why: "Dunbar calls it the 'kinship premium': we usually stay connected to relatives even after a long silence or a big fight. Family pulls together, helps without keeping score and forgives more easily. Friendship works differently: it's held only by mutual wish and invested time, so without care it weakens quickly. Two conclusions follow. Friends need more deliberate attention than it seems. And family is a resource not to be taken for granted: its forgiveness isn't endless, and warmth there needs looking after too.",
      example: "You easily disappear for months, from friends and parents alike. Your bond with your parents will survive the gap, but friends may drift — reach out to them first.",
      exampleTeen: "You and your brother fight and make up straight away, but after one fight with a friend you haven't spoken for a week. Friendship needs more care — make the first move."
    }
  },
  {
    id: "barker-1", source: "barker", tags: ["relationships","mindset"],
    ru: {
      title: "Людей читать сложнее, чем кажется",
      essence: "Первое впечатление часто ошибочно — суди по поступкам в разных ситуациях.",
      why: "Нам кажется, что мы хорошо разбираемся в людях с первого взгляда: по лицу, голосу, манере держаться. Баркер собирает исследования, которые показывают обратное — в распознавании лжи и характера люди угадывают лишь чуть лучше, чем подбрасывая монетку. Первое впечатление цепляется за мелочи и стереотипы, а потом мы годами подгоняем факты под него. Надёжнее смотреть на то, как человек ведёт себя в разных ситуациях: когда ему неудобно, когда никто не видит, когда он что-то теряет. Характер виден не в разговоре, а в повторяющихся поступках.",
      example: "Новый коллега показался тебе высокомерным на первой встрече, и ты избегаешь его. Дай ему пару недель — возможно, он просто волновался.",
      exampleTeen: "Новенький в классе кажется странным, потому что мало говорит. Не спеши с выводами — посмотри, какой он, когда команде нужна помощь."
    },
    en: {
      title: "People are harder to read than you think",
      essence: "First impressions are often wrong — judge by actions across different situations.",
      why: "We feel we can read people at first glance: by their face, voice, the way they carry themselves. Barker gathers research showing the opposite — at spotting lies and character, people do only slightly better than a coin toss. A first impression latches onto details and stereotypes, and then for years we bend the facts to fit it. It's more reliable to watch how someone behaves in different situations: when it's inconvenient for them, when nobody's watching, when they stand to lose something. Character shows not in a conversation but in repeated actions.",
      example: "A new colleague seemed arrogant at the first meeting, and you've been avoiding him. Give him a couple of weeks — maybe he was just nervous.",
      exampleTeen: "The new kid in class seems weird because he barely talks. Don't rush to judge — see what he's like when the team needs help."
    }
  },
  {
    id: "barker-2", source: "barker", tags: ["friendship","relationships"],
    ru: {
      title: "Друг познаётся в затратах",
      essence: "Дружба видна по тому, что человек отдаёт, когда это неудобно. Слова дешёвые, время — нет.",
      why: "Сказать «я всегда за тебя» ничего не стоит, поэтому слова мало говорят о дружбе. Баркер обращает внимание на то, что действительно трудно подделать: время, силы и неудобство. Друг приезжает помочь с переездом в выходной, сидит с тобой в больнице, остаётся, когда тебе плохо и с тобой невесело. Это «дорогие сигналы» — они доказывают ценность человека для другого лучше любых обещаний. Работает это в обе стороны: хочешь, чтобы друг знал, что он тебе важен, — отдай ему то, что тебе дорого стоит, а не то, что легко.",
      example: "Ты не уверен, кто из знакомых — настоящий друг. Вспомни, кто был рядом, когда тебе было трудно и неудобно, — ответ обычно в этом.",
      exampleTeen: "Многие пишут тебе «ты лучший», но в больницу после травмы пришёл только один друг. Вот он и есть настоящий — цени его."
    },
    en: {
      title: "A friend is known by what it costs them",
      essence: "Friendship shows in what someone gives when it's inconvenient. Words are cheap; time isn't.",
      why: "Saying 'I've always got your back' costs nothing, so words tell us little about friendship. Barker points to what's genuinely hard to fake: time, effort and inconvenience. A friend comes to help you move on their day off, sits with you at the hospital, stays when you're down and not much fun. These are 'costly signals' — they prove your value to someone better than any promise. It works both ways: if you want a friend to know they matter, give them something that costs you, not something easy.",
      example: "You're not sure which of your acquaintances is a real friend. Think about who was there when it was hard and inconvenient — that's usually the answer.",
      exampleTeen: "Lots of people message you 'you're the best', but only one friend came to the hospital after your injury. That's the real one — value him."
    }
  },
  {
    id: "barker-3", source: "barker", tags: ["emotions","friendship","health"],
    ru: {
      title: "Одиночество — сигнал, как голод",
      essence: "Одиночество — не приговор и не слабость, а сигнал, что пора к людям.",
      why: "Баркер опирается на исследования психолога Джона Качиоппо: одиночество работает как голод или жажда — это сигнал тела, что нам не хватает чего-то жизненно важного, в данном случае людей. Стыдиться его не нужно, им нужно воспользоваться. Но есть ловушка: в одиночестве мозг переходит в режим защиты и начинает видеть угрозу там, где её нет. Мы чаще замечаем холодность, хуже думаем о людях и сами ведём себя настороженно — и от этого становимся ещё более одинокими. Поэтому, чувствуя одиночество, полезно помнить, что твоя подозрительность может быть его голосом, а не правдой.",
      example: "После переезда ты чувствуешь себя одиноко и замечаешь, что все кажутся тебе холодными. Это может быть голос одиночества. Сделай шаг навстречу хотя бы одному человеку.",
      exampleTeen: "Ты давно ни с кем не общался после уроков и уверен, что никто не хочет с тобой дружить. Это одиночество искажает картину — попробуй заговорить с соседом по парте."
    },
    en: {
      title: "Loneliness is a signal, like hunger",
      essence: "Loneliness isn't a verdict or a weakness — it's a signal to go towards people.",
      why: "Barker draws on research by psychologist John Cacioppo: loneliness works like hunger or thirst — it's the body's signal that we're missing something vital, in this case people. There's no need to be ashamed of it; it's something to act on. But there's a trap: when lonely, the brain switches into defence mode and starts seeing threats that aren't there. We notice coldness more, think worse of people and act guarded ourselves — which makes us even lonelier. So when you feel lonely, it helps to remember your suspicion may be loneliness talking, not the truth.",
      example: "After moving you feel lonely and notice everyone seems cold. That may be loneliness talking. Take a step towards at least one person.",
      exampleTeen: "You haven't hung out with anyone after school for ages and you're sure nobody wants to be your friend. Loneliness is distorting the picture — try talking to the kid next to you."
    }
  },
  {
    id: "barker-4", source: "barker", tags: ["love","relationships","mindset"],
    ru: {
      title: "Хорошие иллюзии в любви",
      essence: "Пары, которые видят друг друга чуть лучше, чем есть, счастливее — и часто дорастают до этого образа.",
      why: "Нас учат смотреть на близких трезво и без розовых очков. Но исследования психолога Сандры Мюррей, которые приводит Баркер, показывают неожиданное: в счастливых парах люди видят партнёра немного лучше, чем он сам себя видит, — добрее, умнее, надёжнее. И со временем человек начинает соответствовать этому образу: когда в тебя верят, хочется оправдать доверие. Речь не о том, чтобы закрывать глаза на жестокость или ложь. Речь о щедрости взгляда: замечать в человеке лучшее и толковать сомнительное в его пользу. Это работает и в дружбе, и в семье.",
      example: "Муж забыл про важную для тебя дату. Можно решить «ему всё равно», а можно — «он сейчас перегружен». Второе толкование чаще правдиво и сохраняет тепло.",
      exampleTeen: "Друг не пришёл на твой матч. Прежде чем решить, что он тебя не ценит, подумай о хорошем объяснении и просто спроси."
    },
    en: {
      title: "Good illusions in love",
      essence: "Couples who see each other a little better than they are, are happier — and often grow into that image.",
      why: "We're taught to see loved ones realistically, without rose-tinted glasses. But research by psychologist Sandra Murray, which Barker cites, shows something unexpected: in happy couples, people see their partner slightly better than the partner sees themselves — kinder, smarter, more reliable. And over time the person starts living up to that image: when someone believes in you, you want to justify it. This isn't about ignoring cruelty or lies. It's about generosity of view: noticing the best in someone and giving them the benefit of the doubt. It works in friendship and family too.",
      example: "Your husband forgot a date that matters to you. You could decide 'he doesn't care', or 'he's overloaded right now'. The second reading is more often true and keeps things warm.",
      exampleTeen: "A friend didn't come to your match. Before deciding he doesn't value you, think of a kind explanation and simply ask."
    }
  },
  {
    id: "barker-5", source: "barker", tags: ["love","habits","energy"],
    ru: {
      title: "Новое вместе держит любовь живой",
      essence: "Страсть угасает от рутины. Делайте вместе новое — это возвращает чувство начала.",
      why: "Почти во всех отношениях яркость первых месяцев со временем тускнеет — это нормально, мозг привыкает. Психолог Артур Арон, на которого ссылается Баркер, показал, что вернуть часть этого чувства помогают новые и немного волнующие занятия вместе: незнакомое место, новое хобби, небольшое приключение. В начале отношений партнёр расширял твой мир, и мозг связывает это расширение с ним. Когда вы снова вместе пробуете новое, связь оживает. Ужин в том же ресторане — приятно, но поход в горы или урок танцев сблизит сильнее. Это работает и в дружбе, и с детьми.",
      example: "Каждая пятница у вас — кино дома. Раз в месяц замените её чем-то новым для обоих: скалодром, мастер-класс, поездка в незнакомый город.",
      exampleTeen: "С лучшим другом вы всегда играете в одно и то же. Попробуйте вместе что-то новое — поход, новую секцию, свой фильм на телефон."
    },
    en: {
      title: "Doing new things together keeps love alive",
      essence: "Passion fades with routine. Doing something new together brings back the early feeling.",
      why: "In almost every relationship the brightness of the first months fades over time — that's normal, the brain gets used to it. Psychologist Arthur Aron, whom Barker cites, showed that new and slightly exciting activities together help bring some of that feeling back: an unfamiliar place, a new hobby, a small adventure. Early in a relationship your partner expanded your world, and the brain links that expansion with them. When you try something new together again, the connection comes alive. Dinner at the same restaurant is nice, but a hike or a dance class will bring you closer. It works in friendship and with children too.",
      example: "Every Friday you watch a film at home. Once a month, swap it for something new to you both: a climbing wall, a workshop, a trip to an unfamiliar town.",
      exampleTeen: "You and your best friend always play the same thing. Try something new together — a hike, a new club, making your own film on a phone."
    }
  },
  {
    id: "barker-6", source: "barker", tags: ["communication","relationships","friendship"],
    ru: {
      title: "Хороший слушатель — редкость",
      essence: "Большинство людей в разговоре ждут своей очереди говорить. Умение слушать сближает быстрее остроумия.",
      why: "Нам кажется, что понравиться можно интересными историями и шутками. Но люди лучше всего запоминают тех, с кем им самим было интересно говорить. Беда в том, что большинство в разговоре не слушает, а готовит свой ответ, ждёт паузы или переводит тему на себя. Настоящее слушание — задавать уточняющие вопросы, возвращаться к тому, что человек сказал раньше, не перебивать и не спешить с советом. Это редкий навык, поэтому он так ценится: рядом с хорошим слушателем человек чувствует себя важным. А это и есть начало дружбы.",
      example: "На встрече с новыми людьми ты стараешься блеснуть рассказами. Попробуй наоборот: задай три вопроса и запомни ответы — тебя запомнят лучше.",
      exampleTeen: "Друг рассказывает про свою игру, а ты ждёшь, чтобы рассказать про свою. Задай ему вопрос о том, что он сказал, — ему будет приятно."
    },
    en: {
      title: "A good listener is rare",
      essence: "Most people in a conversation are just waiting their turn. Real listening brings people closer faster than wit.",
      why: "We think we win people over with interesting stories and jokes. But people remember best those they found it interesting to talk to themselves. The trouble is that most of us don't listen in conversation: we prepare our reply, wait for a pause or steer the topic back to ourselves. Real listening means asking follow-up questions, coming back to something the person said earlier, not interrupting and not rushing to advise. It's a rare skill, which is why it's valued: next to a good listener, a person feels important. And that's how friendship starts.",
      example: "Meeting new people, you try to impress them with stories. Try the opposite: ask three questions and remember the answers — they'll remember you better.",
      exampleTeen: "A friend is telling you about his game and you're waiting to talk about yours. Ask him a question about what he said — he'll appreciate it."
    }
  },
  {
    id: "barker-7", source: "barker", tags: ["relationships","friendship","spirit"],
    ru: {
      title: "Человеку нужно своё племя",
      essence: "Кроме близких людей, нам нужна принадлежность к группе: команда, клуб, общее дело.",
      why: "Мы много говорим о паре и близких друзьях, но Баркер напоминает, что человек миллионы лет жил племенами, и потребность принадлежать к группе в нас никуда не делась. Команда, хор, клуб, волонтёры, соседское сообщество дают то, чего не дают отдельные отношения: чувство «я — часть чего-то большего», общую цель и роль, в которой ты нужен. Исследования показывают, что люди, включённые в такие группы, легче переживают трудности и реже чувствуют пустоту. Если жизнь кажется одинокой даже при хороших друзьях, возможно, не хватает именно своего племени.",
      example: "У тебя хорошая семья и пара друзей, но всё равно не хватает чего-то. Присоединись к группе с общим делом — забег, волонтёрство, любительский хор.",
      exampleTeen: "Ты дружишь с двумя ребятами, но чувствуешь себя одиноко. Попробуй команду, кружок или школьный проект — там появляется чувство «мы»."
    },
    en: {
      title: "Everyone needs a tribe",
      essence: "Beyond close people, we need to belong to a group: a team, a club, a shared cause.",
      why: "We talk a lot about partners and close friends, but Barker reminds us that humans lived in tribes for millions of years, and the need to belong to a group hasn't gone anywhere. A team, a choir, a club, volunteers or a neighbourhood community give something individual relationships can't: the sense that 'I'm part of something bigger', a shared goal and a role in which you're needed. Research shows people who belong to such groups cope with hardship better and feel empty less often. If life feels lonely even with good friends, what's missing may be a tribe of your own.",
      example: "You have a good family and a couple of friends, but something's still missing. Join a group with a shared purpose — a running club, volunteering, an amateur choir.",
      exampleTeen: "You're friends with two kids but still feel lonely. Try a team, a club or a school project — that's where the feeling of 'us' comes from."
    }
  },
  {
    id: "evenings-1", source: "evenings", tags: ["habits","growth","mindset"],
    ru: {
      title: "Вечерний разбор дня",
      essence: "Пять минут вечером: что получилось, что нет и что завтра сделаю иначе.",
      why: "Сенека каждый вечер мысленно «судил» свой день: какую слабость я сегодня одолел, где удержался, в чём стал лучше. Бенджамин Франклин заканчивал день вопросом «что хорошего я сегодня сделал?». Смысл такой привычки не в самокритике, а в том, чтобы опыт превращался в выводы. Без разбора можно прожить один и тот же день тысячу раз и ничему не научиться: ошибки повторяются, удачи забываются. Короткий честный взгляд назад — без оправданий и без самобичевания — делает каждый день уроком. Чтобы привычка прижилась, держи её маленькой: три вопроса, пять минут.",
      example: "Перед сном спроси себя: что сегодня сработало на работе, где я сорвался на близких, что сделаю завтра по-другому. Запиши по одной строчке.",
      exampleTeen: "Вечером вспомни: что сегодня получилось в школе или на тренировке, где ты был неправ, и что попробуешь завтра. Хватит трёх строчек в заметках."
    },
    en: {
      title: "An evening review of the day",
      essence: "Five minutes in the evening: what worked, what didn't, and what I'll do differently tomorrow.",
      why: "Every evening Seneca mentally put his day on trial: what weakness did I overcome today, where did I hold back, how did I improve? Benjamin Franklin ended each day with the question 'what good have I done today?'. The point of such a habit isn't self-criticism but turning experience into lessons. Without a review you can live the same day a thousand times and learn nothing: mistakes repeat, successes are forgotten. A short, honest look back — no excuses and no beating yourself up — makes every day a lesson. To make it stick, keep it small: three questions, five minutes.",
      example: "Before bed, ask yourself: what worked at work today, where did I snap at my family, what will I do differently tomorrow? Write one line for each.",
      exampleTeen: "In the evening, think back: what went well at school or practice today, where were you wrong, and what will you try tomorrow? Three lines in your notes is enough."
    }
  },
  {
    id: "evenings-2", source: "evenings", tags: ["growth","habits","time"],
    ru: {
      title: "Вечер решает, кем ты станешь",
      essence: "День зарабатывает на жизнь, а полчаса вечером на своё дело меняют её направление.",
      why: "Рабочий день обычно принадлежит другим: начальнику, клиентам, расписанию. Вечер — единственное время, которое по-настоящему твоё, и чаще всего оно уходит в ленту и телевизор. Если отдавать хотя бы полчаса вечером одному своему делу — навыку, тексту, проекту, инструменту, — через год это сотни часов, а через три года ты уже не новичок. Для этого не нужна мотивация: нужны время, место и привычка начинать в одно и то же время. Бывают усталые вечера, когда диван побеждает, — это нормально. Важна не идеальность, а повторяемость.",
      example: "Ты давно хочешь сменить профессию, но «нет времени». Выдели полчаса после ужина четыре вечера в неделю на курс — через год у тебя будет портфолио.",
      exampleTeen: "Ты мечтаешь научиться монтировать видео. Полчаса каждый вечер вместо листания — и к лету ты будешь делать ролики, которые не стыдно показать."
    },
    en: {
      title: "Your evenings decide who you become",
      essence: "The day earns your living; half an hour each evening on something of your own changes its direction.",
      why: "The workday usually belongs to other people: your boss, clients, the schedule. The evening is the only time that's truly yours, and most often it disappears into feeds and TV. If you give even half an hour each evening to one thing of your own — a skill, some writing, a project, an instrument — in a year that's hundreds of hours, and in three years you're no longer a beginner. It doesn't take motivation: it takes time, a place and the habit of starting at the same hour. There'll be tired evenings when the sofa wins — that's normal. What matters isn't perfection but repetition.",
      example: "You've long wanted to change careers but 'have no time'. Give half an hour after dinner four evenings a week to a course — in a year you'll have a portfolio.",
      exampleTeen: "You dream of learning video editing. Half an hour every evening instead of scrolling — and by summer you'll make videos you're proud to show."
    }
  },
  {
    id: "evenings-3", source: "evenings", tags: ["growth","mindset","relationships"],
    ru: {
      title: "Проводи вечера с великими умами",
      essence: "Ты становишься похож на тех, с кем проводишь вечера, — в том числе на авторов, которых читаешь.",
      why: "Мы перенимаем привычки, взгляды и даже представление о «нормальном» у тех, с кем проводим время. Если вечера занимает бесконечная лента, наши мысли собираются из чужих обрывков и споров. Чтение хороших книг — способ проводить время с самыми мудрыми людьми, которые когда-либо жили, даже если рядом таких нет. Марк Аврелий называл досуг школой для души, а не способом убить время. Полчаса чтения перед сном не только учат, но и успокаивают: ты видишь, как люди мудрее тебя справлялись с худшим. Речь не о количестве книг, а о том, чем ты кормишь свой ум.",
      example: "Перед сном ты час листаешь новости и засыпаешь встревоженным. Замени последние полчаса книгой — даже по десять страниц в вечер это двадцать книг в год.",
      exampleTeen: "Вместо коротких видео перед сном возьми книгу о том, что тебе интересно, — про космос, спорт или великих людей. Ты будешь знать то, чего не знают в классе."
    },
    en: {
      title: "Spend your evenings with great minds",
      essence: "You become like those you spend your evenings with — including the authors you read.",
      why: "We absorb habits, views and even our sense of what's 'normal' from the people we spend time with. If an endless feed fills our evenings, our thoughts are assembled from other people's fragments and arguments. Reading good books is a way of spending time with the wisest people who ever lived, even when none are around. Marcus Aurelius called leisure a school for the soul, not a way to kill time. Half an hour of reading before bed doesn't just teach — it calms: you see how people wiser than you dealt with worse. It's not about how many books, but about what you feed your mind.",
      example: "Before bed you scroll the news for an hour and fall asleep anxious. Swap the last half hour for a book — even ten pages a night adds up to twenty books a year.",
      exampleTeen: "Instead of short videos before bed, pick up a book about something you're curious about — space, sport or great people. You'll know things nobody else in class does."
    }
  },
  {
    id: "evenings-4", source: "evenings", tags: ["friendship","growth","relationships"],
    ru: {
      title: "Круг взаимного роста",
      essence: "Собери несколько людей, которые регулярно встречаются, чтобы помогать друг другу становиться лучше.",
      why: "В двадцать один год у Бенджамина Франклина не было ни денег, ни связей. Он собрал небольшой клуб друзей — «Хунто», — которые каждую пятничную ночь встречались, чтобы обсуждать вопросы морали, науки и жизни и помогать друг другу расти. Клуб просуществовал почти сорок лет, и Франклин называл его лучшей школой, какая тогда была. Главное в таком кругу — общая цель: не просто проводить время, а делать друг друга лучше. Каждый приносит вопрос, идею или проблему, и все вместе думают над ней. Такой круг даёт то, чего не дают ни книги, ни одиночная работа: честный взгляд со стороны и людей, которые растут рядом.",
      example: "Позови трёх знакомых, которые тоже что-то строят, и встречайтесь раз в две недели: каждый рассказывает о задаче, а остальные помогают советом.",
      exampleTeen: "Собери пару друзей, которые тоже хотят чему-то научиться, и раз в неделю показывайте друг другу, что сделали: рисунки, код, трюки на скейте."
    },
    en: {
      title: "A circle for growing together",
      essence: "Gather a few people who meet regularly to help each other become better.",
      why: "At twenty-one, Benjamin Franklin had neither money nor connections. He gathered a small club of friends — the Junto — who met every Friday night to discuss questions of morality, science and life and to help each other grow. The club lasted nearly forty years, and Franklin called it the best school of its time. What matters in such a circle is a shared purpose: not just spending time together, but making each other better. Everyone brings a question, an idea or a problem, and the group thinks it through together. A circle like this gives what neither books nor working alone can: an honest outside view, and people who grow alongside you.",
      example: "Invite three acquaintances who are also building something, and meet every two weeks: each describes a challenge, and the others help with advice.",
      exampleTeen: "Gather a couple of friends who also want to learn something, and once a week show each other what you've made: drawings, code, skateboard tricks."
    }
  },
  {
    id: "regret-1", source: "regret", tags: ["mindset","growth","emotions"],
    ru: {
      title: "Выбери, о чём жалеть",
      essence: "Сожаление будет при любом выборе. Вопрос не «как не ошибиться», а «с каким сожалением я готов жить».",
      why: "Мысль, которую приписывают Кьеркегору, звучит жёстко: что бы ты ни выбрал, ты будешь об этом жалеть — женишься или нет, переедешь или останешься. Это не повод опускать руки, а наоборот — освобождение. Если сожаление неизбежно, бессмысленно ждать «правильного» варианта без потерь и откладывать решение годами. Остаётся честный вопрос: какое сожаление легче нести? Чаще всего люди жалеют сильнее не о том, что попробовали и не получилось, а о том, на что так и не решились. Поэтому сожаление о попытке обычно переносится легче, чем сожаление о бездействии.",
      example: "Ты третий год думаешь, уйти ли в своё дело. Останешься — будешь жалеть, что не попробовал; уйдёшь — иногда будешь скучать по стабильности. Спроси себя, какое из двух сожалений ты готов носить через десять лет.",
      exampleTeen: "Ты боишься пробоваться в школьный спектакль, вдруг не возьмут. Не пойдёшь — будешь жалеть весь год, что даже не попытался; не возьмут — пожалеешь пару дней. Что ты выберешь?"
    },
    en: {
      title: "Choose what to regret",
      essence: "Every choice comes with regret. The question isn't how to avoid mistakes but which regret you're willing to live with.",
      why: "A thought attributed to Kierkegaard sounds harsh: whatever you choose, you'll regret it — marry or don't, move or stay. That's not a reason to give up; it's a release. If regret is unavoidable, there's no point waiting years for the 'right' option with nothing lost. What's left is an honest question: which regret is easier to carry? Most people regret not what they tried and failed at, but what they never dared to do. So the regret of having tried is usually lighter than the regret of having done nothing.",
      example: "For three years you've wondered whether to start your own business. Stay and you'll regret never trying; go and you'll sometimes miss the security. Ask which of the two regrets you're willing to carry ten years from now.",
      exampleTeen: "You're scared to audition for the school play in case you don't get in. Skip it and you'll regret not even trying all year; get turned down and you'll regret it for a couple of days. Which do you pick?"
    }
  },
  {
    id: "regret-2", source: "regret", tags: ["mindset","emotions","self-worth"],
    ru: {
      title: "Непрожитая жизнь всегда кажется лучше",
      essence: "Неизбранная дорога манит, потому что ты видишь только её красоту, а не её трудности.",
      why: "Когда мы сомневаемся в своём выборе, мы сравниваем настоящую жизнь — со скукой, проблемами и усталостью — с воображаемой, где всё сложилось идеально. Это нечестное сравнение: у непрожитой жизни нет ни счетов, ни плохих дней, ни скучных понедельников, потому что мы их просто не прожили. Кьеркегор замечал, что непройденный путь всегда кажется загадочным и привлекательным. Проблема не в выборе, а в том, что мы романтизируем то, чего не знаем. Полезно напоминать себе: у другого варианта были бы свои трудности — просто ты их не видишь.",
      example: "Тебе кажется, что если бы ты остался в другом городе, жизнь была бы ярче. Вспомни, почему ты уехал, — и что у той жизни тоже были бы будни и проблемы.",
      exampleTeen: "Ты жалеешь, что выбрал футбол, а не баскетбол, где играют твои друзья. Скорее всего, там тоже были бы тяжёлые тренировки и обидные проигрыши — ты просто их не видишь."
    },
    en: {
      title: "The unlived life always looks better",
      essence: "The road not taken is alluring because you only see its beauty, not its hardships.",
      why: "When we doubt our choices, we compare our real life — with its boredom, problems and tiredness — to an imagined one where everything worked out perfectly. That's an unfair comparison: the unlived life has no bills, no bad days and no dull Mondays, simply because we never lived it. Kierkegaard noted that the untravelled path always looks mysterious and attractive. The problem isn't the choice but that we romanticise what we don't know. It helps to remind yourself: the other option would have had its own difficulties — you just can't see them.",
      example: "You feel that if you'd stayed in another city, life would be more exciting. Remember why you left — and that that life would also have had its routines and problems.",
      exampleTeen: "You regret choosing football over basketball, where your friends play. Most likely there'd be tough practices and painful losses there too — you just don't see them."
    }
  },
  {
    id: "jung-1", source: "jung", tags: ["emotions","self-worth","growth"],
    ru: {
      title: "Подружись со своей тенью",
      essence: "То, что ты в себе прячешь, не исчезает — оно всплывает там, где не ждёшь.",
      why: "Карл Юнг называл тенью всё, что мы в себе отрицаем, подавляем или не замечаем: страхи, зависть, злость, старые привычки защищаться, даже чужие убеждения, взятые без проверки. Подавленное чувство похоже на мяч, который держишь под водой: стоит отвлечься — и он выстреливает на поверхность. Это может быть вспышка из-за мелочи, плохой сон или тревога без причины. Юнг советовал не воевать с тенью, а знакомиться с ней: с любопытством спросить себя, откуда это во мне и что оно пытается защитить. Сначала это страшно, но то, что ты осознал, перестаёт управлять тобой исподтишка.",
      example: "Тебя бесит коллега, который громко хвастается успехами. Спроси себя честно: может, ты сам хочешь, чтобы твою работу замечали, но запрещаешь себе об этом говорить?",
      exampleTeen: "Ты вдруг сорвался на друга из-за ерунды. Остановись и подумай, что на самом деле копилось внутри: может, обида на кого-то другого или страх перед контрольной?"
    },
    en: {
      title: "Befriend your shadow",
      essence: "What you hide in yourself doesn't disappear — it surfaces where you least expect it.",
      why: "Carl Jung called the shadow everything we deny, suppress or fail to notice in ourselves: fears, envy, anger, old defensive habits, even other people's beliefs taken on without question. A suppressed feeling is like a ball held underwater: the moment you relax, it shoots to the surface. It can show up as an outburst over something small, poor sleep or anxiety for no clear reason. Jung advised not fighting the shadow but getting to know it: asking with curiosity where this comes from in me and what it's trying to protect. It's scary at first, but what you've become aware of stops steering you from behind.",
      example: "A colleague who loudly boasts about his wins drives you mad. Ask yourself honestly: maybe you want your own work to be noticed but won't let yourself say so?",
      exampleTeen: "You suddenly snapped at a friend over nothing. Stop and think about what had really been building up: maybe hurt about someone else, or fear of a test?"
    }
  },
  {
    id: "jung-2", source: "jung", tags: ["self-worth","growth","emotions"],
    ru: {
      title: "Цельность, а не идеальность",
      essence: "Не отрезай в себе «неправильные» части — собери их вместе.",
      why: "Попытка стать идеальным требует постоянно избавляться от того, что в себе не нравится, и это изматывает: ты будто всё время сломан и нуждаешься в ремонте. Юнг предлагал другую цель — цельность. Разбитый горшок можно склеить, только если собрать все осколки, даже самые некрасивые. Так и с человеком: мягкость и твёрдость, логика и чувства, светлое и тёмное — не враги, а части одного целого. Задача не в том, чтобы задушить одну сторону ради другой, а в том, чтобы научить их работать вместе: например, оставаясь добрым, научиться говорить «нет».",
      example: "Ты привык быть «удобным» и никогда не спорить. Цельность — не стать жёстким, а добавить к своей мягкости умение спокойно отстаивать своё мнение.",
      exampleTeen: "Ты считаешь себя «серьёзным» и стесняешься дурачиться. Можно быть и тем, и другим: умным на уроке и смешным с друзьями — это всё ты."
    },
    en: {
      title: "Whole, not perfect",
      essence: "Don't cut off the 'wrong' parts of yourself — bring them together.",
      why: "Trying to be perfect means constantly getting rid of what you dislike in yourself, and that's exhausting: it's as if you're always broken and in need of repair. Jung offered a different goal — wholeness. A broken pot can be glued back together only if you gather all the pieces, even the ugly ones. People are the same: softness and firmness, logic and feelings, light and dark aren't enemies but parts of one whole. The task isn't to smother one side for the sake of the other, but to teach them to work together: for example, staying kind while learning to say 'no'.",
      example: "You're used to being 'easy-going' and never arguing. Wholeness doesn't mean becoming harsh — it means adding to your gentleness the ability to calmly stand your ground.",
      exampleTeen: "You see yourself as 'serious' and feel shy about being silly. You can be both: clever in class and funny with friends — that's all you."
    }
  },
  {
    id: "jung-3", source: "jung", tags: ["self-worth","relationships","mindset"],
    ru: {
      title: "Знай свои маски",
      essence: "Маски — это нормально. Важно замечать, когда ты их носишь, и не путать с собой настоящим.",
      why: "Никто не бывает одинаковым везде: на работе мы вежливее, чем хочется, с незнакомцами говорим «всё хорошо», даже когда плохо, при одних людях сдержанны, при других — шумны. Юнг называл эту социальную оболочку персоной, от латинского «маска». Маски полезны: они помогают в трудных разговорах и берегут личное от посторонних. Опасность в другом — однажды забыть, где кончается маска и начинаешься ты. Поэтому полезно замечать: сейчас я в маске? зачем она мне здесь? Юнг считал, что главная задача жизни — стать тем, кто ты есть на самом деле.",
      example: "На работе ты всегда «железный» руководитель, и дома тоже перестал показывать усталость. Позволь себе снять эту маску с близкими — им нужен ты, а не роль.",
      exampleTeen: "В компании ты играешь роль «крутого, которому всё равно», хотя тебе не всё равно. Попробуй хотя бы с одним другом быть собой — и посмотри, что изменится."
    },
    en: {
      title: "Know your masks",
      essence: "Masks are fine. What matters is noticing when you wear them and not mistaking them for the real you.",
      why: "Nobody is the same everywhere: at work we're more polite than we'd like, with strangers we say 'I'm fine' even when we're not, with some people we're reserved, with others loud. Jung called this social shell the persona, from the Latin for 'mask'. Masks are useful: they help in difficult conversations and protect what's private from outsiders. The danger lies elsewhere — forgetting one day where the mask ends and you begin. So it helps to notice: am I wearing a mask right now? why do I need it here? Jung believed the great task of life is to become who you truly are.",
      example: "At work you're always the 'iron' manager, and at home you've stopped showing that you're tired too. Let yourself take that mask off with your family — they need you, not the role.",
      exampleTeen: "With your friends you play the role of someone 'too cool to care', even though you do care. Try being yourself with at least one friend — and see what changes."
    }
  },
  {
    id: "dispenza-1", source: "dispenza", tags: ["self-worth","mindset","focus"],
    ru: {
      title: "Не знаешь, кто ты, — мир решит за тебя",
      essence: "Кто сам не решил, чего хочет и что ценит, тот живёт по чужим ответам.",
      why: "У мира всегда есть готовый ответ на вопрос «кто ты»: каким быть успешным, что носить, о чём мечтать, на что злиться. Пустое место не остаётся пустым: если своих ответов нет, их тихо подставят реклама, лента, компания и чужие ожидания. Джо Диспенза говорит о том же по-своему: если ты не управляешь своим умом, им будут управлять всё и все вокруг, а Юнгу приписывают слова о том, что мир спросит, кто ты, и если ты не знаешь — мир тебе скажет. Хуже всего, что человек при этом уверен, что выбирает сам. Знать себя — не значит один раз всё решить, а регулярно спрашивать: «это моё желание или его мне вложили?» Тот, кто знает свои ценности, тоже слышит мир, но решает сам.",
      example: "Ты хочешь машину побольше, потому что такая у всех коллег. Спроси себя, что тебе на самом деле важно: комфорт, статус или просто не выделяться.",
      exampleTeen: "Все в классе вдруг начали играть в одну игру, и ты тоже, хотя тебе не нравится. Попробуй понять, что нравится именно тебе, даже если это не модно."
    },
    en: {
      title: "If you don't know who you are, the world will tell you",
      essence: "Whoever hasn't decided what they want and value lives by other people's answers.",
      why: "The world always has a ready answer to the question 'who are you': how to be successful, what to wear, what to dream of, what to be angry about. An empty space doesn't stay empty: if you have no answers of your own, ads, feeds, your crowd and other people's expectations quietly fill it. Joe Dispenza puts it his own way: if you can't control your mind, everything and everyone else will — and Jung is credited with saying that the world will ask who you are, and if you don't know, the world will tell you. Worst of all, people are sure they're choosing for themselves. Knowing yourself isn't deciding everything once; it's regularly asking: 'is this my desire, or was it put there?' Someone who knows their values still hears the world, but makes their own decisions.",
      example: "You want a bigger car because all your colleagues have one. Ask yourself what really matters to you: comfort, status, or simply not standing out.",
      exampleTeen: "Suddenly everyone in class is playing the same game, and so are you, even though you don't like it. Try to work out what you actually enjoy, even if it isn't trendy."
    }
  },
  {
    id: "wiselife-1", source: "wiselife", tags: ["mindset","growth","focus"],
    ru: {
      title: "Спроси, зачем ты это делаешь",
      essence: "Не «что я делаю», а «почему» — и кто это решил: ты сегодняшний или ты десятилетней давности?",
      why: "Сократ ходил по Афинам и задавал людям простые вопросы — что такое смелость, справедливость, хорошая жизнь, — и они с удивлением обнаруживали, что не знают ответа. На суде он сказал, что жизнь без размышления не стоит того, чтобы её жить. Большую часть времени мы делаем то, что когда-то решили, и больше не проверяем, нужно ли нам это до сих пор. Работа, привычки, цели часто живут по инерции, хотя тот, кто их выбирал, уже стал другим. Первый шаг к осмысленной жизни — не правильный ответ, а честный вопрос. Простое упражнение: выпиши три дела, на которые уходит больше всего времени, и рядом — зачем ты их делаешь.",
      example: "Ты пять вечеров в неделю задерживаешься на работе. Спроси себя: зачем? Это ради цели, в которую ты всё ещё веришь, или просто так повелось?",
      exampleTeen: "Ты ходишь в секцию, которую выбрали родители, когда тебе было семь. Спроси себя, зачем ты ходишь сейчас: тебе это нравится, или ты просто ни разу не задумывался?"
    },
    en: {
      title: "Ask why you do what you do",
      essence: "Not 'what am I doing' but 'why' — and who decided: you today, or you ten years ago?",
      why: "Socrates walked around Athens asking people simple questions — what is courage, justice, a good life? — and they were surprised to find they didn't know the answer. At his trial he said the unexamined life is not worth living. Most of the time we do what we decided long ago and never check whether we still need it. Jobs, habits and goals often run on inertia, even though the person who chose them has since changed. The first step towards a meaningful life isn't the right answer but an honest question. A simple exercise: write down the three things that take most of your time, and next to each, why you do it.",
      example: "You stay late at work five evenings a week. Ask yourself: why? Is it for a goal you still believe in, or is it just how things have always been?",
      exampleTeen: "You go to a club your parents chose when you were seven. Ask yourself why you go now: do you enjoy it, or have you just never thought about it?"
    }
  },
  {
    id: "wiselife-2", source: "wiselife", tags: ["habits","growth","self-worth"],
    ru: {
      title: "Ты становишься тем, что делаешь",
      essence: "Смелым становятся через смелые поступки, добрым — через добрые. Характер растёт из повторения.",
      why: "Аристотель считал целью жизни процветание — делать хорошо то, к чему у тебя есть способности, и делать это долго. Он замечал, что одна ласточка не делает весны, а один хороший день не делает человека счастливым. Мы привыкли думать, что сначала нужно стать смелым или дисциплинированным, а потом поступать соответственно. Аристотель говорил наоборот: мы становимся справедливыми, совершая справедливые поступки, и смелыми — совершая смелые. Поэтому не обязательно сначала найти своё предназначение. Достаточно выбрать что-то, что стоит делать хорошо, и делать это снова и снова — смысл и мастерство обычно растут вместе.",
      example: "Ты хочешь быть человеком, который держит слово, но часто обещаешь лишнее. Начни с малого: неделю выполняй каждое, даже мелкое обещание — так и строится характер.",
      exampleTeen: "Ты хочешь стать смелее, но боишься отвечать у доски. Каждый урок поднимай руку хотя бы один раз — через месяц ты будешь тем, кто не боится."
    },
    en: {
      title: "You become what you do",
      essence: "We become brave by doing brave things and kind by doing kind ones. Character grows from repetition.",
      why: "Aristotle believed the goal of life is flourishing — doing well what you're capable of, and doing it over a long stretch of time. He noted that one swallow doesn't make a spring, and one good day doesn't make a person happy. We tend to think we must first become brave or disciplined and then act accordingly. Aristotle said the reverse: we become just by doing just acts and brave by doing brave ones. So you don't have to find your purpose first. It's enough to choose something worth doing well and do it again and again — meaning and mastery usually grow together.",
      example: "You want to be someone who keeps their word, but you often promise too much. Start small: for a week, keep every promise, even the tiny ones — that's how character is built.",
      exampleTeen: "You want to be braver, but you're scared to answer in front of the class. Raise your hand at least once every lesson — in a month you'll be someone who isn't afraid."
    }
  },
  {
    id: "wiselife-3", source: "wiselife", tags: ["mindset","growth","time"],
    ru: {
      title: "Жизнь понимают назад, а живут вперёд",
      essence: "Ясность приходит после шага, а не до него. Сделай маленький эксперимент — и пойми больше.",
      why: "Кьеркегор записал в дневнике, что жизнь можно понять только оглядываясь назад, но прожить её можно только двигаясь вперёд. Мы часто ждём, что сначала разберёмся, чего хотим, и только потом начнём действовать. Но узор жизни виден лишь со стороны, когда кусок пути уже пройден, а изнутри кажется, что ты просто бродишь вслепую. Это не ошибка, а нормальное состояние человека посередине своей истории. Чтобы появился взгляд назад, сначала нужен шаг вперёд. Поэтому вместо долгих раздумий полезно выбрать маленький эксперимент на месяц и судить его не по результату, а по тому, чему он тебя научил.",
      example: "Ты годами думаешь, подходит ли тебе дизайн. Пройди короткий курс и сделай один проект за месяц — за 30 дней ты узнаешь больше, чем за три года раздумий.",
      exampleTeen: "Ты не знаешь, кем хочешь стать, и это пугает. Попробуй за месяц три разных дела: кружок, подработку, проект с другом — и посмотри, что зацепило."
    },
    en: {
      title: "Life is understood backwards but lived forwards",
      essence: "Clarity comes after the step, not before it. Run a small experiment and you'll understand more.",
      why: "Kierkegaard wrote in his journal that life can only be understood backwards, but it must be lived forwards. We often wait to work out what we want first, and only then start acting. But the pattern of a life is visible only from outside, once a stretch of the road is behind you; from inside, it feels like wandering blind. That's not a mistake — it's the normal condition of a person in the middle of their story. To get the backward view, you first need a step forward. So instead of long deliberation, it helps to pick a small one-month experiment and judge it not by whether it worked, but by what it taught you.",
      example: "For years you've wondered whether design is for you. Take a short course and do one project in a month — in 30 days you'll learn more than in three years of thinking.",
      exampleTeen: "You don't know what you want to be, and that's scary. Try three different things in a month: a club, a part-time job, a project with a friend — and see what grabs you."
    }
  },
  {
    id: "wiselife-4", source: "wiselife", tags: ["spirit","mindset","growth"],
    ru: {
      title: "Не ты спрашиваешь жизнь — она спрашивает тебя",
      essence: "Вопрос не «в чём смысл моей жизни?», а «чего жизнь ждёт от меня здесь и сейчас?»",
      why: "Виктор Франкл, психиатр, прошедший нацистские концлагеря, заметил, что выживали чаще те, у кого было ради чего жить: человек, которого нужно найти, дело, которое нужно закончить. Из этого он сделал вывод, который переворачивает главный вопрос. Мы привыкли спрашивать: в чём смысл моей жизни, что она мне даст? Франкл считал, что это вопрос задом наперёд: это жизнь задаёт вопрос нам, а мы отвечаем на него своими поступками. Смысл не нужно выкапывать или ждать — его строят тем, что отдают близким, делу, которое важно, и тем, как встречают то, что нельзя изменить.",
      example: "Ты чувствуешь пустоту и ждёшь, что работа наконец даст тебе смысл. Спроси иначе: кому сейчас нужна моя помощь, что могу сделать только я?",
      exampleTeen: "Тебе кажется, что твоя жизнь скучная и бессмысленная. Спроси себя: кому я могу помочь на этой неделе — младшему брату, другу, бабушке?"
    },
    en: {
      title: "Life asks the questions, not you",
      essence: "The question isn't 'what is the meaning of my life?' but 'what does life expect of me, here and now?'",
      why: "Viktor Frankl, a psychiatrist who survived the Nazi concentration camps, noticed that those who survived were more often the ones who had something to live for: a person to find again, a piece of work to finish. From this he drew a conclusion that turns the big question around. We're used to asking: what is the meaning of my life, what will it give me? Frankl thought that question was backwards: it is life that asks us, and we answer with our actions. Meaning doesn't have to be dug up or waited for — it's built through what we give to the people we love, to work that matters, and through how we face what we cannot change.",
      example: "You feel empty and are waiting for work to finally give you meaning. Ask it differently: who needs my help right now, what can only I do?",
      exampleTeen: "Your life feels boring and pointless. Ask yourself: who can I help this week — your little brother, a friend, your grandma?"
    }
  },
  {
    id: "wiselife-5", source: "wiselife", tags: ["spirit","emotions","work"],
    ru: {
      title: "Сизиф может быть счастлив",
      essence: "Не жди финальной победы, чтобы почувствовать жизнь. Смысл можно найти в самом усилии.",
      why: "Альбер Камю пересказал миф о Сизифе, которого боги приговорили вечно вкатывать камень на гору, откуда тот снова скатывается. Камю считал, что мир не выдаёт смысл готовым, — и всё же закончил эссе словами: Сизифа нужно представлять счастливым. Его обстоятельства не изменились, но камень — это его камень, и то, как он встречает свою участь, принадлежит только ему. Большая часть жизни похожа на эту гору: одни и те же дела, повторные попытки, работа, которая никогда не заканчивается. Если ждать окончательной победы, чтобы почувствовать себя живым, можно пропустить почти всю жизнь. Смысл можно найти в самом движении, если выбрать его своим.",
      example: "Каждый вечер ты моешь посуду с раздражением, будто это наказание. Попробуй хоть раз сделать это спокойно и внимательно, как своё дело, — и заметь, что изменится.",
      exampleTeen: "Тренировки каждый день одинаковые, и кажется, что ты просто бегаешь по кругу. Найди в этом своё: следи, как ты становишься быстрее, и гордись тем, что не бросаешь."
    },
    en: {
      title: "Sisyphus can be happy",
      essence: "Don't wait for a final victory to feel alive. Meaning can be found in the effort itself.",
      why: "Albert Camus retold the myth of Sisyphus, whom the gods condemned to roll a boulder up a hill forever, only for it to roll back down. Camus believed the world doesn't hand out meaning ready-made — and yet he ended his essay with the words: one must imagine Sisyphus happy. His circumstances didn't change, but the boulder is his boulder, and how he meets his fate belongs to him alone. Much of life is like that hill: the same tasks, repeated attempts, work that never ends. If you wait for a final victory to feel alive, you can miss almost your whole life. Meaning can be found in the movement itself, if you choose it as your own.",
      example: "Every evening you wash the dishes with irritation, as if it were a punishment. Try doing it once calmly and attentively, as your own task — and notice what changes.",
      exampleTeen: "Practice is the same every day, and it feels like you're just running in circles. Find what's yours in it: notice how you're getting faster, and be proud that you don't quit."
    }
  }
];

// Связи между похожими мудростями (работают в обе стороны).
const RELATED_PAIRS = [
  ["cheatcodes-2", "rules20-5"], ["cheatcodes-2", "cheatcodes-12"], ["cheatcodes-1", "rules20-7"],
  ["cheatcodes-10", "rules20-17"], ["cheatcodes-3", "rules20-9"], ["cheatcodes-3", "cheatcodes-4"],
  ["cheatcodes-3", "cheatcodes-6"], ["cheatcodes-6", "placethem-2"], ["cheatcodes-8", "rules20-6"],
  ["cheatcodes-9", "placethem-4"], ["cheatcodes-11", "cheatcodes-7"], ["cheatcodes-5", "cheatcodes-4"],
  ["rules20-3", "rules20-10"], ["rules20-4", "rules20-13"], ["placethem-1", "placethem-2"],
  ["placethem-3", "placethem-4"], ["placethem-5", "placethem-1"], ["gita-1", "placethem-4"],
  ["gita-1", "gita-2"], ["gita-1", "cheatcodes-7"], ["gita-2", "cheatcodes-9"],
  ["gita-2", "cheatcodes-3"], ["gita-3", "cheatcodes-5"], ["gita-3", "cheatcodes-12"],
  ["gita-4", "placethem-5"], ["gita-4", "gita-5"], ["gita-5", "rules20-5"],
  ["gita-6", "cheatcodes-11"], ["gita-6", "cheatcodes-4"], ["gita-7", "cheatcodes-3"],
  ["gita-7", "placethem-4"], ["psy-1", "psy-8"], ["psy-2", "gita-2"],
  ["psy-2", "psy-4"], ["psy-3", "psy-16"], ["psy-4", "cheatcodes-9"],
  ["psy-4", "placethem-5"], ["psy-5", "psy-11"], ["psy-5", "placethem-1"],
  ["psy-6", "cheatcodes-6"], ["psy-6", "placethem-2"], ["psy-7", "psy-9"],
  ["psy-7", "rules20-5"], ["psy-8", "cheatcodes-11"], ["psy-9", "psy-20"],
  ["psy-10", "gita-4"], ["psy-10", "rules20-13"], ["psy-12", "rules20-9"],
  ["psy-12", "cheatcodes-3"], ["psy-13", "psy-19"], ["psy-13", "placethem-1"],
  ["psy-14", "cheatcodes-7"], ["psy-15", "psy-17"], ["psy-16", "rules20-17"],
  ["psy-16", "cheatcodes-1"], ["psy-17", "cheatcodes-7"], ["psy-17", "rules20-5"],
  ["psy-18", "placethem-2"], ["psy-18", "placethem-4"], ["psy-19", "cheatcodes-9"],
  ["psy-20", "gita-5"], ["nietzsche-1", "gita-3"], ["nietzsche-1", "cheatcodes-5"],
  ["nietzsche-2", "cheatcodes-7"], ["nietzsche-2", "cheatcodes-12"], ["nietzsche-3", "gita-3"],
  ["nietzsche-3", "psy-14"], ["nietzsche-4", "placethem-4"], ["nietzsche-4", "cheatcodes-11"],
  ["nietzsche-5", "psy-11"], ["nietzsche-5", "nietzsche-1"], ["nietzsche-2", "nietzsche-3"],
  ["unfair-1", "placethem-3"], ["unfair-1", "psy-19"], ["unfair-2", "cheatcodes-9"],
  ["unfair-2", "rules20-13"], ["unfair-3", "rules20-5"], ["unfair-3", "psy-12"],
  ["unfair-4", "cheatcodes-4"], ["unfair-5", "rules20-4"], ["unfair-5", "psy-18"],
  ["unfair-6", "rules20-9"], ["unfair-6", "psy-12"], ["unfair-7", "psy-15"],
  ["unfair-7", "gita-1"], ["unfair-8", "cheatcodes-9"], ["unfair-8", "psy-8"],
  ["unfair-9", "cheatcodes-4"], ["unfair-9", "nietzsche-2"], ["excitement-1", "unfair-3"],
  ["excitement-1", "nietzsche-2"], ["excitement-2", "gita-7"], ["excitement-2", "cheatcodes-2"],
  ["excitement-3", "cheatcodes-7"], ["excitement-3", "psy-17"], ["excitement-4", "psy-10"],
  ["excitement-4", "psy-6"], ["excitement-5", "cheatcodes-5"], ["excitement-5", "unfair-6"],
  ["excitement-6", "cheatcodes-3"], ["excitement-6", "psy-17"], ["excitement-7", "psy-6"],
  ["excitement-7", "excitement-4"], ["excitement-8", "rules20-3"], ["excitement-8", "cheatcodes-12"],
  ["hill-1", "rules20-3"], ["hill-1", "excitement-8"], ["hill-2", "psy-14"],
  ["hill-2", "excitement-2"], ["hill-3", "psy-8"], ["hill-3", "rules20-13"],
  ["hill-4", "excitement-5"], ["hill-4", "cheatcodes-5"], ["hill-5", "cheatcodes-7"],
  ["hill-5", "unfair-8"], ["hill-6", "rules20-10"], ["hill-6", "cheatcodes-6"],
  ["hill-7", "cheatcodes-11"], ["hill-7", "rules20-18"], ["hill-8", "psy-16"],
  ["hill-8", "cheatcodes-10"], ["hill-9", "gita-7"], ["hill-9", "psy-2"],
  ["hill-10", "psy-8"], ["hill-10", "psy-4"], ["happy7-1", "rules20-5"],
  ["happy7-1", "unfair-3"], ["happy7-2", "cheatcodes-6"], ["happy7-2", "psy-10"],
  ["happy7-2", "hill-6"], ["happy7-3", "cheatcodes-10"], ["happy7-3", "psy-7"],
  ["happy7-4", "gita-1"], ["happy7-4", "psy-12"], ["happy7-4", "unfair-6"],
  ["happy7-5", "excitement-4"], ["happy7-5", "excitement-7"], ["happy7-6", "rules20-1"],
  ["happy7-6", "excitement-8"], ["surrender-1", "nietzsche-2"], ["surrender-1", "gita-1"],
  ["surrender-1", "happy7-2"], ["surrender-2", "psy-20"], ["surrender-2", "unfair-1"],
  ["surrender-2", "psy-9"], ["surrender-3", "psy-7"], ["surrender-3", "psy-16"],
  ["surrender-4", "psy-6"], ["surrender-4", "hill-6"], ["surrender-4", "excitement-7"],
  ["surrender-5", "psy-20"], ["surrender-5", "happy7-4"], ["surrender-5", "gita-3"],
  ["surrender-6", "placethem-1"], ["surrender-6", "placethem-2"], ["surrender-6", "psy-5"],
  ["surrender-7", "gita-1"], ["surrender-7", "unfair-8"], ["surrender-7", "hill-5"],
  ["buddha-1", "psy-4"], ["buddha-1", "gita-2"], ["buddha-1", "psy-12"],
  ["buddha-2", "gita-6"], ["buddha-2", "cheatcodes-7"], ["buddha-2", "cheatcodes-11"],
  ["buddha-3", "gita-7"], ["buddha-3", "placethem-4"], ["buddha-3", "psy-2"],
  ["buddha-4", "surrender-7"], ["buddha-4", "happy7-4"], ["buddha-4", "surrender-5"],
  ["buddha-5", "happy7-4"], ["buddha-5", "unfair-6"], ["buddha-5", "happy7-6"],
  ["dostoevsky-1", "happy7-4"], ["dostoevsky-1", "buddha-5"], ["dostoevsky-1", "cheatcodes-12"],
  ["dostoevsky-2", "cheatcodes-11"], ["dostoevsky-2", "surrender-1"], ["dostoevsky-2", "nietzsche-3"],
  ["dostoevsky-3", "surrender-3"], ["dostoevsky-3", "cheatcodes-9"], ["dostoevsky-3", "buddha-4"],
  ["dostoevsky-4", "nietzsche-1"], ["dostoevsky-4", "gita-3"], ["dostoevsky-4", "cheatcodes-6"],
  ["dostoevsky-5", "unfair-1"], ["dostoevsky-5", "psy-4"], ["dostoevsky-5", "buddha-3"],
  ["laotzu-1", "hill-8"], ["laotzu-1", "gita-2"], ["laotzu-1", "buddha-1"],
  ["laotzu-2", "placethem-4"], ["laotzu-2", "gita-1"], ["laotzu-2", "surrender-7"],
  ["laotzu-3", "buddha-3"], ["laotzu-3", "rules20-18"], ["laotzu-3", "surrender-2"],
  ["laotzu-4", "cheatcodes-6"], ["laotzu-4", "rules20-1"], ["laotzu-4", "buddha-2"],
  ["oneskill-1", "excitement-5"], ["oneskill-1", "cheatcodes-7"], ["oneskill-1", "hill-4"],
  ["oneskill-2", "psy-14"], ["oneskill-2", "psy-17"], ["oneskill-2", "excitement-8"],
  ["lead-1", "unfair-5"], ["lead-1", "placethem-3"], ["lead-1", "nietzsche-5"],
  ["lead-2", "dostoevsky-4"], ["lead-2", "laotzu-2"], ["lead-2", "lead-8"],
  ["lead-3", "cheatcodes-11"], ["lead-3", "hill-7"], ["lead-3", "dostoevsky-2"],
  ["lead-4", "unfair-1"], ["lead-4", "psy-2"], ["lead-4", "surrender-2"],
  ["lead-5", "psy-10"], ["lead-5", "placethem-5"], ["lead-5", "laotzu-1"],
  ["lead-6", "excitement-7"], ["lead-6", "surrender-6"], ["lead-6", "oneskill-1"],
  ["lead-7", "psy-18"], ["lead-7", "placethem-2"], ["lead-7", "surrender-6"],
  ["lead-8", "gita-1"], ["lead-8", "dostoevsky-5"], ["lead-8", "oneskill-2"],
  ["quiet-1", "gita-3"], ["quiet-1", "nietzsche-1"], ["quiet-1", "laotzu-3"],
  ["quiet-2", "excitement-1"], ["quiet-2", "nietzsche-2"], ["quiet-2", "surrender-1"],
  ["quiet-3", "dostoevsky-1"], ["quiet-3", "happy7-4"], ["quiet-3", "happy7-6"],
  ["quiet-4", "surrender-5"], ["quiet-4", "cheatcodes-12"], ["quiet-4", "oneskill-1"],
  ["abundance-1", "laotzu-1"], ["abundance-1", "unfair-6"], ["abundance-1", "lead-1"],
  ["abundance-2", "surrender-5"], ["abundance-2", "psy-16"], ["abundance-2", "quiet-3"],
  ["abundance-3", "laotzu-2"], ["abundance-3", "surrender-7"], ["abundance-3", "oneskill-1"],
  ["kabatzinn-1", "psy-5"], ["kabatzinn-1", "dostoevsky-5"], ["kabatzinn-2", "laotzu-4"],
  ["kabatzinn-2", "rules20-13"], ["kabatzinn-3", "laotzu-2"], ["kabatzinn-3", "buddha-4"],
  ["kabatzinn-3", "surrender-1"], ["kabatzinn-4", "buddha-3"], ["kabatzinn-4", "laotzu-3"],
  ["kabatzinn-4", "buddha-5"], ["kabatzinn-5", "gita-4"], ["kabatzinn-5", "psy-4"],
  ["kabatzinn-5", "lead-5"], ["kabatzinn-6", "psy-19"], ["kabatzinn-6", "cheatcodes-9"],
  ["kabatzinn-7", "psy-4"], ["kabatzinn-7", "psy-7"], ["kabatzinn-8", "abundance-1"],
  ["kabatzinn-8", "surrender-5"], ["kabatzinn-8", "psy-17"], ["kabatzinn-9", "excitement-4"],
  ["kabatzinn-9", "psy-7"], ["kabatzinn-10", "unfair-5"], ["kabatzinn-10", "laotzu-3"],
  ["kabatzinn-10", "quiet-3"], ["kabatzinn-11", "dostoevsky-1"], ["kabatzinn-11", "gita-1"],
  ["kabatzinn-11", "happy7-4"], ["kabatzinn-12", "psy-10"], ["kabatzinn-12", "placethem-4"],
  ["ownership-1", "dostoevsky-4"], ["ownership-1", "placethem-4"], ["ownership-1", "kabatzinn-1"],
  ["ownership-2", "lead-2"], ["ownership-2", "psy-10"], ["ownership-3", "psy-18"],
  ["ownership-3", "lead-7"], ["ownership-4", "cheatcodes-9"], ["ownership-4", "nietzsche-3"],
  ["ownership-5", "psy-7"], ["ownership-5", "lead-8"], ["ownership-6", "hill-6"],
  ["ownership-6", "kabatzinn-9"], ["ownership-7", "lead-3"], ["ownership-7", "rules20-13"],
  ["ownership-8", "unfair-6"], ["ownership-8", "laotzu-1"], ["ownership-8", "kabatzinn-2"],
  ["ownership-9", "lead-2"], ["ownership-9", "gita-3"], ["ownership-10", "unfair-7"],
  ["ownership-10", "lead-3"], ["ownership-11", "hill-7"], ["ownership-11", "dostoevsky-2"],
  ["ownership-11", "surrender-1"], ["ownership-12", "rules20-1"], ["ownership-12", "excitement-2"],
  ["ownership-12", "cheatcodes-11"], ["ownership-13", "gita-4"], ["ownership-13", "lead-5"],
  ["ownership-1", "ownership-5"], ["ownership-4", "ownership-9"],
  ["lastman-1", "quiet-3"], ["lastman-1", "excitement-2"], ["lastman-1", "dostoevsky-3"], ["lastman-2", "happy7-5"], ["lastman-2", "dostoevsky-3"], ["lastman-2", "ownership-4"], ["lastman-3", "happy7-4"], ["lastman-3", "happy7-5"], ["lastman-3", "cheatcodes-3"], ["lastman-4", "nietzsche-2"], ["lastman-4", "quiet-1"], ["lastman-4", "psy-14"], ["lastman-5", "kabatzinn-10"], ["lastman-5", "psy-12"], ["lastman-6", "excitement-2"], ["lastman-6", "ownership-12"], ["lastman-6", "cheatcodes-4"],
  ["sixmonths-1", "psy-14"], ["sixmonths-1", "psy-17"], ["sixmonths-1", "lastman-4"], ["sixmonths-2", "cheatcodes-11"], ["sixmonths-2", "ownership-12"], ["sixmonths-2", "psy-2"], ["sixmonths-3", "psy-20"], ["sixmonths-3", "excitement-3"], ["sixmonths-3", "psy-17"],
  ["undergoing-1", "buddha-5"], ["undergoing-1", "lastman-4"], ["undergoing-1", "buddha-4"], ["undergoing-2", "dostoevsky-3"], ["undergoing-2", "surrender-3"], ["undergoing-2", "lastman-6"],
  ["aurelius-1", "lead-5"], ["aurelius-1", "buddha-3"], ["aurelius-2", "dostoevsky-1"], ["aurelius-2", "happy7-4"], ["aurelius-3", "unfair-8"], ["aurelius-3", "lastman-6"], ["aurelius-4", "buddha-4"], ["aurelius-4", "kabatzinn-3"], ["aurelius-5", "placethem-5"], ["aurelius-5", "psy-4"], ["aurelius-6", "psy-8"], ["aurelius-6", "buddha-4"], ["aurelius-7", "excitement-4"], ["aurelius-7", "kabatzinn-9"], ["aurelius-8", "placethem-4"], ["aurelius-8", "gita-1"], ["housel-1", "laotzu-3"], ["housel-1", "abundance-3"], ["housel-2", "kabatzinn-10"], ["housel-2", "housel-6"], ["housel-3", "housel-1"], ["housel-3", "weeks-2"], ["housel-4", "ownership-11"], ["housel-4", "hill-3"], ["housel-5", "cheatcodes-7"], ["housel-5", "psy-17"], ["housel-6", "placethem-5"], ["housel-6", "quiet-1"], ["housel-7", "unfair-3"], ["housel-7", "hill-7"], ["housel-8", "hill-5"], ["housel-8", "excitement-6"], ["nvc-1", "kabatzinn-7"], ["nvc-1", "faber-2"], ["nvc-2", "psy-2"], ["nvc-2", "nvc-3"], ["nvc-3", "nvc-2"], ["nvc-3", "psy-2"], ["nvc-4", "unfair-5"], ["nvc-4", "lead-3"], ["nvc-5", "psy-19"], ["nvc-5", "kabatzinn-6"], ["nvc-6", "hill-9"], ["nvc-6", "lead-5"], ["nvc-7", "ownership-1"], ["nvc-7", "nietzsche-3"], ["weeks-1", "aurelius-2"], ["weeks-1", "cheatcodes-12"], ["weeks-2", "unfair-5"], ["weeks-2", "unfair-6"], ["weeks-3", "rules20-4"], ["weeks-3", "abundance-1"], ["weeks-4", "happy7-6"], ["weeks-4", "excitement-1"], ["weeks-5", "kabatzinn-12"], ["weeks-5", "excitement-7"], ["weeks-6", "aurelius-4"], ["weeks-6", "surrender-5"], ["faber-1", "nvc-5"], ["faber-1", "psy-2"], ["faber-2", "nvc-1"], ["faber-2", "ownership-9"], ["faber-3", "ownership-6"], ["faber-3", "nvc-4"], ["faber-4", "psy-11"], ["faber-4", "oneskill-2"], ["faber-5", "rules20-5"], ["faber-5", "psy-7"], ["faber-6", "nvc-4"], ["faber-6", "lead-3"],
  ["franco-1", "cheatcodes-11"], ["franco-1", "weeks-5"], ["franco-2", "placethem-5"], ["franco-2", "housel-6"], ["franco-3", "franco-2"], ["franco-3", "psy-4"], ["franco-4", "surrender-2"], ["franco-4", "hooks-6"], ["franco-5", "aurelius-7"], ["franco-5", "excitement-4"], ["franco-6", "faber-5"], ["franco-6", "gottman-2"], ["franco-7", "weeks-5"], ["franco-7", "franco-1"], ["franco-8", "nvc-2"], ["franco-8", "gottman-3"], ["franco-9", "psy-6"], ["franco-9", "psy-5"], ["gottman-1", "nvc-1"], ["gottman-1", "gottman-2"], ["gottman-2", "franco-6"], ["gottman-2", "faber-5"], ["gottman-3", "nvc-1"], ["gottman-3", "nvc-2"], ["gottman-4", "nvc-5"], ["gottman-4", "kabatzinn-6"], ["gottman-5", "unfair-3"], ["gottman-5", "happy7-1"], ["gottman-6", "gottman-4"], ["gottman-6", "nvc-5"], ["gottman-7", "nvc-4"], ["gottman-7", "ownership-13"], ["gottman-8", "gottman-7"], ["gottman-8", "aurelius-8"], ["gottman-9", "lead-5"], ["gottman-9", "laotzu-1"], ["gottman-10", "gottman-9"], ["gottman-10", "johnson-6"], ["johnson-1", "nvc-3"], ["johnson-1", "psy-6"], ["johnson-2", "johnson-1"], ["johnson-2", "gottman-8"], ["johnson-3", "nvc-6"], ["johnson-3", "hill-9"], ["johnson-4", "surrender-4"], ["johnson-4", "psy-6"], ["johnson-5", "gottman-4"], ["johnson-5", "nvc-5"], ["johnson-6", "gottman-10"], ["johnson-6", "nvc-5"], ["hooks-1", "gottman-4"], ["hooks-1", "franco-5"], ["hooks-2", "lead-7"], ["hooks-2", "ownership-3"], ["hooks-3", "unfair-1"], ["hooks-3", "dostoevsky-5"], ["hooks-4", "psy-7"], ["hooks-4", "lead-6"], ["hooks-5", "lead-6"], ["hooks-5", "franco-1"], ["hooks-6", "franco-4"], ["hooks-6", "surrender-2"],
  ["dunbar-1", "weeks-2"], ["dunbar-1", "dunbar-3"], ["dunbar-2", "franco-7"], ["dunbar-2", "weeks-5"], ["dunbar-3", "dunbar-1"], ["dunbar-3", "weeks-2"], ["dunbar-4", "happy7-6"], ["dunbar-4", "weeks-4"], ["dunbar-5", "psy-6"], ["dunbar-5", "johnson-4"], ["dunbar-6", "franco-3"], ["dunbar-6", "barker-2"], ["dunbar-7", "hooks-5"], ["dunbar-7", "dunbar-2"], ["dunbar-8", "weeks-5"], ["dunbar-8", "faber-3"], ["barker-1", "aurelius-5"], ["barker-1", "housel-7"], ["barker-2", "franco-5"], ["barker-2", "dunbar-3"], ["barker-3", "dunbar-5"], ["barker-3", "franco-3"], ["barker-4", "gottman-2"], ["barker-4", "faber-4"], ["barker-5", "excitement-1"], ["barker-5", "gottman-5"], ["barker-6", "nvc-5"], ["barker-6", "gottman-6"], ["barker-7", "hooks-5"], ["barker-7", "dunbar-4"],
  ["evenings-1", "happy7-1"], ["evenings-1", "rules20-6"], ["evenings-2", "housel-5"], ["evenings-2", "weeks-4"], ["evenings-3", "rules20-7"], ["evenings-3", "buddha-2"], ["evenings-4", "barker-7"], ["evenings-4", "dunbar-4"],
  ["regret-1", "lastman-6"], ["regret-1", "weeks-2"], ["regret-2", "nietzsche-1"], ["regret-2", "nietzsche-3"],
  ["jung-1", "psy-5"], ["jung-1", "psy-2"], ["jung-2", "surrender-2"], ["jung-2", "psy-7"], ["jung-3", "surrender-2"], ["jung-3", "faber-4"],
  ["dispenza-1", "jung-3"], ["dispenza-1", "nietzsche-1"],
  ["wiselife-1", "dispenza-1"], ["wiselife-1", "nietzsche-3"], ["wiselife-2", "housel-5"], ["wiselife-2", "buddha-2"], ["wiselife-3", "sixmonths-1"], ["wiselife-3", "sixmonths-2"], ["wiselife-4", "lastman-2"], ["wiselife-4", "happy7-5"], ["wiselife-5", "aurelius-3"], ["wiselife-5", "dostoevsky-3"]
];
const RELATED = {};
RELATED_PAIRS.forEach(([a, b]) => { (RELATED[a] ||= []).push(b); (RELATED[b] ||= []).push(a); });

// Таксономия тегов. Новый тег: добавь строку сюда и укажи его id в tags у мудрости.
const TAGS = {
  love:          { ru: "Любовь",        en: "Love" },
  relationships: { ru: "Отношения",     en: "Relationships" },
  boundaries:    { ru: "Границы",       en: "Boundaries" },
  "self-worth":  { ru: "Самоценность",  en: "Self-worth" },
  mindset:       { ru: "Мышление",      en: "Mindset" },
  work:          { ru: "Работа",        en: "Work" },
  leadership:    { ru: "Лидерство",     en: "Leadership" },
  productivity:  { ru: "Продуктивность", en: "Productivity" },
  energy:        { ru: "Энергия",       en: "Energy" },
  health:        { ru: "Здоровье",      en: "Health" },
  focus:         { ru: "Фокус",         en: "Focus" },
  habits:        { ru: "Привычки",      en: "Habits" },
  growth:        { ru: "Рост",          en: "Growth" },
  spirit:        { ru: "Духовность",    en: "Spirituality" },
  emotions:      { ru: "Эмоции",        en: "Emotions" },
  communication: { ru: "Общение",       en: "Communication" },
  time:          { ru: "Время",         en: "Time" },
  family:        { ru: "Семья",         en: "Family" },
  money:         { ru: "Деньги",        en: "Money" },
  friendship:    { ru: "Дружба",        en: "Friendship" }
};

// Merged or removed wisdoms: old id → new id ("" = removed). Old links /w/<id> and saved favorites follow it.
const MOVED = {"rules20-8": "rules20-5", "rules20-14": "rules20-13", "rules20-15": "rules20-13", "rules20-16": "cheatcodes-10", "rules20-2": "", "rules20-12": ""};
