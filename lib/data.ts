export type Listing = {
  id: string;
  title: string;
  category: string;
  city: string;
  price: number;
  postedAt: string;
  images?: string[];
  description: string;
  attributes?: Record<string, string | number>;
};

export const cities = ["تهران","مشهد","اصفهان","شیراز","تبریز","کرج","قم","اهواز","رشت","یزد"] as const;

export const categories = [
  {"slug":"vehicles","title":"وسایل نقلیه","desc":"خودرو، موتورسیکلت و لوازم"},
  {"slug":"real-estate","title":"املاک","desc":"آپارتمان، خانه و زمین"},
  {"slug":"electronics","title":"کالای دیجیتال","desc":"موبایل، لپ‌تاپ و..."},
  {"slug":"home-kitchen","title":"خانه و آشپزخانه","desc":"مبلمان، لوازم منزل"},
  {"slug":"services","title":"خدمات","desc":"خدمات فنی، آموزشی و..."},
  {"slug":"jobs","title":"استخدام و کاریابی","desc":"فرصت‌های شغلی"},
  {"slug":"personal","title":"وسایل شخصی","desc":"پوشاک، زیبایی و..."},
  {"slug":"entertainment","title":"سرگرمی و فراغت","desc":"ورزشی، هنری و..."},
] as const;

const builtinListings: Listing[] = [
  {
    "id":"1",
    "title":"آیفون 13 پرو مکس تمیز",
    "category":"electronics",
    "city":"تهران",
    "price": 55000000,
    "postedAt": "2025-08-20T10:00:00.000Z",
    "images": ["/placeholder.svg"],
    "description":"گوشی بسیار سالم، بدون خط و خش، باتری ۸۸٪. به همراه جعبه و لوازم کامل.",
    "attributes": {"حافظه": "256GB", "گارانتی": "دارد", "وضعیت": "کارکرده"}
  },
  {
    "id":"2",
    "title":"آپارتمان ۸۵ متری نوساز",
    "category":"real-estate",
    "city":"اصفهان",
    "price": 4500000000,
    "postedAt": "2025-08-15T12:00:00.000Z",
    "images": ["/placeholder.svg"],
    "description":"دو خواب، نورگیر عالی، طبقه دوم، پارکینگ و انباری.",
    "attributes": {"متراژ":"85","اتاق":"2","سال ساخت":"1403"}
  },
  {
    "id":"3",
    "title":"پراید ۱۳۱ مدل ۱۳۹۶",
    "category":"vehicles",
    "city":"کرج",
    "price": 320000000,
    "postedAt": "2025-08-10T09:30:00.000Z",
    "images": ["/placeholder.svg"],
    "description":"بیمه تا آخر سال، فنی سالم، مصرف کم.",
    "attributes": {"کارکرد":"120000","رنگ":"سفید","سوخت":"بنزین"}
  },
  {
    "id":"4",
    "title":"دوچرخه کوهستان حرفه‌ای",
    "category":"entertainment",
    "city":"شیراز",
    "price": 8500000,
    "postedAt": "2025-07-28T08:00:00.000Z",
    "images": ["/placeholder.svg"],
    "description":"فریم آلومینیوم، ترمز دیسکی، کمک‌دار، بسیار کم‌کار.",
    "attributes": {"سایز فریم":"17","ترمز":"دیسکی","وضعیت":"تمیز"}
  },
  {
    "id":"5",
    "title":"مبل ال ۶ نفره سالم",
    "category":"home-kitchen",
    "city":"تبریز",
    "price": 23000000,
    "postedAt": "2025-08-12T14:00:00.000Z",
    "images": ["/placeholder.svg"],
    "description":"کوسن‌ها نو، پارچه مخمل، فوم سرد، رنگ طوسی.",
    "attributes": {"جنس":"مخمل","رنگ":"طوسی","وضعیت":"کارکرده"}
  },
  {
    "id":"6",
    "title":"مک‌بوک پرو ۱۴ اینچ M1 Pro",
    "category":"electronics",
    "city":"رشت",
    "price": 92000000,
    "postedAt": "2025-08-22T11:00:00.000Z",
    "images": ["/placeholder.svg"],
    "description":"سی‌پی‌یو ۱۰ هسته، رم ۱۶، SSD یک ترابایت، بسیار کم‌کار.",
    "attributes": {"رم":"16GB","SSD":"1TB","گارانتی":"انقضا 3 ماه"}
  },
  {
    "id":"7",
    "title":"استخدام برنامه‌نویس فرانت‌اند",
    "category":"jobs",
    "city":"تهران",
    "price": 0,
    "postedAt": "2025-08-05T10:00:00.000Z",
    "images": ["/placeholder.svg"],
    "description":"مسلط به React و TypeScript، حقوق توافقی، امکان دورکاری.",
    "attributes": {"سابقه":"۳ سال","نوع همکاری":"تمام‌وقت"}
  },
  {
    "id":"8",
    "title":"سرویس نظافت منزل ساعتی",
    "category":"services",
    "city":"قم",
    "price": 200000,
    "postedAt": "2025-08-25T08:30:00.000Z",
    "images": ["/placeholder.svg"],
    "description":"نیروی مجرب خانم و آقا، ضمانت کیفیت، مواد شوینده جداگانه.",
    "attributes": {"حداقل سفارش":"۳ ساعت","هزینه ایاب‌وذهاب":"با مشتری"}
  },
  {
    "id":"9",
    "title":"گیتار کلاسیک یاماها C40",
    "category":"entertainment",
    "city":"اهواز",
    "price": 4500000,
    "postedAt": "2025-08-18T13:00:00.000Z",
    "images": ["/placeholder.svg"],
    "description":"سالم، صدادهی عالی، به همراه کاور.",
    "attributes": {"برند":"Yamaha","وضعیت":"تمیز"}
  },
  {
    "id":"10",
    "title":"کت چرم مردانه سایز L",
    "category":"personal",
    "city":"یزد",
    "price": 3800000,
    "postedAt": "2025-08-01T16:00:00.000Z",
    "images": ["/placeholder.svg"],
    "description":"تقریباً نو، دوخت تمیز، بدون پارگی.",
    "attributes": {"سایز":"L","رنگ":"مشکی"}
  }
];

function readLocalListings(): Listing[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem("bazaarx_local_listings");
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export const sampleListings: Listing[] =
  typeof window === "undefined" ? builtinListings : [...readLocalListings(), ...builtinListings];
