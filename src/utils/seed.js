const mongoose = require("mongoose");
const Department = require("../models/Department");
require("dotenv").config();

// PASTE YOUR COMPLETE DEPARTMENT DATA HERE
// Copy from: vite-project/src/data/departments.js
const departmentsData = [
  {
    id: 1,
    name: {
      en: "Minister's Office",
      am: "የሚኒስትር ጽሕፈት ቤት",
      om: "Waajjira Ministeraa",
    },
    description: {
      en: "Executive leadership and strategic direction of the ministry",
      am: "የሚኒስቴሩ ከፍተኛ አመራር እና ስትራቴጂክ አቅጣጫ",
      om: "Hoogganaa olaanaa fi qajeelfama strategii ministirichaa",
    },
    building: "A",
    floor: 5,
    room: "510",
    directions: {
      en: "Take elevator to 5th floor. Minister's office is straight ahead from elevator.",
      am: "ሊፍት ወደ 5ኛ ፎቅ ይውሰዱ። የሚኒስትሩ ጽሕፈት ቤት ከሊፍት ቀጥታ ይገኛል።",
      om: "Kooraa ol ba'aa gara fooxaa 5ffaa. Waajjira Ministeraa fuuldura kooraa jira.",
    },
    services: {
      en: [
        "Executive leadership",
        "Ministerial affairs",
        "Cabinet coordination",
      ],
      am: ["ከፍተኛ አመራር", "የሚኒስትር ጉዳዮች", "የካቢኔ ማስተባበሪያ"],
      om: ["Hoogganaa olaanaa", "Dhimma ministeraa", "Walta'i kabineetii"],
    },
    contact: "+251-111-265737",
    email: "minister@mint.gov.et",
    walkingTime: "5 minutes",
    icon: "👔",
    image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400",
    head: "Dr. Belete Molla (በለጠ ሞላ)",
    rating: 4.9,
    reviewCount: 156,
  },
  {
    id: 2,
    name: {
      en: "Innovation Directorate",
      am: "የኢኖቬሽን ዳይሬክቶሬት",
      om: "Daa'immaa Inovashinii",
    },
    description: {
      en: "Responsible for fostering innovation, startup support, and technology incubation",
      am: "ኢኖቬሽንን ማሳደግ፣ ስታርትአፖችን መደገፍ እና የቴክኖሎጂ ኢንኩቤሽን",
      om: "Inovashinii guddisuu, deeggarsa start-up fi tech incubation",
    },
    building: "A",
    floor: 3,
    room: "305",
    directions: {
      en: "Take elevator to 3rd floor, turn left. Room 305 is the second door on the right.",
      am: "ሊፍት ወደ 3ኛ ፎቅ ይውሰዱ፣ ወደ ግራ ይታጠፉ። ክፍል 305 በቀኝ በኩል ሁለተኛው በር ነው።",
      om: "Kooraa ol ba'aa gara fooxaa 3ffaa, gara bitaa gorai. Kutaan 305 balbala lammaffaa mirgaa jiru.",
    },
    services: {
      en: [
        "Startup Ethiopia program",
        "Innovation grants",
        "Tech incubation",
        "Innovation hubs",
      ],
      am: [
        "ስታርትአፕ ኢትዮጵያ ፕሮግራም",
        "የኢኖቬሽን ድጋፎች",
        "የቴክኖሎጂ ኢንኩቤሽን",
        "የኢኖቬሽን ማዕከላት",
      ],
      om: [
        "Startup Ethiopia",
        "Gargaarsa inovashinii",
        "Tech incubation",
        "Wirtuuwwan inovashinii",
      ],
    },
    contact: "+251-111-265738",
    email: "innovation@mint.gov.et",
    walkingTime: "3 minutes",
    icon: "💡",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400",
    rating: 4.8,
    reviewCount: 142,
  },
  {
    id: 3,
    name: {
      en: "ICT Policy & Strategy Directorate",
      am: "የአይሲቲ ፖሊሲ እና ስትራቴጂ ዳይሬክቶሬት",
      om: "Daa'immaan Policy fi Strategy ICT",
    },
    description: {
      en: "Develops national ICT policies and digital transformation strategies",
      am: "ብሔራዊ የአይሲቲ ፖሊሲዎች እና የዲጂታል ትራንስፎርሜሽን ስትራቴጂዎችን ያዘጋጃል",
      om: "Policy ICT fi strategii jijjiirama dijitaalaa biyyaalessaa qopheessa",
    },
    building: "B",
    floor: 2,
    room: "220",
    directions: {
      en: "Take elevator to 2nd floor, go straight. Room 220 is opposite the meeting room.",
      am: "ሊፍት ወደ 2ኛ ፎቅ ይውሰዱ፣ ቀጥ ብለው ይሂዱ። ክፍል 220 ከስብሰባ ክፍል ትይዩ ይገኛል።",
      om: "Kooraa ol ba'aa gara fooxaa 2ffaa, qajeelaa deemi. Kutaan 220 fuuldura kutaa marii jira.",
    },
    services: {
      en: [
        "Digital Ethiopia 2025",
        "ICT policy development",
        "Digital strategy",
        "Regulatory frameworks",
      ],
      am: ["ዲጂታል ኢትዮጵያ 2025", "የአይሲቲ ፖሊሲ ልማት", "ዲጂታል ስትራቴጂ", "የቁጥጥር ማዕቀፎች"],
      om: [
        "Digital Ethiopia 2025",
        "Guddina policy ICT",
        "Strategii dijitaalaa",
        "Haala to'annoo",
      ],
    },
    contact: "+251-111-265739",
    email: "ictpolicy@mint.gov.et",
    walkingTime: "2 minutes",
    icon: "📊",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400",
    rating: 4.7,
    reviewCount: 98,
  },
  // Add departments 4-10 here...
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("✅ Connected to MongoDB");

    await Department.deleteMany({});
    console.log("🗑️  Cleared existing departments");

    await Department.insertMany(departmentsData);
    console.log(`✅ Seeded ${departmentsData.length} departments`);

    console.log("🌱 Database seeding complete!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    process.exit(1);
  }
};

seedDatabase();
