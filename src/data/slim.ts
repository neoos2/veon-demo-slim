// Facts for the SLIM homepage. Source: veon/client.json and veon/research/business-out.json (ids C-0NN),
// texts and photos from the client's current site (veon/research/1b/uk_.txt, public/src-img/).

export const NOTE = "Розділ у розробці";

export interface Branch {
  id: string;
  name: string;
  street: string;
  tel: string; // exactly as in client.json
  phone: string; // display form of the same number
}

// company.addresses + company.contacts.phones (C-017)
export const branches: Branch[] = [
  { id: "obolon", name: "Оболонь", street: "пр-т Володимира Івасюка, 18-А", tel: "+380950335445", phone: "+38 095 033-54-45" },
  { id: "pozniaky", name: "Позняки", street: "вул. Анни Ахматової, 35-А", tel: "+380635949595", phone: "+38 063 594-95-95" },
  { id: "holosiivo", name: "Голосіїво", street: "вул. Голосіївська, 13-А", tel: "+380734244422", phone: "+38 073 424-44-22" },
  { id: "vynohradar", name: "Виноградар", street: "вул. Олександра Олеся, 9-А", tel: "+380937778484", phone: "+38 093 777-84-84" },
];

export const mapUrl = (b: Branch) =>
  "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(`Київ, ${b.street}`);

export const HOURS = "Щодня 10:00–21:00";
export const POWER = "Працюємо під час відключення світла";
export const TELEGRAM = "https://t.me/+380950335445"; // C-007
export const EMAIL = "info@slim.ua";

export const socials = [
  { name: "Instagram", url: "https://www.instagram.com/slim.cosmetology/" },
  { name: "Facebook", url: "https://www.facebook.com/SlimMedical" },
  { name: "YouTube", url: "https://www.youtube.com/channel/UC-5XDexFkXEqYJ-_1u9_obg" },
];

export interface Procedure { id: string; title: string; device: string; fact: string; img: string; alt: string; }

export const procedures: Procedure[] = [
  {
    id: "laser", title: "Лазерна епіляція", device: "Олександритовий лазер Quanta System, Італія",
    fact: "Пахви — 700 грн, зі знижкою 550 грн", img: "proc-laser",
    alt: "Лазерна епіляція пахв олександритовим лазером у кабінеті Slim",
  },
  {
    id: "smas", title: "SMAS-ліфтинг", device: "Ultraformer III",
    fact: "Обличчя, 800 ліній — 25 000 грн, зі знижкою 20 000 грн", img: "proc-smas",
    alt: "SMAS-ліфтинг обличчя апаратом Ultraformer III",
  },
  {
    id: "fotona", title: "Лазерне омолодження", device: "Fotona, Словенія",
    fact: "4D-омолодження, лазерна шліфовка, лазерний ендоліфтинг", img: "proc-fotona",
    alt: "Лазерне омолодження обличчя апаратом Fotona",
  },
  {
    id: "inj", title: "Ін’єкції краси", device: "Біоревіталізація, мезотерапія, ботулінотерапія, контурна пластика",
    fact: "16 процедур у напрямі", img: "proc-inj",
    alt: "Ін’єкційна процедура в кабінеті Slim",
  },
];

// Services menu of the current site (uk_.txt): group, number of items, examples
export const directions = [
  { name: "Ін’єкції краси", count: 16, ex: "Біоревіталізація · Ботулінотерапія · Контурна пластика" },
  { name: "Косметологія обличчя", count: 15, ex: "Чистка обличчя · Карбокситерапія · Перманентний макіяж" },
  { name: "Лазерна медицина", count: 14, ex: "Видалення судин · Лікування акне · Лікування грибка нігтів" },
  { name: "Подологія", count: 14, ex: "Апаратний педикюр · Лікування врослого нігтя · Ортопедичні устілки" },
  { name: "Корекція фігури", count: 10, ex: "Пресотерапія · Антицелюлітне обгортання · Лазерна ліпосакція" },
  { name: "Лазерне омолодження", count: 8, ex: "4D омолодження шкіри · Лазерна шліфовка · Лазерний ендоліфтинг" },
  { name: "Естетична гінекологія", count: 7, ex: "Інтимне омолодження · Лазерна вагінопластика · Лікування нетримання сечі" },
  { name: "Ручний масаж", count: 7, ex: "Класичний · Лімфодренажний · Спортивний" },
  { name: "Видалення новоутворень", count: 5, ex: "Родимки · Папіломи · Бородавки" },
  { name: "Пілінг", count: 4, ex: "Пілінг PRX-T33 · Пілінг Biorepeel · Лазерний пілінг" },
];
export const singles = ["Ендосфера терапія", "LPG масаж", "Лазерна епіляція", "Мікроголковий RF-ліфтинг", "SMAS-ліфтинг", "Трихологія", "Продаж косметики"];

// Seasonal discounts banner of the client (banner-m-2)
export const discounts = [
  { name: "Ін’єкції Ботоксу / Диспорту", value: "−20 %" },
  { name: "Епіляція олександритовим лазером", value: "−30 %" },
  { name: "Біоревіталізація", value: "−10 %" },
  { name: "LPG масаж", value: "700 грн" },
  { name: "Мікроголковий RF-ліфтинг", value: "−10 %" },
  { name: "SMAS-ліфтинг (Ultraformer III)", value: "−20 %" },
  { name: "Лазерне омолодження Fotona", value: "−20 %" },
  { name: "Ендосфера-терапія", value: "1000 грн" },
];

export interface Person { id: string; name: string; role: string; }
export const teams: { id: string; label: string; people: Person[] }[] = [
  {
    id: "derm", label: "Дерматологи-косметологи", people: [
      { id: "koval", name: "Інна Коваль", role: "Лікар дерматолог-косметолог" },
      { id: "kapustiak", name: "Людмила Капустяк", role: "Лікар дерматолог-косметолог" },
      { id: "moiseeva", name: "Олеся Моїсеєва", role: "Лікар дерматолог" },
      { id: "melnyk", name: "Леся Мельник", role: "Лікар дерматолог-косметолог" },
      { id: "smolnykova", name: "Катерина Смольникова", role: "Лікар дерматолог-косметолог" },
      { id: "havilei", name: "Анастасія Гавілей", role: "Лікар дерматолог-косметолог" },
      { id: "ivanova", name: "Ольга Іванова", role: "Лікар дерматолог-косметолог" },
    ],
  },
  {
    id: "laser", label: "Лазерні спеціалісти", people: [
      { id: "holovanova", name: "Євгенія Голованова", role: "Косметолог, лазерний спеціаліст" },
      { id: "artemchuk", name: "Галина Артемчук", role: "Лазерний спеціаліст" },
    ],
  },
  {
    id: "gyn", label: "Гінеколог", people: [
      { id: "vovk", name: "Анастасія Вовк", role: "Лікар акушер-гінеколог" },
    ],
  },
  {
    id: "pod", label: "Подологи", people: [
      { id: "andriivska", name: "Оксана Андріївська", role: "Подолог" },
      { id: "vedkal", name: "Любов Ведькал", role: "Подолог" },
      { id: "savchenko", name: "Юлія Савченко", role: "Подолог" },
    ],
  },
  {
    id: "body", label: "Масаж і тіло", people: [
      { id: "mykhailov", name: "Юрій Михайлов", role: "Масажист, LPG-спеціаліст" },
      { id: "atomian", name: "Альберт Атомян", role: "Масажист, LPG-спеціаліст" },
      { id: "mamenko", name: "Соломія Маменко", role: "Масажист, LPG-спеціаліст" },
      { id: "mashchenko", name: "Маргарита Мащенко", role: "Масажист" },
      { id: "borovyk", name: "Інесса Боровик", role: "Естетист по тілу, масажист" },
    ],
  },
];

// company.equipment
export const equipment = [
  { name: "Fotona Nd:YAG і Er:YAG", country: "Словенія", use: "Лазерне омолодження, лазерна медицина" },
  { name: "Quanta System, олександритовий лазер", country: "Італія", use: "Лазерна епіляція" },
  { name: "LPG Integral, Endermolab, Cellu M6 Alliance", country: "Франція", use: "LPG масаж, корекція фігури" },
  { name: "ReGen TriPollar", country: "Ізраїль", use: "RF-ліфтинг" },
  { name: "Ultraformer III", country: "", use: "SMAS-ліфтинг" },
];
export const equipmentMore = "Також: Asclepion, Vanquish ME (BTL), Bio-Ultimate Gold (США), Zimmer Cryo 6 (Німеччина).";
