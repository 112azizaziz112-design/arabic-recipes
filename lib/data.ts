export type Country = {
  id: string
  name: string
  flag: string
}

export type Recipe = {
  id: string
  title: string
  description: string
  image: string
  time: string
  difficulty: "سهل" | "متوسط" | "صعب"
  countryId: string
  category: "مقبلات" | "طبق رئيسي" | "حلويات" | "مشروبات"
}

export const countries: Country[] = [
  { id: "1", name: "المغرب", flag: "🇲🇦" },
  { id: "2", name: "مصر", flag: "🇪🇬" },
  { id: "3", name: "السعودية", flag: "🇸🇦" },
  { id: "4", name: "لبنان", flag: "🇱🇧" },
  { id: "5", name: "الجزائر", flag: "🇩🇿" },
  { id: "6", name: "تونس", flag: "🇹🇳" },
]

export const recipes: Recipe[] = [
  {
    id: "1",
    title: "طاجين الدجاج بالزيتون",
    description: "طبق مغربي تقليدي بالدجاج والزيتون والليمون المخلل",
    image: "/tagine.jpg",
    time: "60 دقيقة",
    difficulty: "متوسط",
    countryId: "1",
    category: "طبق رئيسي",
  },
  {
    id: "2",
    title: "كسكس بالخضار",
    description: "كسكس مغربي بالخضار الموسمية والحمص",
    image: "/couscous.jpg", 
    time: "90 دقيقة",
    difficulty: "صعب",
    countryId: "1",
    category: "طبق رئيسي",
  },
  {
    id: "3",
    title: "كشري مصري",
    description: "الطبق الشعبي المصري بالأرز والعدس والمكرونة",
    image: "/koshari.jpg",
    time: "45 دقيقة", 
    difficulty: "متوسط",
    countryId: "2",
    category: "طبق رئيسي",
  },
  {
    id: "4",
    title: "ملوخية",
    description: "ملوخية خضراء بالدجاج على الطريقة المصرية",
    image: "/molokhia.jpg",
    time: "50 دقيقة",
    difficulty: "سهل",
    countryId: "2", 
    category: "طبق رئيسي",
  },
  {
    id: "5",
    title: "كبسة دجاج",
    description: "كبسة سعودية بالدجاج والبهارات الخليجية",
    image: "/kabsa.jpg",
    time: "70 دقيقة",
    difficulty: "متوسط", 
    countryId: "3",
    category: "طبق رئيسي",
  },
  {
    id: "6",
    title: "تبولة",
    description: "سلطة لبنانية منعشة بالبقدونس والبرغل",
    image: "/tabbouleh.jpg",
    time: "20 دقيقة",
    difficulty: "سهل",
    countryId: "4",
    category: "مقبلات",
  },
  {
    id: "7",
    title: "بقلاوة",
    description: "حلوى شرقية بالفستق والعسل",
    image: "/baklava.jpg",
    time: "120 دقيقة",
    difficulty: "صعب",
    countryId: "4",
    category: "حلويات",
  },
  {
    id: "8",
    title: "شخشوخة",
    description: "طبق جزائري تقليدي بالمرق والفطير المفتت",
    image: "/chakhchoukha.jpg",
    time: "80 دقيقة",
    difficulty: "صعب",
    countryId: "5",
    category: "طبق رئيسي",
  },
]