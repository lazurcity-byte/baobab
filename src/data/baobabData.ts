export const WINDOWS_DOWNLOAD_URL =
  'https://github.com/lazurcity-byte/baobab-download./releases/download/v1.0.0-demo/Baobab-1.0.0-setup.exe';

export const ARCHIVE_IMAGES = {
  grandparents: '/src/assets/images/archive_grandparents_vintage_1797595959699.jpg',
  wedding: '/src/assets/images/archive_wedding_memory_1797595961840.jpg',
  father: '/src/assets/images/archive_father_portrait_1797595960111.jpg',
  motherDaughter: '/src/assets/images/archive_mother_daughter_1797595961525.jpg',
  carpathians: '/src/assets/images/archive_carpathian_trip_1797595961564.jpg',
} as const;

export interface FamilyMemberNode {
  id: string;
  name: string;
  maidenName?: string;
  relation: string;
  years: string;
  location: string;
  status: 'living' | 'memory';
  ageText: string;
  generation: 1 | 2 | 3;
  directLine: boolean;
  photo: string;
  photoCount: number;
  bio: string;
  quote: string;
  milestones: { year: string; title: string }[];
  folderName: string;
}

export const FAMILY_MEMBERS: FamilyMemberNode[] = [
  {
    id: 'petro',
    name: 'Петро Коваленко',
    relation: 'Дідусь по батьковій лінії',
    years: '1938 – 2016',
    location: 'с. Диканька, Полтавщина',
    status: 'memory',
    ageText: 'Світла пам’ять',
    generation: 1,
    directLine: true,
    photo: ARCHIVE_IMAGES.grandparents,
    photoCount: 48,
    bio: 'Столяр і пасічник, який власноруч збудував родинну хату в 1964 році та заклав великий вишневий сад.',
    quote: '«Дерево міцне корінням, а людина — пам’яттю про свій рід.»',
    milestones: [
      { year: '1961', title: 'Весілля з Галиною у Диканьці' },
      { year: '1964', title: 'Збудував сімейну хату та вишневий сад' },
      { year: '1974', title: 'Народження сина Андрія' },
    ],
    folderName: '01_Коваленко_Петро_1938',
  },
  {
    id: 'halyna',
    name: 'Галина Коваленко',
    maidenName: 'дівоче: Савченко',
    relation: 'Бабуся по батьковій лінії',
    years: '1941 – дотепер',
    location: 'Полтава, Україна',
    status: 'living',
    ageText: '85 років',
    generation: 1,
    directLine: true,
    photo: ARCHIVE_IMAGES.grandparents,
    photoCount: 74,
    bio: 'Вчителька української літератури з 40-річним стажем. Зберегла понад 200 паперових світлин і вишиті рушники трьох поколінь.',
    quote: '«Підписуйте кожне фото на звороті — інакше через роки ніхто не згадає усмішки на ньому.»',
    milestones: [
      { year: '1963', title: 'Перший випуск у сільській школі' },
      { year: '1994', title: 'Благословила сина Андрія на весіллі' },
      { year: '2024', title: 'Передала родинний альбом онуці Софійці' },
    ],
    folderName: '02_Коваленко_Галина_1941',
  },
  {
    id: 'andriy',
    name: 'Андрій Коваленко',
    relation: 'Батько',
    years: '1974 – дотепер',
    location: 'Київ, Україна',
    status: 'living',
    ageText: '52 роки',
    generation: 2,
    directLine: true,
    photo: ARCHIVE_IMAGES.father,
    photoCount: 162,
    bio: 'Інженер-конструктор, захоплюється плівковою фотографією та гірськими походами в Карпати всією родиною.',
    quote: '«Найкращі фотографії виходять тоді, коли ніхто не позує в камеру.»',
    milestones: [
      { year: '1994', title: 'Весілля з Оксаною в родинному саду' },
      { year: '2016', title: 'Оцифрував перший родинний архів дідуся' },
      { year: '2023', title: 'Спільний похід трьох поколінь у Карпати' },
    ],
    folderName: '03_Коваленко_Андрій_1974',
  },
  {
    id: 'oksana',
    name: 'Оксана Коваленко',
    maidenName: 'дівоче: Мельник',
    relation: 'Мати',
    years: '1976 – дотепер',
    location: 'Київ, Україна',
    status: 'living',
    ageText: '50 років',
    generation: 2,
    directLine: true,
    photo: ARCHIVE_IMAGES.motherDaughter,
    photoCount: 194,
    bio: 'Архітекторка інтер’єрів та головна хранителька родинного щоденника. Записує родинні рецепти й дитячі вислови.',
    quote: '«Хочу, щоб Софійка знала не лише імена прабабусь, а й які пісні вони співали.»',
    milestones: [
      { year: '1994', title: 'Весілля з Андрієм у Полтаві' },
      { year: '2018', title: 'Народження доньки Софійки' },
      { year: '2025', title: 'Упорядкувала 4 200 світлин у «Баобабі»' },
    ],
    folderName: '04_Коваленко_Оксана_1976',
  },
  {
    id: 'viktor',
    name: 'Віктор Коваленко',
    relation: 'Дядько (брат батька)',
    years: '1979 – дотепер',
    location: 'Львів, Україна',
    status: 'living',
    ageText: '47 років',
    generation: 2,
    directLine: false,
    photo: ARCHIVE_IMAGES.carpathians,
    photoCount: 83,
    bio: 'Музикант і мандрівник, щороку організовує літню зустріч усієї родини на Закарпатті.',
    quote: '«Де б ми не жили, раз на рік усі гілки дерева мають збиратися за одним столом.»',
    milestones: [
      { year: '2004', title: 'Переїзд до Львова та заснування студії' },
      { year: '2023', title: 'Організував родинну експедицію в Карпати' },
    ],
    folderName: '05_Коваленко_Віктор_1979',
  },
  {
    id: 'sofiya',
    name: 'Софійка Коваленко',
    relation: 'Донька (молодше покоління)',
    years: '2018 – дотепер',
    location: 'Київ, Україна',
    status: 'living',
    ageText: '8 років',
    generation: 3,
    directLine: true,
    photo: ARCHIVE_IMAGES.motherDaughter,
    photoCount: 310,
    bio: 'Любить малювати родинне дерево аквареллю та слухати бабусині історії перед сном.',
    quote: '«А коли я виросту, у нашому Баобабі буде ще більше листочків!»',
    milestones: [
      { year: '2018', title: 'Народження у Києві' },
      { year: '2024', title: 'Перший клас і перший власний фотоальбом' },
    ],
    folderName: '06_Коваленко_Софія_2018',
  },
];

export interface SortablePhotoItem {
  id: string;
  fileName: string;
  rawDate: string;
  size: string;
  image: string;
  hint: string;
  hintEn: string;
  suggestedTarget: string;
}

export const INITIAL_SORT_PHOTOS: SortablePhotoItem[] = [
  {
    id: 'p1',
    fileName: 'SCAN_1968_04.JPG',
    rawDate: 'Невідома дата',
    size: '4.2 МБ',
    image: ARCHIVE_IMAGES.grandparents,
    hint: 'Дідусь Петро і Бабуся Галина біля вишень',
    hintEn: 'Grandpa Petro and Grandma Halyna by the cherry trees',
    suggestedTarget: 'grandparents',
  },
  {
    id: 'p2',
    fileName: 'IMG_1994_WED.JPG',
    rawDate: '14.08.1994',
    size: '5.8 МБ',
    image: ARCHIVE_IMAGES.wedding,
    hint: 'Весілля Андрія та Оксани у саду',
    hintEn: 'Andriy and Oksana’s wedding in the garden',
    suggestedTarget: 'events',
  },
  {
    id: 'p3',
    fileName: 'IMG_20211121.JPG',
    rawDate: '21.11.2021',
    size: '6.1 МБ',
    image: ARCHIVE_IMAGES.father,
    hint: 'Портрет тата біля вікна на дачі',
    hintEn: 'Dad’s portrait by the cottage window',
    suggestedTarget: 'andriy',
  },
  {
    id: 'p4',
    fileName: 'DSC_04892.JPG',
    rawDate: '09.07.2023',
    size: '7.4 МБ',
    image: ARCHIVE_IMAGES.carpathians,
    hint: 'Родинна мандрівка у Карпати',
    hintEn: 'Family trip to the Carpathians',
    suggestedTarget: 'events',
  },
];

export interface ArchiveFolderTarget {
  id: string;
  label: string;
  diskPath: string;
}

export const ARCHIVE_TARGETS: ArchiveFolderTarget[] = [
  {
    id: 'grandparents',
    label: 'Дідусь і Бабуся',
    diskPath: 'FamilyArchive\\01_Коваленко_Петро_Галина\\',
  },
  {
    id: 'andriy',
    label: 'Тато Андрій',
    diskPath: 'FamilyArchive\\03_Коваленко_Андрій_1974\\',
  },
  {
    id: 'events',
    label: 'Спільні події',
    diskPath: 'FamilyArchive\\Спільні_спогади\\',
  },
];

export interface CalendarMemoryEvent {
  id: string;
  dateLabel: string;
  daysUntil: number;
  person: string;
  eventType: 'birthday' | 'anniversary' | 'remembrance';
  detail: string;
  inNext60Days: boolean;
}

export const MEMORY_CALENDAR_EVENTS: CalendarMemoryEvent[] = [
  {
    id: 'c1',
    dateLabel: '14 січня',
    daysUntil: 27,
    person: 'Галина Коваленко',
    eventType: 'birthday',
    detail: 'День народження · виповнюється 86 років',
    inNext60Days: true,
  },
  {
    id: 'c2',
    dateLabel: '2 лютого',
    daysUntil: 46,
    person: 'Петро Коваленко',
    eventType: 'remembrance',
    detail: 'День світлої пам’яті · 10 років без дідуся',
    inNext60Days: true,
  },
  {
    id: 'c3',
    dateLabel: '11 лютого',
    daysUntil: 55,
    person: 'Софійка Коваленко',
    eventType: 'birthday',
    detail: 'День народження · виповнюється 9 років',
    inNext60Days: true,
  },
  {
    id: 'c4',
    dateLabel: '14 серпня',
    daysUntil: 239,
    person: 'Андрій та Оксана Коваленко',
    eventType: 'anniversary',
    detail: 'Річниця весілля · 32 роки разом',
    inNext60Days: false,
  },
  {
    id: 'c5',
    dateLabel: '19 жовтня',
    daysUntil: 305,
    person: 'Андрій Коваленко',
    eventType: 'birthday',
    detail: 'День народження · виповнюється 53 роки',
    inNext60Days: false,
  },
];

export const FAQ_ITEMS = [
  {
    question: 'Чи потрібен інтернет для роботи?',
    answer:
      'Ні. «Баобаб» — повністю автономна десктопна програма для Windows. Вона не надсилає ваші фотографії чи родинні дані на сторонні сервери. Інтернет потрібен лише один раз — щоб завантажити інсталятор програми. Навіть активація ліцензійного ключа працює повністю офлайн.',
  },
  {
    question: 'Чи можна перенести архів на інший комп’ютер?',
    answer:
      'Так, це займає кілька хвилин. Увесь ваш архів зберігається в одній структурованій папці FamilyArchive разом із файлом бази .baobab-archive.json та персональними папками родичів. Достатньо скопіювати цю папку на зовнішній диск, флешку або інший ПК і відкрити її у «Баобабі» — усі зв’язки, підписи та історії миттєво відновляться.',
  },
  {
    question: 'Як роздрукувати родинне дерево на стіну?',
    answer:
      'У повній ліцензії доступний експорт усього дерева або обраної гілки у високій роздільності (PNG та векторний PDF). Програма автоматично вибудовує чітку, читабельну композицію без накладання карток — готовий файл можна відразу передати в будь-яку типографію для друку плаката формату A2, A1 або A0.',
  },
  {
    question: 'Як активувати ліцензійний ключ?',
    answer:
      'Після замовлення ви отримаєте персональний ключ на вказану електронну пошту. Відкрийте встановлений «Баобаб», перейдіть у меню «Налаштування → Ліцензія», вставте ключ і натисніть «Активувати». Усі обмеження ознайомчої версії миттєво знімуться назавжди, без жодних підписок і повторних оплат.',
  },
];

export const FAQ_ITEMS_EN = [
  {
    question: 'Do I need an internet connection to use Baobab?',
    answer:
      'No. Baobab is a fully standalone desktop app for Windows. It never uploads your photos or family data to third-party servers. You only need the internet once to download the installer. Even license key activation works completely offline.',
  },
  {
    question: 'Can I move my archive to another computer?',
    answer:
      'Yes, it takes just a few minutes. Your entire archive lives inside a single structured FamilyArchive folder alongside the .baobab-archive.json database and personal relative folders. Simply copy that folder to an external drive, USB stick, or new PC and open it in Baobab — every link, caption, and story will restore immediately.',
  },
  {
    question: 'How do I print my family tree as a wall poster?',
    answer:
      'The Full License includes high-resolution export of your entire tree or a selected branch (PNG and vector PDF). Baobab automatically lays out a crisp, readable composition with zero overlapping cards — ready to hand straight to any print shop for A2, A1, or A0 posters.',
  },
  {
    question: 'How do I activate my license key?',
    answer:
      'After ordering, your personal key is delivered to your email. Open Baobab on Windows, go to Settings → Activate License, paste your key, and click Activate. All trial limits are removed permanently, with no subscriptions or recurring fees.',
  },
];
