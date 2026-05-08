export interface MenuItem {
  name: string;
  description: string;
  image: string;
  price: string;
}

export interface MenuCategory {
  id: string;
  title: string;
  items: MenuItem[];
}

export const menuCategories: MenuCategory[] = [
  {
    id: "hot-drinks",
    title: "نوشیدنی‌های گرم",
    items: [
      {
        name: "اسپرسو",
        description: "یک شات اسپرسوی تازه‌دم با عطر و طعمی غنی و عمیق",
        image: "/cafe/espresso.png",
        price: "۴۵,۰۰۰",
      },
      {
        name: "کاپوچینو",
        description: "ترکیبی هارمونیک از اسپرسو و شیر کف‌دار با آرت روی فوم",
        image: "/cafe/cappuccino.png",
        price: "۵۵,۰۰۰",
      },
      {
        name: "چای ایرانی",
        description: "چای سنتی ایرانی با رنگ عسلی و عطر لبت‌نوش، سرو شده با نبات",
        image: "/cafe/persian-tea.png",
        price: "۳۵,۰۰۰",
      },
      {
        name: "لاته",
        description: "اسپرسوی ملایم با شیر فراوان و فوم ابریشمی",
        image: "/cafe/latte.png",
        price: "۵۵,۰۰۰",
      },
      {
        name: "موکا",
        description: "ادغام شکلات بلژیکی با اسپرسو و شیر، تزئین شده با خامه",
        image: "/cafe/mocha.png",
        price: "۶۵,۰۰۰",
      },
      {
        name: "شکلات داغ",
        description: "شکلات داغ غلیظ با مارشمالو و پودر کاکائو، نوشیدنی زمستانی",
        image: "/cafe/hot-chocolate.png",
        price: "۶۰,۰۰۰",
      },
      {
        name: "دبل اسپرسو",
        description: "دو شات اسپرسوی تازه‌دم برای دوستداران قهوه سنگین",
        image: "/cafe/double-espresso.png",
        price: "۵۵,۰۰۰",
      },
      {
        name: "کارامل ماکیاتو",
        description: "اسپرسو با شیر کف‌دار و سیروپ کارامل خانگی",
        image: "/cafe/caramel-macchiato.png",
        price: "۶۰,۰۰۰",
      },
      {
        name: "چای ماسالا",
        description: "چای ادویه‌ای با دارچین، هل و زنجبیل تازه",
        image: "/cafe/masala-chai.png",
        price: "۴۰,۰۰۰",
      },
    ],
  },
  {
    id: "cold-drinks",
    title: "نوشیدنی‌های سرد",
    items: [
      {
        name: "آیس کافی",
        description: "قهوه سرد دم‌آوری شده با یخ و سیروپ کارامل",
        image: "/cafe/iced-coffee.png",
        price: "۵۵,۰۰۰",
      },
      {
        name: "آیس لاته",
        description: "لایه‌های زیبای اسپرسو و شیر سرد روی یخ",
        image: "/cafe/iced-latte.png",
        price: "۵۵,۰۰۰",
      },
      {
        name: "اسموتی میوه‌ای",
        description: "ترکیب تازه میوه‌های فصل با ماست و عسل طبیعی",
        image: "/cafe/smoothie.png",
        price: "۶۵,۰۰۰",
      },
      {
        name: "فراپه",
        description: "مخلوط یخی قهوه با شیر و خامه فرم‌گرفته و سس شکلات",
        image: "/cafe/frappe.png",
        price: "۶۵,۰۰۰",
      },
      {
        name: "آیس موکا",
        description: "نسخه سرد موکا با یخ خرد شده و خامه فرم‌گرفته",
        image: "/cafe/iced-mocha.png",
        price: "۷۰,۰۰۰",
      },
      {
        name: "لیموناد تازه",
        description: "لیموناد تازه با نعنا و عسل طبیعی",
        image: "/cafe/lemonade.png",
        price: "۴۵,۰۰۰",
      },
    ],
  },
  {
    id: "food",
    title: "غذاهای گرم",
    items: [
      {
        name: "پاستا کاربونارا",
        description: "پاستای ایتالیایی با سس خامه، بیکن و پارمزان",
        image: "/cafe/pasta-carbonara.png",
        price: "۱۲۰,۰۰۰",
      },
      {
        name: "استیک گوشت",
        description: "استیک گوشت گوساله گریل شده با سس قارچ و سیب‌زمینی پوره",
        image: "/cafe/steak.png",
        price: "۱۸۵,۰۰۰",
      },
      {
        name: "ساندویچ کلاب",
        description: "ساندویچ مرغ، بیکن، کاهو و گوجه با سس مخصوص",
        image: "/cafe/club-sandwich.png",
        price: "۹۵,۰۰۰",
      },
      {
        name: "پیتزا مارگاریتا",
        description: "پیتزای کلاسیک با سس گوجه، موزارلا و ریحان تازه",
        image: "/cafe/pizza-margherita.png",
        price: "۱۱۰,۰۰۰",
      },
      {
        name: "همبرگر کافه",
        description: "همبرگر گوشت ۱۸۰ گرمی با پنیر چدار و پیاز کارامل",
        image: "/cafe/cafe-burger.png",
        price: "۱۳۵,۰۰۰",
      },
      {
        name: "سالاد سزار",
        description: "کاهو رومن با مرغ گریل، پنیر پارمزان و سس سزار خانگی",
        image: "/cafe/caesar-salad.png",
        price: "۸۵,۰۰۰",
      },
      {
        name: "پنیه آلفردو",
        description: "پاستای ریبون با سس خامه، سیر و قارچ",
        image: "/cafe/penne-alfredo.png",
        price: "۱۱۵,۰۰۰",
      },
      {
        name: "رپ مرغ",
        description: "رپ مرغ گریل شده با سبزیجات و سس خردل عسلی",
        image: "/cafe/chicken-wrap.png",
        price: "۹۰,۰۰۰",
      },
      {
        name: "سوپ روز",
        description: "سوپ تازه و فصل کافه با نان تست",
        image: "/cafe/daily-soup.png",
        price: "۶۵,۰۰۰",
      },
    ],
  },
  {
    id: "desserts",
    title: "کیک و شیرینی",
    items: [
      {
        name: "تیرامیسو",
        description: "لایه‌های بیسکویت آغشته به اسپرسو و کرم ماسکارپونه",
        image: "/cafe/tiramisu.png",
        price: "۷۵,۰۰۰",
      },
      {
        name: "چیزکیک",
        description: "چیزکیک نیویورکی با سس توت‌فرنگی خانگی",
        image: "/cafe/cheesecake.png",
        price: "۷۰,۰۰۰",
      },
      {
        name: "باقلوا",
        description: "باقلوای سنتی ایرانی با مغز پسته و گردو و شربت عسلی",
        image: "/cafe/baklava.png",
        price: "۶۵,۰۰۰",
      },
      {
        name: "مافین شکلاتی",
        description: "مافین شکلاتی تازه از فر با تکه‌های شکلات ذوب‌شده",
        image: "/cafe/muffin.png",
        price: "۴۵,۰۰۰",
      },
      {
        name: "پاناکوتا",
        description: "دسر ایتالیایی خامه‌ای با سس کارامل و وانیل",
        image: "/cafe/panna-cotta.png",
        price: "۶۵,۰۰۰",
      },
      {
        name: "براونی",
        description: "کیک شکلاتی غلیظ با گردو و سس شکلات داغ",
        image: "/cafe/brownie.png",
        price: "۵۵,۰۰۰",
      },
    ],
  },
];
