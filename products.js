const products = [
  // =========================
  // قسم البركر
  // =========================
  {
    id: 1,
    name: "بركر لحم",
    description: "",
    price: 2000,
    image: "images/beef-burger.png",
    category: "البركر"
  },
  {
    id: 2,
    name: "بركر لحم عراقي",
    description: "",
    price: 3000,
    image: "images/iraqi-beef-burger.png",
    category: "البركر"
  },
  {
    id: 3,
    name: "بركر دجاج",
    description: "",
    price: 3000,
    image: "images/chicken-burger.png",
    category: "البركر"
  },
  {
    id: 4,
    name: "بركر محشي فطر وجبن",
    description: "",
    price: 5000,
    image: "images/mushroom-cheese-stuffed-burger.png",
    category: "البركر"
  },
  {
    id: 5,
    name: "بركر محشي كص لحم",
    description: "",
    price: 5000,
    image: "images/meat-kass-stuffed-burger.png",
    category: "البركر"
  },
  {
    id: 6,
    name: "بركر محشي بالخضروات",
    description: "",
    price: 5000,
    image: "images/vegetable-stuffed-burger.png",
    category: "البركر"
  },

  // =========================
  // قسم بركر على الفحم
  // =========================
  {
    id: 7,
    name: "بركر لحم على الفحم",
    description: "",
    price: 2500,
    image: "images/charcoal-beef-burger.png",
    category: "بركر على الفحم"
  },
  {
    id: 8,
    name: "بركر لحم عراقي على الفحم",
    description: "",
    price: 3500,
    image: "images/charcoal-iraqi-beef-burger.png",
    category: "بركر على الفحم"
  },
  {
    id: 9,
    name: "بركر دجاج على الفحم",
    description: "",
    price: 2500,
    image: "images/charcoal-chicken-burger.png",
    category: "بركر على الفحم"
  },

  // =========================
  // قسم السندويتشات
  // =========================
  {
    id: 10,
    name: "زنكر",
    description: "",
    price: 2000,
    image: "images/zinger-sandwich.png",
    category: "السندويتشات"
  },
  {
    id: 11,
    name: "سكالوب",
    description: "",
    price: 2000,
    image: "images/escalope-sandwich.png",
    category: "السندويتشات"
  },
  {
    id: 12,
    name: "كاليفورنيا",
    description: "",
    price: 2000,
    image: "images/california-sandwich.png",
    category: "السندويتشات"
  },
  {
    id: 13,
    name: "كوستريكي",
    description: "",
    price: 2000,
    image: "images/costa-rica-sandwich.png",
    category: "السندويتشات"
  },
  {
    id: 14,
    name: "فاهيتا دجاج",
    description: "",
    price: 2000,
    image: "images/chicken-fajita-sandwich.png",
    category: "السندويتشات"
  },
  {
    id: 15,
    name: "فاهيتا لحم",
    description: "",
    price: 2500,
    image: "images/beef-fajita-sandwich.png",
    category: "السندويتشات"
  },
  {
    id: 16,
    name: "بوبيت لحم",
    description: "",
    price: 4000,
    image: "images/beef-pobit-sandwich.png",
    category: "السندويتشات"
  },
  {
    id: 17,
    name: "جكن رول",
    description: "",
    price: 2500,
    image: "images/chicken-roll.png",
    category: "السندويتشات"
  },
  {
    id: 18,
    name: "أصابع لحم",
    description: "",
    price: 2500,
    image: "images/beef-fingers-sandwich.png",
    category: "السندويتشات"
  },

  // =========================
  // قسم الصاج
  // =========================
  {
    id: 19,
    name: "صاج لحم",
    description: "",
    price: 2500,
    image: "images/beef-saj.png",
    category: "الصاج"
  },
  {
    id: 20,
    name: "صاج دجاج",
    description: "",
    price: 2000,
    image: "images/chicken-saj.png",
    category: "الصاج"
  },
  {
    id: 21,
    name: "وجبة صاج لحم",
    description: "",
    price: 2500,
    image: "images/beef-saj-meal.png",
    category: "الصاج"
  },
  {
    id: 22,
    name: "صاج بركر",
    description: "",
    price: 2500,
    image: "images/burger-saj.png",
    category: "الصاج"
  },

  // =========================
  // قسم الهوت دوغ
  // =========================
  {
    id: 23,
    name: "هوت دوغ",
    description: "",
    price: 2000,
    image: "images/classic-hotdog.png",
    category: "الهوت دوغ"
  },
  {
    id: 24,
    name: "هوت دوغ بالجبن",
    description: "",
    price: 2500,
    image: "images/cheese-hotdog.png",
    category: "الهوت دوغ"
  },
  {
    id: 25,
    name: "هوت دوغ مدخن",
    description: "",
    price: 3000,
    image: "images/smoked-hotdog.png",
    category: "الهوت دوغ"
  },
  {
    id: 26,
    name: "هوت دوغ شيتوس",
    description: "",
    price: 3000,
    image: "images/cheetos-hotdog.png",
    category: "الهوت دوغ"
  },

  // =========================
  // قسم الريزو
  // =========================
  {
    id: 27,
    name: "ريزو دجاج",
    description: "",
    price: 4000,
    image: "images/chicken-rizo.png",
    category: "الريزو"
  },
  {
    id: 28,
    name: "ريزو مدخن",
    description: "",
    price: 4500,
    image: "images/smoked-rizo.png",
    category: "الريزو"
  },
  {
    id: 29,
    name: "ريزو كص دجاج",
    description: "",
    price: 5000,
    image: "images/chicken-kass-rizo.png",
    category: "الريزو"
  },
  {
    id: 30,
    name: "ريزو كص لحم",
    description: "",
    price: 5000,
    image: "images/beef-kass-rizo.png",
    category: "الريزو"
  },

  // =========================
  // قسم المقبلات الساخنة
  // =========================
  {
    id: 31,
    name: "قدح فنكر",
    description: "",
    price: 1000,
    image: "images/finger-fries-cup.png",
    category: "المقبلات الساخنة"
  },
  {
    id: 32,
    name: "طبق فنكر",
    description: "",
    price: 2500,
    image: "images/finger-fries-plate.png",
    category: "المقبلات الساخنة"
  },
  {
    id: 33,
    name: "فرايدز فنكر",
    description: "",
    price: 2000,
    image: "images/fried-finger-fries.png",
    category: "المقبلات الساخنة"
  },
  {
    id: 34,
    name: "جكن فرايز",
    description: "",
    price: 1500,
    image: "images/chicken-fries.png",
    category: "المقبلات الساخنة"
  },
  {
    id: 35,
    name: "شيتوس فنكر",
    description: "",
    price: 2000,
    image: "images/cheetos-finger-fries.png",
    category: "المقبلات الساخنة"
  },
  {
    id: 36,
    name: "بوب كورن دجاج",
    description: "",
    price: 2000,
    image: "images/chicken-popcorn.png",
    category: "المقبلات الساخنة"
  },

  // =========================
  // قسم المقبلات الباردة
  // =========================
  {
    id: 37,
    name: "سلطة سيزر",
    description: "",
    price: 4000,
    image: "images/caesar-salad.png",
    category: "المقبلات الباردة"
  },
  {
    id: 38,
    name: "مقبلات صغير",
    description: "",
    price: 1000,
    image: "images/small-cold-appetizers.png",
    category: "المقبلات الباردة"
  },
  {
    id: 39,
    name: "مقبلات وسط",
    description: "",
    price: 2000,
    image: "images/medium-cold-appetizers.png",
    category: "المقبلات الباردة"
  },
  {
    id: 40,
    name: "مقبلات كبير",
    description: "",
    price: 3000,
    image: "images/large-cold-appetizers.png",
    category: "المقبلات الباردة"
  }
];  