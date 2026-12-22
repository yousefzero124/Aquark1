const CITY_NAME = { ar: "بورسعيد", en: "Port Said" };

const CITIES = {
  east:      { ar: "حي الشرق", en: "East District" },
  arab:      { ar: "حي العرب", en: "Arab District" },
  manakh:    { ar: "حي المناخ", en: "Manakh District" },
  zohour:    { ar: "حي الزهور", en: "Zohour District" },
  dawahy:    { ar: "حي الضواحي", en: "Dawahy District" },
  south:     { ar: "حي الجنوب", en: "South District" },
  west:      { ar: "حي غرب", en: "West District" },
  portfouad: { ar: "بورفؤاد", en: "Port Fouad" },
};

const CITY_CENTERS = {
  east:      [31.2625, 32.3045],
  arab:      [31.2570, 32.2965],
  manakh:    [31.2520, 32.2885],
  zohour:    [31.2465, 32.2785],
  dawahy:    [31.2400, 32.2875],
  south:     [31.2240, 32.2930],
  west:      [31.2560, 32.2700],
  portfouad: [31.2490, 32.3220],
};
const MAP_CENTER = [31.2530, 32.2980];
const MAP_ZOOM = 13;

const SERVICE_TYPES = {
  hospital:   { ar: "مستشفيات وعيادات", en: "Hospitals & clinics", icon: "hospital", color: "#FF6B6B" },
  pharmacy:   { ar: "صيدليات", en: "Pharmacies", icon: "pill", color: "#34D399" },
  school:     { ar: "مدارس", en: "Schools", icon: "school", color: "#7CC4FF" },
  university: { ar: "جامعات وكليات", en: "Universities & colleges", icon: "graduation-cap", color: "#B79CFF" },
  restaurant: { ar: "مطاعم وكافيهات", en: "Restaurants & cafés", icon: "utensils", color: "#FFA94D" },
  hotel:      { ar: "فنادق ونُزل", en: "Hotels & hostels", icon: "hotel", color: "#F472B6" },
  park:       { ar: "ترفيه ومعالم", en: "Leisure & landmarks", icon: "trees", color: "#A3E635" },
  market:     { ar: "أسواق ومحلات", en: "Markets & shops", icon: "shopping-basket", color: "#FACC15" },
  worship:    { ar: "مساجد وكنائس", en: "Mosques & churches", icon: "church", color: "#22D3EE" },
  public:     { ar: "مصالح ومواصلات", en: "Public services & transit", icon: "landmark", color: "#94A3B8" },
};
// الخدمات اللي بتظهر افتراضيًا على الخريطة (الباقي يتفعّل من الأزرار)
const DEFAULT_SERVICE_TYPES = ["hospital", "pharmacy", "school", "university", "park"];

// خدمات حقيقية من بيانات OpenStreetMap المصدَّرة (export.geojson) لبورسعيد وبورفؤاد
const SERVICE_POIS = [
  { id: "osm_38", type: "hospital", name: { ar: "مركز السلام لجراحة العيون", en: "Al Salam Eye Surgery Center" }, lat: 31.26995, lng: 32.31505 },
  { id: "osm_47", type: "hospital", name: { ar: "مستشفى بورفؤاد", en: "Port Fouad Hospital" }, lat: 31.24402, lng: 32.32027 },
  { id: "osm_151", type: "hospital", name: { ar: "مستشفى النصر", en: "Al Nasr Hospital" }, lat: 31.26790, lng: 32.27768 },
  { id: "osm_153", type: "hospital", name: { ar: "مستشفى آل سليمان", en: "Al Soliman Hospital" }, lat: 31.26951, lng: 32.29238 },
  { id: "osm_168", type: "hospital", name: { ar: "مستشفى بورسعيد للصحة النفسية وعلاج الإدمان", en: "Port Said Hospital for Mental Health & Addiction" }, lat: 31.25131, lng: 32.26193 },
  { id: "osm_62", type: "pharmacy", name: { ar: "صيدلية الجلاء بورسعيد", en: "Alglaa Pharmacy Port Said" }, lat: 31.26753, lng: 32.27034 },
  { id: "osm_74", type: "pharmacy", name: { ar: "صيدلية أبو الغيط", en: "Abou El Ghait Pharmacy" }, lat: 31.26509, lng: 32.30155 },
  { id: "osm_123", type: "pharmacy", name: { ar: "صيدلية الطحان", en: "Al Tahan Pharmacy" }, lat: 31.26642, lng: 32.28844 },
  { id: "osm_140", type: "pharmacy", name: { ar: "صيدلية أنصار السنة المحمدية", en: "Ansar Al Sunnah Pharmacy" }, lat: 31.26342, lng: 32.29071 },
  { id: "osm_144", type: "pharmacy", name: { ar: "محمد وأحمد", en: "Mohamed & Ahmed Pharmacy" }, lat: 31.26272, lng: 32.26822 },
  { id: "osm_167", type: "pharmacy", name: { ar: "صيدلية حفيلة", en: "Hafila Pharmacy" }, lat: 31.25936, lng: 32.27608 },
  { id: "osm_171", type: "pharmacy", name: { ar: "صيدلية الطرشوبي", en: "Al Tarshoubi Pharmacy" }, lat: 31.26546, lng: 32.31373 },
  { id: "osm_172", type: "pharmacy", name: { ar: "الطرشوبي", en: "Eltarshoubi Pharmacy" }, lat: 31.27281, lng: 32.28608 },
  { id: "osm_0", type: "school", name: { ar: "مدرسة الجلاء", en: "Al Jalaa School" }, lat: 31.26376, lng: 32.29081 },
  { id: "osm_13", type: "school", name: { ar: "المدرسة اليابانية", en: "Japanese School" }, lat: 31.25204, lng: 32.28396 },
  { id: "osm_20", type: "school", name: { ar: "مدرسة الزهور للتكنولوجيا التطبيقية", en: "Zohr Applied Technology School" }, lat: 31.25863, lng: 32.28019 },
  { id: "osm_24", type: "school", name: { ar: "مدرسة الزهراء", en: "Al Zahraa School" }, lat: 31.26412, lng: 32.28954 },
  { id: "osm_28", type: "school", name: { ar: "مدرسة عفت الواهيبي", en: "Effat Al Wahebi School" }, lat: 31.26620, lng: 32.28965 },
  { id: "osm_29", type: "school", name: { ar: "بورسعيد الثانوية العسكرية", en: "Port Said Military Secondary School" }, lat: 31.26839, lng: 32.30205 },
  { id: "osm_31", type: "school", name: { ar: "مدرسة الأزهر", en: "Al Azhar School" }, lat: 31.26258, lng: 32.28804 },
  { id: "osm_100", type: "school", name: { ar: "مدرسة النيل الدولية", en: "Al Nile International School" }, lat: 31.25327, lng: 32.26990 },
  { id: "osm_157", type: "school", name: { ar: "مدارس البنات الإعدادية", en: "Preparatory Girls' Schools" }, lat: 31.24051, lng: 32.32197 },
  { id: "osm_161", type: "school", name: { ar: "حضانة الفيروز", en: "Al Fayrouz Nursery" }, lat: 31.23961, lng: 32.32263 },
  { id: "osm_163", type: "school", name: { ar: "معهد القابوطي الأزهري", en: "Al Qabuti Azhari Institute" }, lat: 31.24584, lng: 32.27685 },
  { id: "osm_2", type: "university", name: { ar: "جامعة بورسعيد", en: "Port Said University" }, lat: 31.25850, lng: 32.27625 },
  { id: "osm_21", type: "university", name: { ar: "جامعة بورسعيد - بورفؤاد", en: "Port Said University – Port Fouad" }, lat: 31.24661, lng: 32.31369 },
  { id: "osm_166", type: "university", name: { ar: "كلية العلوم - جامعة بورسعيد", en: "Faculty of Science, Port Said University" }, lat: 31.25907, lng: 32.27596 },
  { id: "osm_174", type: "university", name: { ar: "كلية التربية النوعية", en: "Faculty of Specific Education" }, lat: 31.27124, lng: 32.28871 },
  { id: "osm_35", type: "restaurant", name: { ar: "Cecil", en: "Cecil" }, lat: 31.26102, lng: 32.30920 },
  { id: "osm_44", type: "restaurant", name: { ar: "بيت بابا", en: "Bayt Baba" }, lat: 31.26186, lng: 32.29033 },
  { id: "osm_46", type: "restaurant", name: { ar: "قهوة فوليه", en: "Fouliya Coffee" }, lat: 31.25950, lng: 32.29166 },
  { id: "osm_51", type: "restaurant", name: { ar: "شاطئ البحر", en: "Sea Shore Bar" }, lat: 31.27299, lng: 32.29776 },
  { id: "osm_52", type: "restaurant", name: { ar: "عصير الجيل الصاعد", en: "Al Jeel Al Saeed Juice" }, lat: 31.26790, lng: 32.29198 },
  { id: "osm_56", type: "restaurant", name: { ar: "Gianola", en: "Gianola" }, lat: 31.26202, lng: 32.30990 },
  { id: "osm_63", type: "restaurant", name: { ar: "Beetle Vintage", en: "Beetle Vintage" }, lat: 31.26553, lng: 32.30843 },
  { id: "osm_68", type: "restaurant", name: { ar: "فيش فيش", en: "Fish Fish Seafood" }, lat: 31.27090, lng: 32.30657 },
  { id: "osm_71", type: "restaurant", name: { ar: "أسماك محسن - فرع الزهور", en: "Mohsen Fish – Zohour Branch" }, lat: 31.27217, lng: 32.26534 },
  { id: "osm_72", type: "restaurant", name: { ar: "مطعم شروق", en: "Shorouk Restaurant" }, lat: 31.26981, lng: 32.26485 },
  { id: "osm_73", type: "restaurant", name: { ar: "Elite", en: "Elite" }, lat: 31.26305, lng: 32.31249 },
  { id: "osm_75", type: "restaurant", name: { ar: "معصرة عجوة", en: "Ma'asarat Agwah" }, lat: 31.25359, lng: 32.26647 },
  { id: "osm_78", type: "restaurant", name: { ar: "بيتزا بينو", en: "Pizza Pino" }, lat: 31.26655, lng: 32.31346 },
  { id: "osm_82", type: "restaurant", name: { ar: "Porto Pizza", en: "Porto Pizza" }, lat: 31.26811, lng: 32.26693 },
  { id: "osm_114", type: "restaurant", name: { ar: "دوناتس كافيه", en: "Donuts Coffee" }, lat: 31.26505, lng: 32.31435 },
  { id: "osm_116", type: "restaurant", name: { ar: "سلورة", en: "Syrian Pastry Shop" }, lat: 31.26142, lng: 32.31168 },
  { id: "osm_120", type: "restaurant", name: { ar: "أبو مؤمن", en: "Abo Mo'men" }, lat: 31.24569, lng: 32.32215 },
  { id: "osm_122", type: "restaurant", name: { ar: "كافيه سنترال بيرك", en: "Central Perk Cafe" }, lat: 31.26684, lng: 32.31250 },
  { id: "osm_145", type: "restaurant", name: { ar: "القمر السوري", en: "Al Qamar Al Souri" }, lat: 31.26071, lng: 32.26925 },
  { id: "osm_148", type: "restaurant", name: { ar: "Beg pizza", en: "Beg pizza" }, lat: 31.26021, lng: 32.31049 },
  { id: "osm_159", type: "restaurant", name: { ar: "قهوة الواحة", en: "Al Waha Coffee" }, lat: 31.23946, lng: 32.32308 },
  { id: "osm_173", type: "restaurant", name: { ar: "Buffalo Burger - Portsaid", en: "Buffalo Burger - Portsaid" }, lat: 31.27095, lng: 32.30258 },
  { id: "osm_5", type: "hotel", name: { ar: "فندق مصر", en: "Misr Hotel" }, lat: 31.27098, lng: 32.31527 },
  { id: "osm_6", type: "hotel", name: { ar: "فندق هلنان بورسعيد", en: "Helnan Port Said Hotel" }, lat: 31.27228, lng: 32.31198 },
  { id: "osm_9", type: "hotel", name: { ar: "ريستا هوستل", en: "Resta Hostel" }, lat: 31.26842, lng: 32.31673 },
  { id: "osm_18", type: "hotel", name: { ar: "فندق ريفيرا", en: "Rivera Hotel" }, lat: 31.25969, lng: 32.30625 },
  { id: "osm_41", type: "hotel", name: { ar: "طارق ابن زياد", en: "Tarek Ibn Ziad Hostel" }, lat: 31.25979, lng: 32.27470 },
  { id: "osm_99", type: "hotel", name: { ar: "الإسراء", en: "Al Israa Hostel" }, lat: 31.23515, lng: 32.28850 },
  { id: "osm_1", type: "park", name: { ar: "حديقة الأمل", en: "Al Amal Garden" }, lat: 31.27237, lng: 32.28671 },
  { id: "osm_4", type: "park", name: { ar: "استاد النادي المصري", en: "Al Masry Club Stadium" }, lat: 31.27144, lng: 32.29161 },
  { id: "osm_7", type: "park", name: { ar: "حديقة التاريخ", en: "History Garden" }, lat: 31.26567, lng: 32.31455 },
  { id: "osm_10", type: "park", name: { ar: "نادي الرباط", en: "Al Rabat Club" }, lat: 31.26064, lng: 32.26935 },
  { id: "osm_15", type: "park", name: { ar: "شاطئ الزعيم", en: "Al Zaeem Beach Resort" }, lat: 31.24188, lng: 32.33480 },
  { id: "osm_22", type: "park", name: { ar: "البيت الإيطالي", en: "The Italian House" }, lat: 31.26518, lng: 32.31395 },
  { id: "osm_34", type: "park", name: { ar: "حديقة المنشية", en: "Al Manshiya Park" }, lat: 31.26103, lng: 32.30699 },
  { id: "osm_48", type: "park", name: { ar: "مركز شباب الزهور", en: "Al Zohour Youth Center" }, lat: 31.26221, lng: 32.27620 },
  { id: "osm_70", type: "park", name: { ar: "متحف بورسعيد الحربي", en: "Port Said Military Museum" }, lat: 31.27012, lng: 32.30000 },
  { id: "osm_77", type: "park", name: { ar: "قصر ثقافة بورسعيد", en: "Port Said Culture Palace" }, lat: 31.26238, lng: 32.28693 },
  { id: "osm_83", type: "park", name: { ar: "ماستر جيم", en: "Master Gym" }, lat: 31.27408, lng: 32.27814 },
  { id: "osm_156", type: "park", name: { ar: "نادي بورفؤاد", en: "Port Fouad Club" }, lat: 31.24855, lng: 32.31897 },
  { id: "osm_16", type: "market", name: { ar: "Egypt Fish", en: "Egypt Fish" }, lat: 31.21107, lng: 32.29264 },
  { id: "osm_23", type: "market", name: { ar: "جزارة بسام", en: "Bassam Butchery" }, lat: 31.26403, lng: 32.29096 },
  { id: "osm_42", type: "market", name: { ar: "كنج مودرن للأثاث", en: "King Modern Furniture" }, lat: 31.26925, lng: 32.30740 },
  { id: "osm_43", type: "market", name: { ar: "الفتح تكنولوجي", en: "El Fath Technology" }, lat: 31.26232, lng: 32.30854 },
  { id: "osm_49", type: "market", name: { ar: "أوريجينال كمبيوتر", en: "Original Computer (A.O.C)" }, lat: 31.27159, lng: 32.26703 },
  { id: "osm_55", type: "market", name: { ar: "Vodafone", en: "Vodafone" }, lat: 31.26872, lng: 32.31532 },
  { id: "osm_58", type: "market", name: { ar: "محمد هند", en: "Mohamed Hind Auto Parts" }, lat: 31.26553, lng: 32.26379 },
  { id: "osm_59", type: "market", name: { ar: "Lotus Garments", en: "Lotus Garments" }, lat: 31.24857, lng: 32.29740 },
  { id: "osm_64", type: "market", name: { ar: "أحمد النجار", en: "Ahmed El Nagar" }, lat: 31.26816, lng: 32.30892 },
  { id: "osm_66", type: "market", name: { ar: "دهب", en: "Dahab" }, lat: 31.26842, lng: 32.26177 },
  { id: "osm_79", type: "market", name: { ar: "Diva Store", en: "Diva Store" }, lat: 31.26172, lng: 32.30849 },
  { id: "osm_118", type: "market", name: { ar: "سوق السمك", en: "Fish Market" }, lat: 31.25778, lng: 32.29238 },
  { id: "osm_119", type: "market", name: { ar: "مكانكو", en: "Makanko" }, lat: 31.25976, lng: 32.29141 },
  { id: "osm_141", type: "market", name: { ar: "مكتبة الزهراء", en: "Al Zahraa Bookshop" }, lat: 31.26458, lng: 32.28998 },
  { id: "osm_142", type: "market", name: { ar: "أكتف أبو علاء", en: "Active Abu Alaa" }, lat: 31.26486, lng: 32.28957 },
  { id: "osm_152", type: "market", name: { ar: "سلسبيلا", en: "Salsabila" }, lat: 31.26885, lng: 32.29285 },
  { id: "osm_164", type: "market", name: { ar: "سوق بورفؤاد الكبير", en: "Port Fouad Grand Market" }, lat: 31.24920, lng: 32.31641 },
  { id: "osm_175", type: "market", name: { ar: "معرض طيبة للديكورات", en: "Taiba Decorations" }, lat: 31.26538, lng: 32.27708 },
  { id: "osm_8", type: "worship", name: { ar: "مسجد لطفي شبارة", en: "Lotfy Shabara Mosque" }, lat: 31.26800, lng: 32.31012 },
  { id: "osm_17", type: "worship", name: { ar: "مسجد السلام", en: "Al Salam Mosque" }, lat: 31.26947, lng: 32.31510 },
  { id: "osm_26", type: "worship", name: { ar: "مسجد المهاجرين والأنصار", en: "Al Muhajireen wal Ansar Mosque" }, lat: 31.26279, lng: 32.28956 },
  { id: "osm_37", type: "worship", name: { ar: "مسجد السلام", en: "Al Salam Mosque" }, lat: 31.27212, lng: 32.31713 },
  { id: "osm_53", type: "worship", name: { ar: "مسجد التوفيقي", en: "Al Tawfiqi Mosque" }, lat: 31.26604, lng: 32.29828 },
  { id: "osm_61", type: "worship", name: { ar: "مسجد الصديق بورسعيد", en: "Al Siddiq Mosque Port Said" }, lat: 31.26785, lng: 32.26920 },
  { id: "osm_69", type: "worship", name: { ar: "كنيسة القديسة تريزا", en: "Saint Theresa Church" }, lat: 31.26730, lng: 32.30745 },
  { id: "osm_115", type: "worship", name: { ar: "كاتدرائية مار مرقس القبطية", en: "Saint Mark Coptic Cathedral" }, lat: 31.23104, lng: 32.31883 },
  { id: "osm_146", type: "worship", name: { ar: "مسجد الفرج", en: "Al Faraj Mosque" }, lat: 31.26186, lng: 32.26762 },
  { id: "osm_147", type: "worship", name: { ar: "مسجد قباء", en: "Quba Mosque" }, lat: 31.26316, lng: 32.27064 },
  { id: "osm_154", type: "worship", name: { ar: "مسجد الإمام الشافعي", en: "Imam Al Shafi'i Mosque" }, lat: 31.25477, lng: 32.26211 },
  { id: "osm_155", type: "worship", name: { ar: "الجامع الكبير بورفؤاد", en: "Port Fouad Grand Mosque" }, lat: 31.24819, lng: 32.31694 },
  { id: "osm_3", type: "public", name: { ar: "محطة تموين غاز طبيعي - غازتك", en: "Gas Tak Natural Gas Station" }, lat: 31.26348, lng: 32.29111 },
  { id: "osm_11", type: "public", name: { ar: "نقطة إطفاء الضواحي", en: "El Dawahy Fire Station" }, lat: 31.24951, lng: 32.28163 },
  { id: "osm_19", type: "public", name: { ar: "ميناء بورسعيد البري", en: "Port Said Landport" }, lat: 31.24787, lng: 32.26722 },
  { id: "osm_27", type: "public", name: { ar: "مكتب بريد أبو الروس", en: "Abu El Roos Post Office" }, lat: 31.26569, lng: 32.28955 },
  { id: "osm_36", type: "public", name: { ar: "بنزينة الوطنية", en: "Al Wataniya Gas Station" }, lat: 31.24728, lng: 32.29064 },
  { id: "osm_39", type: "public", name: { ar: "نقابة المحامين ببورسعيد", en: "Port Said Bar Association" }, lat: 31.27054, lng: 32.30269 },
  { id: "osm_40", type: "public", name: { ar: "محكمة بورسعيد", en: "Port Said Court" }, lat: 31.26622, lng: 32.30391 },
  { id: "osm_50", type: "public", name: { ar: "بنك HSBC", en: "HSBC Bank" }, lat: 31.26348, lng: 32.31100 },
  { id: "osm_54", type: "public", name: { ar: "بنك تنمية الصادرات - فرع بورسعيد", en: "Export Development Bank – Port Said" }, lat: 31.26923, lng: 32.30878 },
  { id: "osm_57", type: "public", name: { ar: "موبيل", en: "Mobil" }, lat: 31.22473, lng: 32.29662 },
  { id: "osm_81", type: "public", name: { ar: "البنك الأهلي", en: "Ahli Bank" }, lat: 31.26899, lng: 32.30895 },
  { id: "osm_98", type: "public", name: { ar: "محطة قطار بورسعيد", en: "Port Said Railway Station" }, lat: 31.25982, lng: 32.30058 },
  { id: "osm_117", type: "public", name: { ar: "موقف جوباص", en: "GoBus Mini Station" }, lat: 31.26031, lng: 32.29328 },
  { id: "osm_149", type: "public", name: { ar: "سنترال عثمان", en: "Othman Telephone Exchange" }, lat: 31.26447, lng: 32.26941 },
  { id: "osm_150", type: "public", name: { ar: "بنزينة الغاز", en: "Al Ghaz Gas Station" }, lat: 31.26812, lng: 32.27465 },
  { id: "osm_158", type: "public", name: { ar: "بنزينة التفريعة", en: "Al Tafria Gas Station" }, lat: 31.24402, lng: 32.32666 },
  { id: "osm_160", type: "public", name: { ar: "مساكن شباب الخريجين - بنك الإسكان", en: "Housing Bank – Graduates Branch" }, lat: 31.24618, lng: 32.27738 },
  { id: "osm_162", type: "public", name: { ar: "قسم الضواحي", en: "El Dawahy Police Station" }, lat: 31.24995, lng: 32.28187 },
  { id: "osm_165", type: "public", name: { ar: "محكمة بورفؤاد", en: "Port Fouad Court" }, lat: 31.25263, lng: 32.31571 },
  // إضافات من export.geojson (ديسمبر 2026): خدمات مكانتش موجودة، والمكرر والغلط اتشال
  { id: "osm_way_681684221", type: "hospital", name: { ar: "مركز إسعاف شرق بورسعيد", en: "East Port Said Ambulance Center" }, lat: 31.26042, lng: 32.30414 },
  { id: "osm_node_9169354517", type: "hospital", name: { ar: "عيادة طبيب", en: "Doctor's clinic" }, lat: 31.26123, lng: 32.29846 },
  { id: "osm_way_97518031", type: "hospital", name: { ar: "عيادة", en: "Clinic" }, lat: 31.26328, lng: 32.29095 },
  { id: "osm_way_1001661345", type: "school", name: { ar: "مدرسة", en: "School" }, lat: 31.23568, lng: 32.31952 },
  { id: "osm_way_1002221320", type: "school", name: { ar: "مدرسة", en: "School" }, lat: 31.24690, lng: 32.32271 },
  { id: "osm_way_1389243496", type: "school", name: { ar: "مدرسة", en: "School" }, lat: 31.26420, lng: 32.28646 },
  { id: "osm_way_1394152444", type: "school", name: { ar: "مدرسة", en: "School" }, lat: 31.26649, lng: 32.28755 },
  { id: "osm_node_5442737323", type: "restaurant", name: { ar: "مطعم البرج", en: "El Borg Restaurant" }, lat: 31.27286, lng: 32.29514 },
  { id: "osm_node_7182260285", type: "restaurant", name: { ar: "سنترال بيرك - بورفؤاد", en: "Central Perk – Port Fouad" }, lat: 31.24965, lng: 32.32258 },
  { id: "osm_node_12863280315", type: "restaurant", name: { ar: "حمادة كالماري", en: "Hamada Calamari" }, lat: 31.26463, lng: 32.28989 },
  { id: "osm_way_429484591", type: "restaurant", name: { ar: "مطعم", en: "Restaurant" }, lat: 31.27376, lng: 32.30624 },
  { id: "osm_way_1389243502", type: "restaurant", name: { ar: "مخبز", en: "Bakery" }, lat: 31.26282, lng: 32.28907 },
  { id: "osm_node_6633173685", type: "restaurant", name: { ar: "كافيه", en: "Café" }, lat: 31.26236, lng: 32.30811 },
  { id: "osm_way_1444181752", type: "hotel", name: { ar: "فندق دي لا بوست", en: "Hotel De La Poste" }, lat: 31.26288, lng: 32.31026 },
  { id: "osm_node_4769001026", type: "hotel", name: { ar: "فندق نيو كونتيننتال", en: "The New Continental Hotel" }, lat: 31.26126, lng: 32.30921 },
  { id: "osm_node_4972248225", type: "hotel", name: { ar: "فندق بانوراما", en: "Panorama Hotel" }, lat: 31.26808, lng: 32.31465 },
  { id: "osm_node_10612404105", type: "hotel", name: { ar: "هوستل 142", en: "Hostel 142" }, lat: 31.25566, lng: 32.27083 },
  { id: "osm_node_10612439294", type: "hotel", name: { ar: "نُزل", en: "Hostel" }, lat: 31.23353, lng: 32.26808 },
  { id: "osm_way_88021659", type: "park", name: { ar: "حديقة فريال", en: "Ferial Garden" }, lat: 31.26476, lng: 32.30968 },
  { id: "osm_way_97768799", type: "park", name: { ar: "مسلة بورفؤاد", en: "Port Fouad Obelisk" }, lat: 31.25304, lng: 32.31597 },
  { id: "osm_way_393645131", type: "park", name: { ar: "حديقة الطفل", en: "Children's Garden" }, lat: 31.26631, lng: 32.30871 },
  { id: "osm_node_13980055078", type: "park", name: { ar: "مبنى سيمون آرزت", en: "Simon Arzt Building" }, lat: 31.26130, lng: 32.31141 },
  { id: "osm_way_88021671", type: "park", name: { ar: "حديقة", en: "Park" }, lat: 31.26125, lng: 32.30051 },
  { id: "osm_way_88026462", type: "park", name: { ar: "حديقة", en: "Park" }, lat: 31.26778, lng: 32.30389 },
  { id: "osm_way_88038285", type: "park", name: { ar: "حديقة", en: "Park" }, lat: 31.26759, lng: 32.29696 },
  { id: "osm_way_88051595", type: "park", name: { ar: "حديقة", en: "Park" }, lat: 31.26963, lng: 32.31395 },
  { id: "osm_way_97768824", type: "park", name: { ar: "حديقة", en: "Park" }, lat: 31.25590, lng: 32.31599 },
  { id: "osm_way_98683362", type: "park", name: { ar: "حديقة", en: "Park" }, lat: 31.26958, lng: 32.27537 },
  { id: "osm_way_199903455", type: "park", name: { ar: "حديقة", en: "Park" }, lat: 31.25269, lng: 32.31975 },
  { id: "osm_way_393658080", type: "park", name: { ar: "حديقة", en: "Park" }, lat: 31.26682, lng: 32.31501 },
  { id: "osm_way_1001661353", type: "park", name: { ar: "حديقة", en: "Park" }, lat: 31.23560, lng: 32.31694 },
  { id: "osm_way_1001791221", type: "park", name: { ar: "حديقة", en: "Park" }, lat: 31.24769, lng: 32.32099 },
  { id: "osm_way_1001791223", type: "park", name: { ar: "حديقة", en: "Park" }, lat: 31.25237, lng: 32.32339 },
  { id: "osm_way_1001811712", type: "park", name: { ar: "حديقة", en: "Park" }, lat: 31.26043, lng: 32.30216 },
  { id: "osm_way_1001811714", type: "park", name: { ar: "حديقة", en: "Park" }, lat: 31.25807, lng: 32.30735 },
  { id: "osm_way_1001811715", type: "park", name: { ar: "منتجع شاطئ", en: "Beach resort" }, lat: 31.27339, lng: 32.29154 },
  { id: "osm_way_1001811716", type: "park", name: { ar: "حديقة", en: "Park" }, lat: 31.26988, lng: 32.31137 },
  { id: "osm_way_1001811720", type: "park", name: { ar: "حديقة", en: "Park" }, lat: 31.26942, lng: 32.25586 },
  { id: "osm_way_1001984848", type: "park", name: { ar: "حديقة", en: "Park" }, lat: 31.22438, lng: 32.29700 },
  { id: "osm_way_1001984853", type: "park", name: { ar: "حديقة", en: "Park" }, lat: 31.22043, lng: 32.30904 },
  { id: "osm_way_1059265731", type: "park", name: { ar: "حديقة", en: "Park" }, lat: 31.26454, lng: 32.27381 },
  { id: "osm_way_1059265737", type: "park", name: { ar: "حديقة", en: "Park" }, lat: 31.26723, lng: 32.27257 },
  { id: "osm_way_1059265739", type: "park", name: { ar: "حديقة", en: "Park" }, lat: 31.27079, lng: 32.27191 },
  { id: "osm_way_1059265740", type: "park", name: { ar: "حديقة", en: "Park" }, lat: 31.27144, lng: 32.27474 },
  { id: "osm_way_1059265745", type: "park", name: { ar: "حديقة", en: "Park" }, lat: 31.26125, lng: 32.28127 },
  { id: "osm_way_1389663507", type: "park", name: { ar: "حديقة", en: "Park" }, lat: 31.26462, lng: 32.28751 },
  { id: "osm_way_1444129486", type: "park", name: { ar: "حديقة", en: "Park" }, lat: 31.26576, lng: 32.30987 },
  { id: "osm_node_10134930217", type: "market", name: { ar: "محل أدوات رياضية", en: "Sports shop" }, lat: 31.27239, lng: 32.28392 },
  { id: "osm_way_1394157695", type: "market", name: { ar: "محل أدوات صيد", en: "Fishing shop" }, lat: 31.26312, lng: 32.29613 },
  { id: "osm_node_4738252621", type: "market", name: { ar: "محل أدوات رياضية", en: "Sports shop" }, lat: 31.26490, lng: 32.29642 },
  { id: "osm_node_7179255886", type: "market", name: { ar: "محل خردوات", en: "Variety store" }, lat: 31.26373, lng: 32.30842 },
  { id: "osm_node_7181008185", type: "market", name: { ar: "محل خردوات", en: "Variety store" }, lat: 31.24971, lng: 32.31541 },
  { id: "osm_way_97768816", type: "worship", name: { ar: "المجمع الإسلامي", en: "Islamic Complex" }, lat: 31.25293, lng: 32.31517 },
  { id: "osm_way_1416912196", type: "worship", name: { ar: "مسجد عيسى ابن مريم", en: "Isa Ibn Maryam Mosque" }, lat: 31.23718, lng: 32.28829 },
  { id: "osm_way_1416913967", type: "worship", name: { ar: "مسجد عبد الرحمن بن عوف", en: "Abdel Rahman Ibn Awf Mosque" }, lat: 31.23806, lng: 32.28971 },
  { id: "osm_way_393645127", type: "worship", name: { ar: "كنيسة", en: "Church" }, lat: 31.26715, lng: 32.30882 },
  { id: "osm_way_1001661351", type: "worship", name: { ar: "مسجد", en: "Mosque" }, lat: 31.23669, lng: 32.31837 },
  { id: "osm_way_1001661357", type: "worship", name: { ar: "مسجد", en: "Mosque" }, lat: 31.25983, lng: 32.27404 },
  { id: "osm_way_1001661358", type: "worship", name: { ar: "مسجد", en: "Mosque" }, lat: 31.26517, lng: 32.27633 },
  { id: "osm_way_1001979255", type: "worship", name: { ar: "مسجد", en: "Mosque" }, lat: 31.24518, lng: 32.27817 },
  { id: "osm_way_1001979263", type: "worship", name: { ar: "مسجد", en: "Mosque" }, lat: 31.25630, lng: 32.28322 },
  { id: "osm_way_1117927326", type: "worship", name: { ar: "مسجد", en: "Mosque" }, lat: 31.22062, lng: 32.31143 },
  { id: "osm_way_1159763838", type: "worship", name: { ar: "مسجد", en: "Mosque" }, lat: 31.26492, lng: 32.28838 },
  { id: "osm_way_1387032530", type: "worship", name: { ar: "مسجد", en: "Mosque" }, lat: 31.26545, lng: 32.29198 },
  { id: "osm_way_1394157698", type: "worship", name: { ar: "كنيسة", en: "Church" }, lat: 31.26255, lng: 32.30026 },
  { id: "osm_way_1426110700", type: "worship", name: { ar: "مسجد", en: "Mosque" }, lat: 31.26208, lng: 32.28763 },
  { id: "osm_node_1018658239", type: "public", name: { ar: "معدية بورفؤاد", en: "Port Fouad Ferry" }, lat: 31.25440, lng: 32.31378 },
  { id: "osm_node_4247862201", type: "public", name: { ar: "مديرية المساحة ببورسعيد", en: "Port Said Survey Directorate" }, lat: 31.27138, lng: 32.27607 },
  { id: "osm_node_4933286521", type: "public", name: { ar: "هيئة قناة السويس", en: "Suez Canal Authority" }, lat: 31.25719, lng: 32.30858 },
  { id: "osm_node_5037397931", type: "public", name: { ar: "بنك CIB", en: "CIB Bank" }, lat: 31.23858, lng: 32.32210 },
  { id: "osm_relation_14374173", type: "public", name: { ar: "محطة بنزين", en: "Gas station" }, lat: 31.23741, lng: 32.29060 },
  { id: "osm_way_682163413", type: "public", name: { ar: "محطة بنزين", en: "Gas station" }, lat: 31.26061, lng: 32.30301 },
  { id: "osm_way_1387032531", type: "public", name: { ar: "نقطة شرطة", en: "Police point" }, lat: 31.26686, lng: 32.29817 },
  { id: "osm_node_1023094083", type: "public", name: { ar: "معدية", en: "Ferry terminal" }, lat: 31.23210, lng: 32.30771 },
  { id: "osm_node_1023094084", type: "public", name: { ar: "معدية", en: "Ferry terminal" }, lat: 31.23195, lng: 32.30142 },
  { id: "osm_node_1023163726", type: "public", name: { ar: "معدية", en: "Ferry terminal" }, lat: 31.25917, lng: 32.31022 },
  { id: "osm_node_2527279563", type: "public", name: { ar: "محطة بنزين", en: "Gas station" }, lat: 31.20374, lng: 32.29959 },
  { id: "osm_node_2527279565", type: "public", name: { ar: "محطة بنزين", en: "Gas station" }, lat: 31.22528, lng: 32.29553 },
  { id: "osm_node_2527279570", type: "public", name: { ar: "محطة بنزين", en: "Gas station" }, lat: 31.24141, lng: 32.29159 },
  { id: "osm_node_5324343321", type: "public", name: { ar: "ماكينة صراف آلي", en: "ATM" }, lat: 31.26502, lng: 32.31123 },
  { id: "osm_node_6183109186", type: "public", name: { ar: "ماكينة صراف آلي", en: "ATM" }, lat: 31.27016, lng: 32.31562 },
  { id: "osm_node_7182255785", type: "public", name: { ar: "موقف أتوبيسات", en: "Bus station" }, lat: 31.24052, lng: 32.29016 },
  { id: "osm_node_9726379750", type: "public", name: { ar: "معدية", en: "Ferry terminal" }, lat: 31.20350, lng: 32.33587 },
  { id: "osm_node_9726379751", type: "public", name: { ar: "معدية", en: "Ferry terminal" }, lat: 31.20242, lng: 32.34085 },
  { id: "osm_node_13593160001", type: "public", name: { ar: "محطة بنزين", en: "Gas station" }, lat: 31.24813, lng: 32.26556 },
];

function serviceTypeName(type) { return SERVICE_TYPES[type] ? loc(SERVICE_TYPES[type]) : type; }

const ServiceInsights = {
  MAX_KM: 5,
  distanceKm(a, b) {
    const R = 6371000;
    const toRad = (d) => (d * Math.PI) / 180;
    const dLat = toRad(b[0] - a[0]);
    const dLng = toRad(b[1] - a[1]);
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a[0])) * Math.cos(toRad(b[0])) * Math.sin(dLng / 2) ** 2;
    return (2 * R * Math.asin(Math.sqrt(h))) / 1000;
  },
  nearestService(coords, type) {
    let best = null;
    SERVICE_POIS.forEach((poi) => {
      if (poi.type !== type) return;
      const km = this.distanceKm(coords, [poi.lat, poi.lng]);
      if (!best || km < best.km) best = { poi, km };
    });
    return best;
  },
  nearestServices(coords) {
    if (!coords) return [];
    return Object.keys(SERVICE_TYPES).map((type) => {
      const best = this.nearestService(coords, type);
      return { type, poi: best ? best.poi : null, km: best ? best.km : null };
    });
  },
  serviceScore(coords) {
    if (!coords) return 0;
    const list = this.nearestServices(coords);
    const sum = list.reduce((acc, x) => acc + (x.km == null ? 0 : Math.max(0, 1 - x.km / this.MAX_KM)), 0);
    return Math.round((sum / list.length) * 100);
  },
  formatDistance(km) {
    if (km == null) return "";
    if (km < 1) return t("distance_m", { v: Math.round(km * 1000) });
    return t("distance_km", { v: (Math.round(km * 10) / 10).toLocaleString("en-US") });
  },
};

// الخدمات من Google Places لما يكون فيه Google Maps API key، ومن غيرها قايمة OSM المحلية
const GOOGLE_SERVICE_TYPES = {
  hospital: ["hospital", "doctor"],
  pharmacy: ["pharmacy"],
  school: ["school", "primary_school", "secondary_school"],
  university: ["university"],
  restaurant: ["restaurant", "cafe", "bar"],
  hotel: ["lodging"],
  park: ["park", "stadium"],
  market: ["supermarket", "shopping_mall"],
  worship: ["mosque", "church"],
  public: ["police", "fire_station", "post_office", "bank", "gas_station", "courthouse", "bus_station", "train_station"],
};

const ServiceData = {
  source: "local",
  _ready: null,
  isGoogle() {
    return typeof GeoMap !== "undefined" && GeoMap.engine() === "google";
  },
  load() {
    if (this._ready) return this._ready;
    this._ready = (async () => {
      try {
        if (!this.isGoogle()) return false;
        await GeoMap.loadGoogle();
        const { Place } = await google.maps.importLibrary("places");
        if (!Place || !Place.searchNearby) return false;
        const lang = Lang.get();
        const types = Object.keys(GOOGLE_SERVICE_TYPES);
        const found = await Promise.all(types.map(async (type) => {
          try {
            const { places } = await Place.searchNearby({
              fields: ["id", "displayName", "location"],
              includedTypes: GOOGLE_SERVICE_TYPES[type],
              maxResultCount: 20,
              language: lang,
              region: "eg",
              locationRestriction: { center: { lat: MAP_CENTER[0], lng: MAP_CENTER[1] }, radius: 15000 },
            });
            return [type, places || []];
          } catch (e) {
            return [type, []];
          }
        }));
        let added = 0;
        found.forEach(([type, places]) => {
          const pois = places.filter((p) => p && p.location).map((p, i) => {
            const name = p.displayName || serviceTypeName(type);
            return {
              id: `g_${type}_${p.id || i}`,
              type,
              name: { ar: name, en: name },
              lat: p.location.lat(),
              lng: p.location.lng(),
            };
          });
          if (!pois.length) return;
          const kept = SERVICE_POIS.filter((p) => p.type !== type);
          SERVICE_POIS.length = 0;
          SERVICE_POIS.push(...kept, ...pois);
          added += pois.length;
        });
        if (!added) return false;
        this.source = "google";
        return true;
      } catch (e) {
        return false;
      }
    })();
    return this._ready;
  },
};

const USER_AREAS = { ...CITIES, outside: { ar: "خارج بورسعيد", en: "Outside Port Said" } };

const TYPES = {
  apartment: { ar: "شقة", en: "Apartment" },
  villa:     { ar: "فيلا", en: "Villa" },
  duplex:    { ar: "دوبلكس", en: "Duplex" },
  chalet:    { ar: "شاليه", en: "Chalet" },
  office:    { ar: "مكتب", en: "Office" },
  land:      { ar: "أرض", en: "Land" },
};

// Real photos of Port Said & Port Fouad from Wikimedia Commons (free licenses).
// Attributes: caption (ar/en), photographer, license + license URL, and the Commons source page.
// Shared by data.js (listing images) and main.js (gallery credit + card badge).
const REAL_PHOTO_CREDITS = {
  "assets/listings/pf-aerial-01.jpg": {
    cap: { ar: "بورفؤاد من أعلى — الفيلات والأسقف الحمراء", en: "Port Fouad from above — villas and red roofs" },
    by: "Mia", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    page: "https://commons.wikimedia.org/wiki/File%3APort_Fouad%2C_Bird_eye_view.jpg",
  },
  "assets/listings/pf-aerial-02.jpg": {
    cap: { ar: "بيوت بورفؤاد ذات الأسقف الحمراء", en: "Port Fouad's red-roofed houses" },
    by: "Karim Essm", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    page: "https://commons.wikimedia.org/wiki/File%3APort_Fouad%2CEgypt.jpg",
  },
  "assets/listings/pf-villa-01.jpg": {
    cap: { ar: "فيلا بحديقة ونخيل في بورفؤاد", en: "Villa with a garden and palm in Port Fouad" },
    by: "Hatem Moushir", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    page: "https://commons.wikimedia.org/wiki/File%3APort_Fouad_%2C_photo_by_Hatem_Moushir_13.jpg",
  },
  "assets/listings/pf-villa-02.jpg": {
    cap: { ar: "فيلا قديمة بحديقة في بورفؤاد", en: "Old villa with a garden in Port Fouad" },
    by: "Hatem Moushir", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    page: "https://commons.wikimedia.org/wiki/File%3APort_Fouad_%2C_photo_by_Hatem_Moushir_10.jpg",
  },
  "assets/listings/pf-plot-01.jpg": {
    cap: { ar: "فيلا بجوار أرض فضاء في بورفؤاد", en: "Villa next to an open plot in Port Fouad" },
    by: "Hatem Moushir", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    page: "https://commons.wikimedia.org/wiki/File%3APort_Fouad_%2C_photo_by_Hatem_Moushir_9.jpg",
  },
  "assets/listings/pf-street-01.jpg": {
    cap: { ar: "شارع بمسجد في بورفؤاد", en: "Street with a mosque in Port Fouad" },
    by: "Hatem Moushir", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    page: "https://commons.wikimedia.org/wiki/File%3APort_Fouad_%2C_photo_by_Hatem_Moushir_11.jpg",
  },
  "assets/listings/pf-street-02.jpg": {
    cap: { ar: "شارع رئيسي في بورفؤاد", en: "Main street in Port Fouad" },
    by: "Hatem Moushir", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    page: "https://commons.wikimedia.org/wiki/File%3APort_Fouad_%2C_photo_by_Hatem_Moushir_14.jpg",
  },
  "assets/listings/pf-street-03.jpg": {
    cap: { ar: "طريق بورفؤاد بمحاذاة قناة السويس", en: "Port Fouad road along the Suez Canal" },
    by: "Hatem Moushir", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    page: "https://commons.wikimedia.org/wiki/File%3APort_Fouad_%2C_photo_by_Hatem_Moushir_4.jpg",
  },
  "assets/listings/pf-park-01.jpg": {
    cap: { ar: "ممشى الحديقة في بورفؤاد", en: "Park promenade in Port Fouad" },
    by: "Sasoabdou", license: "Public domain", licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
    page: "https://commons.wikimedia.org/wiki/File%3ASasportfouad.JPG",
  },
  "assets/listings/pf-buildings-01.jpg": {
    cap: { ar: "عمارات سكنية في بورفؤاد", en: "Apartment buildings in Port Fouad" },
    by: "Elagamytarek", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    page: "https://commons.wikimedia.org/wiki/File%3APort_Fouad_Buildings.JPG",
  },
  "assets/listings/pf-shore-01.jpg": {
    cap: { ar: "شاطئ بورفؤاد", en: "Port Fouad shore" },
    by: "Minamorcose", license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    page: "https://commons.wikimedia.org/wiki/File%3APort_Fouad_Shore.jpg",
  },
  "assets/listings/pf-canal-01.jpg": {
    cap: { ar: "مياه قناة السويس من بورفؤاد", en: "Suez Canal waters from Port Fouad" },
    by: "لا روسا", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    page: "https://commons.wikimedia.org/wiki/File%3APort_Fuad%2C_Suez_Canal_002.JPG",
  },
  "assets/listings/pf-canal-02.jpg": {
    cap: { ar: "المعدية على قناة السويس في بورفؤاد", en: "Ferry on the Suez Canal in Port Fouad" },
    by: "لا روسا", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    page: "https://commons.wikimedia.org/wiki/File%3APort_Fuad%2C_Suez_Canal_019.JPG",
  },
  "assets/listings/pf-corniche-01.jpg": {
    cap: { ar: "ممشى قناة السويس في بورفؤاد", en: "Suez Canal promenade in Port Fouad" },
    by: "لا روسا", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    page: "https://commons.wikimedia.org/wiki/File%3APort_Fuad%2C_Suez_Canal_001.JPG",
  },
  "assets/listings/pf-night-01.jpg": {
    cap: { ar: "مشهد ليلي على قناة السويس في بورفؤاد", en: "Night view on the Suez Canal in Port Fouad" },
    by: "Balou46", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    page: "https://commons.wikimedia.org/wiki/File%3AEG-Suezkanal-Port-Fuad.jpg",
  },
  "assets/listings/ps-villa-01.jpg": {
    cap: { ar: "فيلا عصرية بحديقة في بورسعيد", en: "Modern villa with a garden in Port Said" },
    by: "Hatem Moushir", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    page: "https://commons.wikimedia.org/wiki/File%3APort_Said_%2C_photo_by_Hatem_Moushir_3.jpg",
  },
  "assets/listings/ps-street-01.jpg": {
    cap: { ar: "وسط بورسعيد — شارع رئيسي", en: "Downtown Port Said — main street" },
    by: "Vyacheslav Argenberg", license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    page: "https://commons.wikimedia.org/wiki/File%3APort_Said%2C_Egypt.jpg",
  },
  "assets/listings/ps-street-02.jpg": {
    cap: { ar: "شارع في وسط بورسعيد", en: "Street in downtown Port Said" },
    by: "Vyacheslav Argenberg", license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    page: "https://commons.wikimedia.org/wiki/File%3APort_Said%2C_Egypt%2C_Downtown.jpg",
  },
  "assets/listings/ps-street-03.jpg": {
    cap: { ar: "شارع ببورسعيد", en: "Street in Port Said" },
    by: "Hatem Moushir", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    page: "https://commons.wikimedia.org/wiki/File%3APort_Said_by_Hatem_Moushir_1.jpg",
  },
  "assets/listings/ps-street-04.jpg": {
    cap: { ar: "عمارة سكنية ببورسعيد", en: "Residential building in Port Said" },
    by: "Hatem Moushir", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    page: "https://commons.wikimedia.org/wiki/File%3APort_Said_by_Hatem_Moushir_2.jpg",
  },
  "assets/listings/ps-street-05.jpg": {
    cap: { ar: "شارع بعمارات حديثة في بورسعيد", en: "Street with modern apartment blocks in Port Said" },
    by: "Hatem Moushir", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    page: "https://commons.wikimedia.org/wiki/File%3APort_Said_%2C_photo_by_Hatem_Moushir_10.jpg",
  },
  "assets/listings/ps-street-06.jpg": {
    cap: { ar: "ميدان بعمارات سكنية في بورسعيد", en: "Square with residential blocks in Port Said" },
    by: "Hatem Moushir", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    page: "https://commons.wikimedia.org/wiki/File%3APort_Said_%2C_photo_by_Hatem_Moushir_11.jpg",
  },
  "assets/listings/ps-street-07.jpg": {
    cap: { ar: "شارع سكني في بورسعيد", en: "Residential street in Port Said" },
    by: "Hatem Moushir", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    page: "https://commons.wikimedia.org/wiki/File%3APort_Said_%2C_photo_by_Hatem_Moushir_12.jpg",
  },
  "assets/listings/ps-street-08.jpg": {
    cap: { ar: "شارع تجاري سكني في بورسعيد", en: "Commercial and residential street in Port Said" },
    by: "Hatem Moushir", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    page: "https://commons.wikimedia.org/wiki/File%3APort_Said_%2C_photo_by_Hatem_Moushir_25.jpg",
  },
  "assets/listings/ps-street-09.jpg": {
    cap: { ar: "شارع بنخيل وعمارات في بورسعيد", en: "Palm-lined street with apartment blocks in Port Said" },
    by: "Hatem Moushir", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    page: "https://commons.wikimedia.org/wiki/File%3APort_Said_%2C_photo_by_Hatem_Moushir_29.jpg",
  },
  "assets/listings/ps-street-10.jpg": {
    cap: { ar: "شارع سكني قديم في بورسعيد", en: "Old residential street in Port Said" },
    by: "Hatem Moushir", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    page: "https://commons.wikimedia.org/wiki/File%3APort_Said_%2C_photo_by_Hatem_Moushir_32.jpg",
  },
  "assets/listings/ps-manakh-01.jpg": {
    cap: { ar: "عمارات حي المناخ", en: "Apartment blocks in Al Manakh" },
    by: "Elagamytarek", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    page: "https://commons.wikimedia.org/wiki/File%3AClear_View_For_Al_Manakh_Zone_Area_Buildings_In_Port_Said.JPG",
  },
  "assets/listings/ps-manakh-02.jpg": {
    cap: { ar: "شارع حي المناخ", en: "Al Manakh street" },
    by: "Elagamytarek", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    page: "https://commons.wikimedia.org/wiki/File%3AAl_Manakh_Zone_Port_Said.JPG",
  },
  "assets/listings/ps-manakh-03.jpg": {
    cap: { ar: "عمارات حي المناخ وقت الغروب", en: "Al Manakh buildings at dusk" },
    by: "Elagamytarek", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    page: "https://commons.wikimedia.org/wiki/File%3AAl_Manakh_Zone_Area_Buildings_In_Port_Said.JPG",
  },
  "assets/listings/ps-manakh-04.jpg": {
    cap: { ar: "حي المناخ ليلاً", en: "Al Manakh at night" },
    by: "Elagamytarek", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    page: "https://commons.wikimedia.org/wiki/File%3AAl_Manakh_Zone_Area_Ninth_In_Port_Said_At_Night.JPG",
  },
  "assets/listings/ps-coastal-01.jpg": {
    cap: { ar: "عمارات سكنية ببورسعيد", en: "Residential buildings in Port Said" },
    by: "Elagamytarek", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    page: "https://commons.wikimedia.org/wiki/File%3ACoastal_camps_Towers_In_Port_Said.JPG",
  },
  "assets/listings/ps-heritage-01.jpg": {
    cap: { ar: "عمارات شارع الثلاثيني", en: "El Thalateeny Street buildings" },
    by: "Haytham ewila", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    page: "https://commons.wikimedia.org/wiki/File%3A%D8%B9%D9%85%D8%A7%D8%B1%D8%A7%D8%AA_%D8%A8%D9%88%D8%B1%D8%B3%D8%B9%D9%8A%D8%AF_-_%D8%B4%D8%A7%D8%B1%D8%B9_%D8%A7%D9%84%D8%AB%D9%84%D8%A7%D8%AB%D9%8A%D9%86%D9%89_%D9%85%D9%86_%D8%A3%D9%85%D8%A7%D9%85_%D8%A7%D9%84%D9%83%D9%86%D9%8A%D8%B3%D8%A9_%D8%A7%D9%84%D9%8A%D9%88%D9%86%D8%A7%D9%86%D9%8A%D8%A9.jpg",
  },
  "assets/listings/ps-heritage-02.jpg": {
    cap: { ar: "عمارة بشارع أوجيني وشربين", en: "Building on Eugenie and Sherbin streets" },
    by: "Haytham ewila", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    page: "https://commons.wikimedia.org/wiki/File%3A%D8%B9%D9%85%D8%A7%D8%B1%D8%A7%D8%AA_%D8%A8%D9%88%D8%B1%D8%B3%D8%B9%D9%8A%D8%AF_-_%D8%B4%D8%A7%D8%B1%D8%B9_%D8%A3%D9%88%D8%AC%D9%8A%D9%86%D9%89_%D9%88%D8%B4%D8%B1%D8%A8%D9%8A%D9%86.jpg",
  },
  "assets/listings/ps-heritage-03.jpg": {
    cap: { ar: "بيت قديم بطابع مميز في بورسعيد", en: "A unique old house in Port Said" },
    by: "TheEgyptian at English Wikipedia", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    page: "https://commons.wikimedia.org/wiki/File%3AA_unique_house_of_Port_Said.JPG",
  },
  "assets/listings/ps-corniche-01.jpg": {
    cap: { ar: "عمارات على كورنيش بورسعيد", en: "Buildings on the Port Said Corniche" },
    by: "patano", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    page: "https://commons.wikimedia.org/wiki/File%3ALe_costruzioni_sul_lungomare_-_panoramio.jpg",
  },
  "assets/listings/ps-sea-view-01.jpg": {
    cap: { ar: "عمارات على شاطئ بورسعيد", en: "Apartment blocks along Port Said beach" },
    by: "لا روسا", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    page: "https://commons.wikimedia.org/wiki/File%3APort_Said_100_(4).jpg",
  },
  "assets/listings/ps-residential-01.jpg": {
    cap: { ar: "عمارة سكنية بجانب حديقة", en: "Apartment building next to a park" },
    by: "Hatem Moushir", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    page: "https://commons.wikimedia.org/wiki/File%3APort_Said_%2C_photo_by_Hatem_Moushir_35.jpg",
  },
  "assets/listings/ps-residential-02.jpg": {
    cap: { ar: "كورنيش بورسعيد", en: "Port Said Corniche" },
    by: "Hatem Moushir", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    page: "https://commons.wikimedia.org/wiki/File%3APort_Said_%2C_photo_by_Hatem_Moushir_33.jpg",
  },
  "assets/listings/ps-beach-apts-01.jpg": {
    cap: { ar: "عمارات على الشاطئ", en: "Beachfront apartment blocks" },
    by: "لا روسا", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    page: "https://commons.wikimedia.org/wiki/File%3APortSaid_091.JPG",
  },
  "assets/listings/ps-beach-apts-02.jpg": {
    cap: { ar: "عمارات الشاطئ في بورسعيد", en: "Port Said beachfront blocks" },
    by: "لا روسا", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    page: "https://commons.wikimedia.org/wiki/File%3APortSaid_097.JPG",
  },
  "assets/listings/ps-beach-apts-03.jpg": {
    cap: { ar: "عمارات مطلة على البحر", en: "Sea-facing apartment blocks" },
    by: "لا روسا", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    page: "https://commons.wikimedia.org/wiki/File%3APortSaid_098.JPG",
  },
  "assets/listings/ps-beach-apts-04.jpg": {
    cap: { ar: "عمارات سكنية على الشاطئ", en: "Residential blocks on the beach" },
    by: "لا روسا", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    page: "https://commons.wikimedia.org/wiki/File%3APortSaid_101.JPG",
  },
  "assets/listings/ps-beach-apts-05.jpg": {
    cap: { ar: "كورنيش الشاطئ", en: "Beachfront corniche" },
    by: "لا روسا", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    page: "https://commons.wikimedia.org/wiki/File%3APortSaid_102.JPG",
  },
  "assets/listings/ps-beach-apts-06.jpg": {
    cap: { ar: "عمارات الشاطئ", en: "Beachfront buildings" },
    by: "لا روسا", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    page: "https://commons.wikimedia.org/wiki/File%3APortSaid_103.JPG",
  },
  "assets/listings/ps-classic-01.jpg": {
    cap: { ar: "مبنى كلاسيكي في بورسعيد", en: "Classic building in Port Said" },
    by: "Hatem Moushir", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    page: "https://commons.wikimedia.org/wiki/File%3APorsaid_%2C_photo_by_Hatem_Moushir_12.jpg",
  },
  "assets/listings/ps-beach-01.jpg": {
    cap: { ar: "شاطئ بورسعيد", en: "Beach at Port Said" },
    by: "Thesixthscallywag", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    page: "https://commons.wikimedia.org/wiki/File%3ABeach_at_Port_Said.jpg",
  },
  "assets/listings/ps-beach-02.jpg": {
    cap: { ar: "شمسية وكراسي على شاطئ بورسعيد", en: "Umbrella and chairs on Port Said beach" },
    by: "Hatem Moushir", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    page: "https://commons.wikimedia.org/wiki/File%3ABeach_of_Port_Said_by_Hatem_Moushir_2.jpg",
  },
  "assets/listings/ps-beach-03.jpg": {
    cap: { ar: "جلسات على شاطئ بورسعيد", en: "Seating canopies on Port Said beach" },
    by: "Hatem Moushir", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    page: "https://commons.wikimedia.org/wiki/File%3ABeach_of_Port_Said_by_Hatem_Moushir_3.jpg",
  },
  "assets/listings/ps-beach-04.jpg": {
    cap: { ar: "شاطئ بورسعيد", en: "Port Said beach" },
    by: "Hatem Moushir", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    page: "https://commons.wikimedia.org/wiki/File%3ABeach_of_Port_Said_by_Hatem_Moushir_7.jpg",
  },
  "assets/listings/ps-beach-05.jpg": {
    cap: { ar: "مظلات الشاطئ في بورسعيد", en: "Beach canopies in Port Said" },
    by: "Hatem Moushir", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    page: "https://commons.wikimedia.org/wiki/File%3ABeach_of_Port_Said_by_Hatem_Moushir_9.jpg",
  },
  "assets/listings/ps-beach-06.jpg": {
    cap: { ar: "كراسي على رمال الشاطئ", en: "Chairs on the beach sand" },
    by: "Hatem Moushir", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    page: "https://commons.wikimedia.org/wiki/File%3ABeach_of_Port_Said_by_Hatem_Moushir_8.jpg",
  },
  "assets/listings/ps-beach-07.jpg": {
    cap: { ar: "مظلات شاطئ بورسعيد", en: "Port Said beach canopies" },
    by: "Hatem Moushir", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    page: "https://commons.wikimedia.org/wiki/File%3ABeach_of_Port_Said_by_Hatem_Moushir_11.jpg",
  },
  "assets/listings/ps-beach-08.jpg": {
    cap: { ar: "مظلات ملونة على الشاطئ", en: "Colourful canopies on the beach" },
    by: "Hatem Moushir", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    page: "https://commons.wikimedia.org/wiki/File%3ABeach_of_Port_Said_by_Hatem_Moushir_5.jpg",
  },
  "assets/listings/ps-land-01.jpg": {
    cap: { ar: "أرض فضاء بقرب الشاطئ", en: "Open land near the beach" },
    by: "لا روسا", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    page: "https://commons.wikimedia.org/wiki/File%3APortSaid_036.JPG",
  },
  "assets/listings/ps-land-02.jpg": {
    cap: { ar: "أرض فضاء بنخيل قرب الشاطئ", en: "Open land with palms near the beach" },
    by: "لا روسا", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    page: "https://commons.wikimedia.org/wiki/File%3APortSaid_001.JPG",
  },
  "assets/listings/ps-land-03.jpg": {
    cap: { ar: "أرض فضاء على الشاطئ", en: "Open plot by the shore" },
    by: "لا روسا", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    page: "https://commons.wikimedia.org/wiki/File%3APortSaid_029.JPG",
  },
  "assets/listings/ps-land-04.jpg": {
    cap: { ar: "أرض فضاء بجوار طريق الشاطئ", en: "Open land next to the beach road" },
    by: "لا روسا", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    page: "https://commons.wikimedia.org/wiki/File%3APortSaid_030.JPG",
  },
  "assets/listings/ps-land-05.jpg": {
    cap: { ar: "أرض فضاء مقابل العمارات", en: "Open land facing apartment blocks" },
    by: "لا روسا", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    page: "https://commons.wikimedia.org/wiki/File%3APortSaid_132.JPG",
  },
  "assets/listings/ps-land-06.jpg": {
    cap: { ar: "أرض فضاء بجوار مبنى", en: "Open plot next to a building" },
    by: "لا روسا", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    page: "https://commons.wikimedia.org/wiki/File%3APortSaid_112.JPG",
  },
  "assets/listings/ps-land-07.jpg": {
    cap: { ar: "موقع بناء في بورسعيد", en: "Construction site in Port Said" },
    by: "لا روسا", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    page: "https://commons.wikimedia.org/wiki/File%3APortSaid_115.JPG",
  },
  "assets/listings/ps-land-08.jpg": {
    cap: { ar: "مبانٍ على أرض رملية", en: "Buildings on sandy ground" },
    by: "لا روسا", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    page: "https://commons.wikimedia.org/wiki/File%3APortSaid_113.JPG",
  },
  "assets/listings/ps-office-01.jpg": {
    cap: { ar: "مبنى تجاري حديث في بورسعيد", en: "Modern commercial building in Port Said" },
    by: "Hatem Moushir", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    page: "https://commons.wikimedia.org/wiki/File%3APort_Said_%2C_photo_by_Hatem_Moushir_13.jpg",
  },
  "assets/listings/ps-office-02.jpg": {
    cap: { ar: "مبنى تجاري حديث — زاوية أخرى", en: "Modern commercial building — another angle" },
    by: "Hatem Moushir", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    page: "https://commons.wikimedia.org/wiki/File%3APort_Said_%2C_photo_by_Hatem_Moushir_14.jpg",
  },
  "assets/listings/ps-office-03.jpg": {
    cap: { ar: "مبنى إداري حديث في بورسعيد", en: "Modern administrative building in Port Said" },
    by: "Hatem Moushir", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    page: "https://commons.wikimedia.org/wiki/File%3APort_Said_%2C_photo_by_Hatem_Moushir_1.jpg",
  },
  "assets/listings/ps-office-04.jpg": {
    cap: { ar: "مبنى ببهو أعمدة في وسط البلد", en: "Arcade building downtown" },
    by: "Hatem Moushir", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    page: "https://commons.wikimedia.org/wiki/File%3AViews_from_Port_Said_by_Hatem_Moushir_11.jpg",
  },
  "assets/listings/ps-office-05.jpg": {
    cap: { ar: "شارع تجاري في وسط بورسعيد", en: "Commercial street in downtown Port Said" },
    by: "Hatem Moushir", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    page: "https://commons.wikimedia.org/wiki/File%3AViews_from_Port_Said_by_Hatem_Moushir_12.jpg",
  },
  "assets/listings/ps-office-06.jpg": {
    cap: { ar: "شارع تجاري بوسط بورسعيد", en: "Commercial street in downtown Port Said" },
    by: "Hatem Moushir", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    page: "https://commons.wikimedia.org/wiki/File%3AViews_from_Port_Said_by_Hatem_Moushir_13.jpg",
  },
  "assets/listings/ps-office-07.jpg": {
    cap: { ar: "سوق مغطى في بورسعيد", en: "Covered market in Port Said" },
    by: "Hatem Moushir", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    page: "https://commons.wikimedia.org/wiki/File%3APorsaid_%2C_photo_by_Hatem_Moushir_7.jpg",
  },
  "assets/listings/ps-office-08.jpg": {
    cap: { ar: "ميدان تجاري في بورسعيد", en: "Commercial square in Port Said" },
    by: "Hatem Moushir", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    page: "https://commons.wikimedia.org/wiki/File%3APorsaid_%2C_photo_by_Hatem_Moushir_9.jpg",
  },
  "assets/listings/ps-office-09.jpg": {
    cap: { ar: "ميدان تجاري بعمارات", en: "Commercial square with buildings" },
    by: "Hatem Moushir", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    page: "https://commons.wikimedia.org/wiki/File%3APorsaid_%2C_photo_by_Hatem_Moushir_10.jpg",
  },
  "assets/listings/ps-sca-01.jpg": {
    cap: { ar: "مبنى هيئة قناة السويس ببورسعيد", en: "Suez Canal Authority building in Port Said" },
    by: "Vyacheslav Argenberg", license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    page: "https://commons.wikimedia.org/wiki/File:Port_Said,_Egypt,_Suez_Canal_Authority.jpg",
  },
  "assets/listings/ps-sca-02.jpg": {
    cap: { ar: "مبنى هيئة قناة السويس ونخيل", en: "Suez Canal Authority building and palm" },
    by: "Vyacheslav Argenberg", license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    page: "https://commons.wikimedia.org/wiki/File:Port_Said,_Egypt,_Suez_Canal_Authority_(SCA).jpg",
  },
  "assets/listings/ps-sca-03.jpg": {
    cap: { ar: "مبنى هيئة قناة السويس من الماء", en: "Suez Canal Authority building from the water" },
    by: "Abdelrhman 1990", license: "CC BY 3.0", licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
    page: "https://commons.wikimedia.org/wiki/File:Building_of_Suez_Canal_Authority.jpg",
  },
};

const listingPhoto = (file) => `assets/listings/${file}`;

// Real-photo pools (Port Said & Port Fouad, Wikimedia Commons) per listing category.
const PHOTO_POOLS = {
  psApartment: [
    "ps-street-01.jpg", "ps-street-02.jpg", "ps-street-03.jpg", "ps-street-04.jpg",
    "ps-street-05.jpg", "ps-street-06.jpg", "ps-street-07.jpg", "ps-street-08.jpg",
    "ps-street-09.jpg", "ps-street-10.jpg", "ps-manakh-01.jpg", "ps-manakh-02.jpg",
    "ps-manakh-03.jpg", "ps-manakh-04.jpg", "ps-coastal-01.jpg", "ps-heritage-01.jpg",
    "ps-heritage-02.jpg", "ps-heritage-03.jpg", "ps-corniche-01.jpg", "ps-sea-view-01.jpg",
    "ps-residential-01.jpg", "ps-residential-02.jpg", "ps-classic-01.jpg",
    "ps-beach-apts-01.jpg", "ps-beach-apts-02.jpg", "ps-beach-apts-03.jpg",
    "ps-beach-apts-04.jpg", "ps-beach-apts-05.jpg", "ps-beach-apts-06.jpg",
  ],
  psVilla: [
    "ps-villa-01.jpg", "ps-residential-01.jpg", "ps-street-09.jpg",
    "ps-coastal-01.jpg", "ps-heritage-03.jpg", "ps-beach-apts-02.jpg",
  ],
  pfVilla: [
    "pf-villa-01.jpg", "pf-villa-02.jpg", "pf-aerial-01.jpg",
    "pf-aerial-02.jpg", "pf-plot-01.jpg", "pf-park-01.jpg",
  ],
  pfApartment: [
    "pf-buildings-01.jpg", "pf-street-01.jpg", "pf-street-02.jpg", "pf-street-03.jpg",
    "pf-corniche-01.jpg", "pf-night-01.jpg", "pf-canal-01.jpg",
  ],
  beach: [
    "ps-beach-01.jpg", "ps-beach-02.jpg", "ps-beach-03.jpg", "ps-beach-04.jpg",
    "ps-beach-05.jpg", "ps-beach-06.jpg", "ps-beach-07.jpg", "ps-beach-08.jpg",
  ],
  pfBeach: ["ps-beach-02.jpg", "ps-beach-03.jpg", "pf-shore-01.jpg", "pf-corniche-01.jpg", "pf-canal-02.jpg"],
  land: [
    "ps-land-01.jpg", "ps-land-02.jpg", "ps-land-03.jpg", "ps-land-04.jpg",
    "ps-land-05.jpg", "ps-land-06.jpg", "ps-land-07.jpg", "ps-land-08.jpg",
  ],
  office: [
    "ps-office-01.jpg", "ps-office-02.jpg", "ps-office-03.jpg", "ps-office-04.jpg",
    "ps-office-05.jpg", "ps-office-06.jpg", "ps-office-07.jpg", "ps-office-08.jpg",
    "ps-office-09.jpg", "ps-sca-01.jpg", "ps-sca-02.jpg", "ps-sca-03.jpg",
  ],
};

const SEED_LISTINGS = [
  {
    id: "s1", purpose: "sale", type: "villa", city: "portfouad", featured: true, verified: true,
    title: { ar: "فيلا مستقلة بحديقة في بورفؤاد", en: "Standalone villa with garden in Port Fouad" },
    address: { ar: "بورفؤاد، الحي الثاني", en: "Port Fouad, 2nd District" },
    price: 9500000, size: 380, beds: 5, baths: 4, yield: 6.0,
    lat: 31.2448, lng: 32.3248,
    images: [listingPhoto("pf-villa-01.jpg"), listingPhoto("pf-villa-02.jpg"), listingPhoto("pf-aerial-01.jpg")],
    desc: {
      ar: "فيلا مستقلة تشطيب سوبر لوكس، حديقة خاصة، دورين وروف، جراج، وقريبة من معدية بورفؤاد.",
      en: "Super-lux standalone villa with a private garden, two floors plus roof, garage, close to the Port Fouad ferry.",
    },
    owner: "أحمد سمير", phone: "01000000001", createdAt: "2026-11-10",
  },
  {
    id: "s2", purpose: "sale", type: "apartment", city: "east", featured: true, verified: true,
    title: { ar: "شقة 3 غرف بفيو على البحر", en: "3-bedroom sea-view apartment" },
    address: { ar: "حي الشرق، كورنيش بورسعيد", en: "East District, Port Said Corniche" },
    price: 3200000, size: 150, beds: 3, baths: 2, yield: 7.2,
    lat: 31.2662, lng: 32.3012,
    images: [listingPhoto("ps-sea-view-01.jpg"), listingPhoto("ps-beach-apts-01.jpg")],
    desc: {
      ar: "شقة دور سابع بأسانسير، تشطيب كامل، 3 غرف وريسبشن كبير وبلكونة على البحر مباشرة.",
      en: "Seventh-floor apartment with elevator, fully finished, 3 bedrooms, a large living room and a balcony right on the sea.",
    },
    owner: "منى خالد", phone: "01000000002", createdAt: "2026-11-14",
  },
  {
    id: "s3", purpose: "rent", type: "apartment", city: "arab", featured: true, verified: true,
    title: { ar: "شقة مفروشة في حي العرب", en: "Furnished apartment in Arab District" },
    address: { ar: "حي العرب، شارع محمد علي", en: "Arab District, Mohamed Ali St." },
    price: 9000, size: 120, beds: 2, baths: 1,
    lat: 31.2585, lng: 32.2978,
    images: [listingPhoto("ps-street-08.jpg"), listingPhoto("ps-heritage-01.jpg")],
    desc: {
      ar: "شقة مفروشة بالكامل بفرش مودرن، تكييفات في كل الغرف، قريبة من المواصلات والخدمات.",
      en: "Fully furnished in a modern style, A/C in every room, close to transport and services.",
    },
    owner: "كريم عادل", phone: "01000000003", createdAt: "2026-11-16",
  },
  {
    id: "s4", purpose: "sale", type: "duplex", city: "zohour", featured: true, verified: true,
    title: { ar: "دوبلكس بروف خاص في الزهور", en: "Duplex with private roof in Zohour" },
    address: { ar: "حي الزهور، قرب نادي المريخ", en: "Zohour District, near El Marikh Club" },
    price: 4100000, size: 240, beds: 4, baths: 3, yield: 6.6,
    lat: 31.2478, lng: 32.2792,
    images: [listingPhoto("ps-residential-01.jpg"), listingPhoto("ps-street-05.jpg")],
    desc: {
      ar: "دوبلكس 4 غرف بروف خاص 70 متر، تشطيب الترا سوبر لوكس، في عمارة حديثة بأمن.",
      en: "4-bedroom duplex with a 70 m² private roof, ultra-lux finishing, in a modern building with security.",
    },
    owner: "سارة محمود", phone: "01000000004", createdAt: "2026-11-08",
  },
  {
    id: "s5", purpose: "rent", type: "chalet", city: "portfouad", featured: true,
    title: { ar: "شاليه على البحر في بورفؤاد", en: "Beachfront chalet in Port Fouad" },
    address: { ar: "بورفؤاد، شاطئ بورفؤاد", en: "Port Fouad, Port Fouad Beach" },
    price: 18000, size: 90, beds: 2, baths: 1,
    lat: 31.2507, lng: 32.3222,
    images: [listingPhoto("ps-beach-02.jpg"), listingPhoto("pf-shore-01.jpg")],
    desc: {
      ar: "شاليه قدام البحر مباشرة، جاردن صغيرة، متاح للإيجار الشهري في الصيف.",
      en: "Right in front of the sea with a small garden, available for monthly summer rental.",
    },
    owner: "يوسف حسن", phone: "01000000005", createdAt: "2026-11-12",
  },
  {
    id: "s6", purpose: "rent", type: "office", city: "east", featured: true, verified: true,
    title: { ar: "مكتب إداري على شارع 23 يوليو", en: "Office on 23rd of July Street" },
    address: { ar: "حي الشرق، شارع 23 يوليو", en: "East District, 23rd of July St." },
    price: 20000, size: 140, beds: 0, baths: 2,
    lat: 31.2612, lng: 32.3068,
    images: [listingPhoto("ps-office-01.jpg")],
    desc: {
      ar: "مكتب إداري متشطب بالكامل، تكييف، 3 غرف وريسبشن، في منطقة تجارية حيوية.",
      en: "Fully finished office with A/C, 3 rooms and a reception, in a busy commercial area.",
    },
    owner: "شركة النخبة", phone: "01000000006", createdAt: "2026-11-05",
  },
  {
    id: "s7", purpose: "sale", type: "apartment", city: "manakh", featured: false, verified: true,
    title: { ar: "شقة لقطة في المناخ", en: "Great-value apartment in Manakh" },
    address: { ar: "حي المناخ، شارع الثلاثيني", en: "Manakh District, El Thalateeny St." },
    price: 1650000, size: 110, beds: 2, baths: 1, yield: 8.1,
    lat: 31.2528, lng: 32.2895,
    images: [listingPhoto("ps-manakh-01.jpg"), listingPhoto("ps-street-10.jpg")],
    desc: {
      ar: "شقة غرفتين وصالة، دور تالت، قريبة من المدارس والأسواق، مناسبة للاستثمار.",
      en: "2-bedroom apartment on the third floor, near schools and markets, good for investment.",
    },
    owner: "نهى إبراهيم", phone: "01000000007", createdAt: "2026-11-02",
  },
  {
    id: "s8", purpose: "sale", type: "land", city: "south", featured: false,
    title: { ar: "أرض مباني 400 متر في الجنوب", en: "400 m² building plot in South District" },
    address: { ar: "حي الجنوب، قرب الطريق الدائري", en: "South District, near the Ring Road" },
    price: 2400000, size: 400, beds: 0, baths: 0, yield: 9.0,
    lat: 31.2235, lng: 32.2940,
    images: [listingPhoto("ps-land-01.jpg")],
    desc: {
      ar: "أرض مباني مسجلة، تصلح لبناء عمارة سكنية، في منطقة بتتطور بسرعة.",
      en: "Registered building plot, suitable for a residential building, in a fast-growing area.",
    },
    owner: "محمد فؤاد", phone: "01000000008", createdAt: "2026-10-28",
  },
  {
    id: "s9", purpose: "rent", type: "villa", city: "dawahy", featured: false,
    title: { ar: "فيلا للإيجار في الضواحي", en: "Villa for rent in Dawahy" },
    address: { ar: "حي الضواحي، قرب ستاد بورسعيد", en: "Dawahy District, near Port Said Stadium" },
    price: 30000, size: 300, beds: 4, baths: 3,
    lat: 31.2405, lng: 32.2868,
    images: [listingPhoto("ps-villa-01.jpg"), listingPhoto("ps-street-09.jpg")],
    desc: {
      ar: "فيلا 4 غرف بجاردن، هادية ومناسبة للعائلات، قريبة من الخدمات.",
      en: "4-bedroom villa with a garden, quiet and family-friendly, close to services.",
    },
    owner: "هاني رشدي", phone: "01000000009", createdAt: "2026-11-15",
  },
];

(function addDemoListings() {
  let seed = 20261122;
  const rnd = () => {
    seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const int = (a, b) => a + Math.floor(rnd() * (b - a + 1));
  const pick = (arr) => arr[Math.floor(rnd() * arr.length)];
  const pickN = (arr, n) => { const c = [...arr]; const out = []; while (out.length < n && c.length) out.push(c.splice(Math.floor(rnd() * c.length), 1)[0]); return out; };
  const weighted = (obj) => { const total = Object.values(obj).reduce((a, b) => a + b, 0); let r = rnd() * total; for (const [k, w] of Object.entries(obj)) { r -= w; if (r <= 0) return k; } return Object.keys(obj)[0]; };
  const round = (v, step) => Math.round(v / step) * step;

  const usedPhotos = new Set();
  const takePhotos = (pool, n) => {
    const fresh = pool.filter((id) => !usedPhotos.has(id));
    const out = [];
    while (out.length < n && fresh.length) out.push(fresh.splice(Math.floor(rnd() * fresh.length), 1)[0]);
    while (out.length < n) out.push(pick(pool));
    out.forEach((id) => usedPhotos.add(id));
    return out;
  };
  const photos = (type, city) => {
    const fouad = city === "portfouad";
    const coverPool =
      type === "land" ? (fouad ? ["pf-plot-01.jpg", ...PHOTO_POOLS.land] : PHOTO_POOLS.land) :
      type === "office" ? PHOTO_POOLS.office :
      type === "chalet" ? (fouad ? PHOTO_POOLS.pfBeach : PHOTO_POOLS.beach) :
      type === "villa" || type === "duplex" ? (fouad ? PHOTO_POOLS.pfVilla : PHOTO_POOLS.psVilla) :
      (fouad ? PHOTO_POOLS.pfApartment : PHOTO_POOLS.psApartment);
    const galleryPool =
      type === "land" ? PHOTO_POOLS.land :
      type === "office" ? PHOTO_POOLS.office :
      type === "chalet" ? (fouad ? [...PHOTO_POOLS.pfBeach, ...PHOTO_POOLS.beach] : PHOTO_POOLS.beach) :
      fouad ? [...PHOTO_POOLS.pfVilla, ...PHOTO_POOLS.pfApartment] : PHOTO_POOLS.psApartment;
    const extras = type === "land" ? 1 : int(1, 2);
    return [...takePhotos(coverPool, 1), ...takePhotos(galleryPool, extras)].map(listingPhoto);
  };

  const AREA = {
    east:      { m2: 32000, sea: true,  spots: [["كورنيش بورسعيد", "Port Said Corniche"], ["شارع 23 يوليو", "23rd of July St."], ["شارع فلسطين", "Palestine St."], ["شارع صفية زغلول", "Safia Zaghloul St."], ["قرب ممشى ديليسبس", "near De Lesseps Walk"]] },
    portfouad: { m2: 30000, sea: true,  spots: [["الحي الأول", "1st District"], ["الحي الثاني", "2nd District"], ["الحي الثالث", "3rd District"], ["قرب المعدية", "near the ferry"], ["شاطئ بورفؤاد", "Port Fouad Beach"]] },
    arab:      { m2: 24000, sea: false, spots: [["شارع محمد علي", "Mohamed Ali St."], ["شارع الثلاثيني", "El Thalateeny St."], ["شارع كسرى", "Kesra St."], ["قرب سوق الحميدي", "near El Hamidy Market"]] },
    zohour:    { m2: 22000, sea: false, spots: [["قرب نادي المريخ", "near El Marikh Club"], ["مساكن الزهور", "Zohour Housing"], ["شارع عاطف السادات", "Atef El Sadat St."], ["قرب مول بورسعيد", "near Port Said Mall"]] },
    manakh:    { m2: 19000, sea: false, spots: [["شارع الثلاثيني", "El Thalateeny St."], ["شارع صلاح سالم", "Salah Salem St."], ["شارع عرابي", "Orabi St."], ["قرب سوق المناخ", "near Manakh Market"]] },
    dawahy:    { m2: 18000, sea: false, spots: [["قرب ستاد بورسعيد", "near Port Said Stadium"], ["عمارات الإسكان", "Housing Blocks"], ["منطقة الجولف", "Golf Area"], ["شارع النصر", "El Nasr St."]] },
    west:      { m2: 15000, sea: false, spots: [["شارع رمسيس", "Ramses St."], ["قرب ميدان المنشية", "near El Manshia Square"], ["شارع الأمين", "El Amin St."], ["قرب المنطقة الصناعية", "near the industrial zone"]] },
    south:     { m2: 14000, sea: false, spots: [["قرب الطريق الدائري", "near the Ring Road"], ["الإسكان الاجتماعي", "Social Housing"], ["قرب بحيرة المنزلة", "near Lake Manzala"], ["مدينة السلام", "El Salam City"]] },
  };
  const WHERE = {
    apartment: { east: 4, portfouad: 3, arab: 3, zohour: 3, manakh: 2, dawahy: 2, west: 1, south: 1 },
    villa:     { portfouad: 4, zohour: 2, dawahy: 2, south: 2, west: 1 },
    duplex:    { portfouad: 2, zohour: 3, east: 2, dawahy: 2, arab: 1 },
    chalet:    { portfouad: 5, east: 2 },
    office:    { east: 4, arab: 3, manakh: 2, zohour: 1 },
    land:      { south: 4, west: 3, dawahy: 2, portfouad: 1 },
  };

  const FINISH = [
    { ar: "سوبر لوكس", en: "super-lux", f: 1.12, w: 1.5 },
    { ar: "الترا سوبر لوكس", en: "ultra super-lux", f: 1.25, w: 0.7 },
    { ar: "لوكس", en: "lux", f: 1.0, w: 2 },
    { ar: "جيد جدًا", en: "very good", f: 0.9, w: 4 },
    { ar: "متوسط", en: "average", f: 0.82, w: 4.5 },
    { ar: "قديم ويحتاج تشطيب", en: "dated, needs finishing", f: 0.7, w: 2.3 },
  ];
  const pickFinish = () => { const total = FINISH.reduce((a, f) => a + f.w, 0); const r = rnd() * total; let acc = 0; for (const f of FINISH) { acc += f.w; if (r <= acc) return f; } return FINISH[0]; };

  const FLOORS = [["الأرضي", "ground"], ["الأول", "1st"], ["التاني", "2nd"], ["التالت", "3rd"], ["الرابع", "4th"], ["الخامس", "5th"], ["السادس", "6th"], ["السابع", "7th"], ["التامن", "8th"], ["التاسع", "9th"], ["العاشر", "10th"]];

  const FEATURES = {
    home: [["أسانسير", "an elevator"], ["جراج", "a garage"], ["أمن 24 ساعة", "24/7 security"], ["غاز طبيعي", "natural gas"], ["تكييفات", "A/C units"], ["بلكونة واسعة", "a large balcony"], ["قريبة من المدارس", "close to schools"], ["قريبة من المواصلات", "close to transport"], ["مطبخ مجهز", "a fitted kitchen"], ["عداد كهرباء خاص", "a private electricity meter"]],
    villa: [["حديقة خاصة", "a private garden"], ["حمام سباحة", "a swimming pool"], ["جراج لعربيتين", "a two-car garage"], ["روف", "a roof terrace"], ["غرفة مربية", "a maid's room"], ["أمن 24 ساعة", "24/7 security"], ["تدفئة مركزية", "central heating"]],
    chalet: [["قدام البحر مباشرة", "right on the beach"], ["جاردن صغيرة", "a small garden"], ["حمام سباحة مشترك", "a shared pool"], ["مفروش بالكامل", "fully furnished"], ["تكييفات", "A/C units"], ["أمن وبوابات", "gated security"]],
    office: [["تكييف مركزي", "central A/C"], ["أسانسير", "an elevator"], ["ريسبشن", "a reception area"], ["غرفة اجتماعات", "a meeting room"], ["إنترنت فايبر", "fiber internet"], ["جراج", "parking"], ["أمن", "security"]],
    land: [["مسجلة", "registered"], ["مرافق قريبة", "utilities nearby"], ["على شارعين", "on two streets"], ["تصلح لعمارة سكنية", "suitable for a residential building"], ["ترخيص مباني", "a building permit"]],
  };

  const OWNERS = ["محمد السيد", "أحمد عبد الرحمن", "محمود حسن", "مصطفى إبراهيم", "علي فتحي", "عمرو سعيد", "خالد نبيل", "طارق شوقي", "ياسر منصور", "هشام فاروق", "إسلام رضا", "شريف عزت", "وليد جمال", "أيمن صلاح", "حسام الدين", "رامي عاطف", "تامر سامي", "سامح وجدي", "ماجد يسري", "عادل زكي", "فاطمة علي", "مريم أحمد", "دينا مصطفى", "رانيا محمود", "هبة سمير", "نورا عادل", "إيمان حسين", "شيماء خالد", "آية طارق", "ريهام فؤاد", "منة الله شريف", "ياسمين رأفت", "عقارات القناة", "بورسعيد هومز", "الدلتا للتسويق العقاري", "مكتب الصفوة العقاري", "شركة النخبة", "المتحدة للاستثمار العقاري"];

  const PLAN = [
    ["apartment", "sale", 14], ["apartment", "rent", 10],
    ["villa", "sale", 3], ["villa", "rent", 1],
    ["duplex", "sale", 3], ["duplex", "rent", 1],
    ["chalet", "sale", 2], ["chalet", "rent", 2],
    ["office", "sale", 1], ["office", "rent", 2],
    ["land", "sale", 2],
  ];
  const TYPE_F = { apartment: 1, duplex: 1.05, villa: 1.1, chalet: 1.15, office: 1.3, land: 0.45 };
  const BASE_DAY = Date.UTC(2026, 10, 20);
  // حدود آمنة لكل حي: أي إحداثيات ديمو لازم تقع داخل الأرض وبعيدة عن خط الشاطئ
  const LIMIT = {
    east:      { minLat: 31.2598, maxLat: 31.2655, maxLng: 32.3075 },
    portfouad: { minLng: 32.3175, maxLng: 32.3232, maxLat: 31.2524 },
    arab:      { maxLng: 32.2975 },
  };
  // تصحيحات يدوية لإعلانات كانت إحداثياتها في المية أو على حافة الشاطئ
  const PIN_FIX = {
    g16: { lat: 31.2560, lng: 32.2940 }, // حي العرب
    g32: { lat: 31.2484, lng: 32.3220 }, // بورفؤاد - داخل الكتلة السكنية
    g38: { lat: 31.2500, lng: 32.3232 }, // بورفؤاد - بدل ما كانت في البحر
  };

  const ctxList = [];
  PLAN.forEach(([type, purpose, count]) => { for (let i = 0; i < count; i++) ctxList.push({ type, purpose }); });
  for (let i = ctxList.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [ctxList[i], ctxList[j]] = [ctxList[j], ctxList[i]]; }

  ctxList.forEach(({ type, purpose }, i) => {
    const city = weighted(WHERE[type]);
    const area = AREA[city];
    const [spotAr, spotEn] = pick(area.spots);
    const distAr = CITIES[city].ar;
    const distEn = CITIES[city].en;
    const finish = type === "land" ? null : pickFinish();
    const rent = purpose === "rent";
    const furnished = rent && type !== "office" && rnd() < (type === "chalet" ? 0.9 : 0.45);
    const seaView = area.sea && type !== "land" && type !== "office" && rnd() < 0.5;

    let size; let beds = 0; let baths = 0;
    if (type === "apartment") {
      size = round(int(75, 220), 5);
      beds = size < 95 ? int(1, 2) : size < 130 ? 2 : size < 170 ? 3 : int(3, 4);
      baths = beds >= 3 ? int(2, 3) : int(1, 2);
    } else if (type === "villa") { size = round(int(250, 550), 10); beds = int(4, 6); baths = int(3, 5); }
    else if (type === "duplex") { size = round(int(180, 340), 10); beds = int(3, 5); baths = int(2, 4); }
    else if (type === "chalet") { size = round(int(60, 140), 5); beds = int(1, 3); baths = beds > 1 ? 2 : 1; }
    else if (type === "office") { size = round(int(50, 250), 5); baths = size > 150 ? int(2, 3) : int(1, 2); }
    else { size = round(int(150, 1200), 25); }

    const m2 = area.m2 * TYPE_F[type] * (finish ? finish.f : 1) * (seaView ? 1.12 : 1) * (0.9 + rnd() * 0.2);
    const salePrice = m2 * size;
    let price;
    if (rent) {
      const factor = type === "chalet" ? 0.0055 : type === "office" ? 0.0042 : 0.0034;
      price = round(salePrice * factor * (furnished ? 1.25 : 1), 500);
    } else {
      price = round(salePrice, salePrice > 5e6 ? 50000 : 10000);
    }
    const yieldPct = rent ? undefined : Math.round((type === "land" ? 7 + rnd() * 4 : 5.5 + rnd() * 4) * 10) / 10;

    const floor = type === "apartment" || type === "office" ? FLOORS[int(type === "office" ? 1 : 0, 10)] : null;
    const featPool = type === "villa" || type === "duplex" ? [...FEATURES.villa, ...FEATURES.home] : FEATURES[type === "apartment" ? "home" : type];
    const feats = pickN(featPool, int(2, 4));
    const fAr = feats.map((f) => f[0]).join("، ");
    const fEn = feats.map((f) => f[1]).join(", ");

    const roomsAr = (n) => (n === 1 ? "غرفة" : n === 2 ? "غرفتين" : `${n} غرف`);
    const bathsAr = (n) => (n === 1 ? "حمام" : n === 2 ? "حمامين" : `${n} حمامات`);
    const plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;
    const atAr = spotAr.startsWith("قرب") ? spotAr : `في ${spotAr}`;
    const atEn = spotEn.startsWith("near") ? spotEn : /St\.$/.test(spotEn) ? `on ${spotEn}` : `in ${spotEn}`;
    const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

    const T = {
      apartment: [
        () => ({ ar: `شقة ${roomsAr(beds)} ${finish.ar} في ${distAr}`, en: `${beds}-bedroom ${finish.en} apartment in ${distEn}` }),
        () => ({ ar: `شقة ${size} متر ${seaView ? "بفيو على البحر" : atAr}`, en: `${size} m² apartment ${seaView ? "with sea view" : atEn}` }),
        () => ({ ar: `${furnished ? "شقة مفروشة" : "شقة"} في الدور ${floor[0]} في ${distAr}`, en: `${furnished ? "Furnished apartment" : "Apartment"} on the ${floor[1]} floor in ${distEn}` }),
        () => ({ ar: `${rent ? "شقة للإيجار" : "شقة لقطة"} ${seaView ? "على البحر" : atAr}`, en: `${rent ? "Apartment for rent" : "Great-value apartment"} ${seaView ? "by the sea" : atEn}` }),
      ],
      villa: [
        () => ({ ar: `فيلا مستقلة ${size} متر في ${distAr}`, en: `${size} m² standalone villa in ${distEn}` }),
        () => ({ ar: `فيلا ${roomsAr(beds)} بحديقة خاصة`, en: `${beds}-bedroom villa with a private garden` }),
        () => ({ ar: `فيلا ${finish.ar} ${seaView ? "بفيو على البحر" : atAr}`, en: `${finish.en} villa ${seaView ? "with sea view" : atEn}` }),
      ],
      duplex: [
        () => ({ ar: `دوبلكس ${roomsAr(beds)} بروف خاص`, en: `${beds}-bedroom duplex with a private roof` }),
        () => ({ ar: `دوبلكس ${size} متر في ${distAr}`, en: `${size} m² duplex in ${distEn}` }),
        () => ({ ar: `دوبلكس ${finish.ar} ${seaView ? "بفيو على البحر" : atAr}`, en: `${finish.en} duplex ${seaView ? "with sea view" : atEn}` }),
      ],
      chalet: [
        () => ({ ar: `شاليه ${roomsAr(beds)} على البحر في ${distAr}`, en: `${beds}-bedroom beach chalet in ${distEn}` }),
        () => ({ ar: `شاليه ${furnished ? "مفروش " : ""}${size} متر ${atAr}`, en: `${furnished ? "Furnished " : ""}${size} m² chalet ${atEn}` }),
        () => ({ ar: `شاليه ${rent ? "للإيجار الصيفي" : "للبيع"} بفيو مفتوح`, en: `Chalet ${rent ? "for summer rental" : "for sale"} with an open view` }),
      ],
      office: [
        () => ({ ar: `مكتب إداري ${size} متر في ${distAr}`, en: `${size} m² office in ${distEn}` }),
        () => ({ ar: `مكتب ${finish.ar} ${atAr}`, en: `${finish.en} office ${atEn}` }),
        () => ({ ar: `مقر إداري في الدور ${floor[0]} في ${distAr}`, en: `Office space on the ${floor[1]} floor in ${distEn}` }),
      ],
      land: [
        () => ({ ar: `أرض مباني ${size} متر في ${distAr}`, en: `${size} m² building plot in ${distEn}` }),
        () => ({ ar: `قطعة أرض ${size} متر ${atAr}`, en: `${size} m² land plot ${atEn}` }),
      ],
    };
    const rawTitle = pick(T[type])();
    const title = { ar: rawTitle.ar, en: cap(rawTitle.en) };

    const D = {
      apartment: () => ({
        ar: `شقة ${size} متر، ${roomsAr(beds)} و${bathsAr(baths)}${floor ? `، الدور ${floor[0]}` : ""}، تشطيب ${finish.ar}${furnished ? "، مفروشة بالكامل" : ""}${seaView ? "، وفيو مباشر على البحر" : ""}. فيها ${fAr}.`,
        en: `${size} m² apartment, ${plural(beds, "bedroom")} and ${plural(baths, "bathroom")}${floor ? `, ${floor[1]} floor` : ""}, ${finish.en} finishing${furnished ? ", fully furnished" : ""}${seaView ? ", with a direct sea view" : ""}. Comes with ${fEn}.`,
      }),
      villa: () => ({
        ar: `فيلا ${size} متر، ${roomsAr(beds)} و${bathsAr(baths)}، تشطيب ${finish.ar}${seaView ? "، فيو على البحر" : ""}. فيها ${fAr}، في منطقة هادية ومناسبة للعائلات.`,
        en: `${size} m² villa with ${plural(beds, "bedroom")} and ${plural(baths, "bathroom")}, ${finish.en} finishing${seaView ? ", sea view" : ""}. Includes ${fEn}, in a quiet, family-friendly area.`,
      }),
      duplex: () => ({
        ar: `دوبلكس ${size} متر على دورين، ${roomsAr(beds)} و${bathsAr(baths)}، تشطيب ${finish.ar}. فيه ${fAr}.`,
        en: `${size} m² two-level duplex, ${plural(beds, "bedroom")} and ${plural(baths, "bathroom")}, ${finish.en} finishing. Includes ${fEn}.`,
      }),
      chalet: () => ({
        ar: `شاليه ${size} متر، ${roomsAr(beds)} و${bathsAr(baths)}، ${fAr}. ${rent ? "متاح للإيجار الشهري في الصيف." : "مناسب للمصيف أو الاستثمار."}`,
        en: `${size} m² chalet, ${plural(beds, "bedroom")} and ${plural(baths, "bathroom")}, ${fEn}. ${rent ? "Available for monthly summer rental." : "Great as a summer home or an investment."}`,
      }),
      office: () => ({
        ar: `مكتب ${size} متر، الدور ${floor[0]}، تشطيب ${finish.ar}، ${bathsAr(baths)}. فيه ${fAr}، في منطقة تجارية حيوية.`,
        en: `${size} m² office on the ${floor[1]} floor, ${finish.en} finishing, ${plural(baths, "bathroom")}. Includes ${fEn}, in a busy commercial area.`,
      }),
      land: () => ({
        ar: `أرض ${size} متر في ${distAr} (${spotAr})، ${fAr}. فرصة كويسة للبناء أو الاستثمار.`,
        en: `${size} m² plot in ${distEn} (${spotEn}), ${fEn}. A good opportunity to build or invest.`,
      }),
    };

    const [cLat, cLng] = CITY_CENTERS[city];
    const day = new Date(BASE_DAY - int(0, 120) * 864e5).toISOString().slice(0, 10);
    const lim = LIMIT[city] || {};
    const clamp = (v, lo, hi) => Math.min(Math.max(v, lo), hi);

    const listing = {
      id: `g${i + 1}`, purpose, type, city,
      featured: rnd() < 0.04,
      title,
      address: { ar: `${distAr}، ${spotAr}`, en: `${distEn}, ${spotEn}` },
      price, size, beds, baths,
      lat: Math.round(clamp(cLat + (rnd() - 0.5) * 0.009, lim.minLat ?? -90, lim.maxLat ?? 90) * 1e4) / 1e4,
      lng: Math.round(clamp(cLng + (rnd() - 0.5) * 0.011, lim.minLng ?? -180, lim.maxLng ?? 180) * 1e4) / 1e4,
      images: photos(type, city),
      desc: D[type](),
      owner: pick(OWNERS),
      phone: `010000${String(100 + i).padStart(5, "0")}`,
      createdAt: day,
    };
    if (PIN_FIX[listing.id]) Object.assign(listing, PIN_FIX[listing.id]);
    if (rnd() < 0.4) listing.verified = true;
    if (yieldPct !== undefined) listing.yield = yieldPct;
    SEED_LISTINGS.push(listing);
  });
})();

(function addPanoAndHistory() {
  let seed = 3601;
  const rnd = () => {
    seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const pick = (arr) => arr[Math.floor(rnd() * arr.length)];
  const P = (name) => `assets/360/${name}.jpg`;
  const PANOS = {
    apartment: ["lebombo", "small-empty-house", "kiara-interior", "lythwood-room", "hotel-room", "en-suite"],
    villa: ["lythwood-lounge", "entrance-hall", "wooden-lounge", "kiara-interior"],
    duplex: ["lythwood-lounge", "wooden-lounge", "lebombo", "lythwood-room"],
    chalet: ["relax-inn-seaview-suite", "hotel-room"],
    office: ["unfinished-office"],
  };
  const FIXED = { s1: "lythwood-lounge", s2: "relax-inn-seaview-suite", s3: "hotel-room", s4: "wooden-lounge", s5: "relax-inn-seaview-suite", s6: "unfinished-office", s7: "small-empty-house", s9: "entrance-hall" };
  const NOW = Date.now();
  const DAY = 864e5;
  // أسعار البيع/الإيجار بتتقرب لأقرب 100 جنيه للإيجار و10 آلاف/50 ألف للبيع
  const roundP = (v, purpose) => (purpose === "rent"
    ? Math.max(100, Math.round(v / 100) * 100)
    : Math.round(v / (v > 5e6 ? 50000 : 10000)) * (v > 5e6 ? 50000 : 10000));

  SEED_LISTINGS.forEach((l) => {
    if (FIXED[l.id]) l.pano = P(FIXED[l.id]);
    else if (PANOS[l.type] && rnd() < 0.45) l.pano = P(pick(PANOS[l.type]));

    const listed = new Date(`${l.createdAt}T10:00:00Z`).getTime();
    const ageDays = Math.max(0, Math.floor((NOW - listed) / DAY));
    const step = l.purpose === "rent" ? 100 : 10000;

    // حالة البيع: نسبة واقعية من إعلانات الديمو اتباعت خلال آخر أيام قليلة
    // (عشان نافذة الحذف التلقائي بعد 7 أيام تفضل منطقية في كل زيارة)
    if (typeof l.sold !== "boolean") {
      const chance = l.purpose === "rent" ? 0.1 : 0.22;
      l.sold = ageDays >= 8 && rnd() < chance;
    }
    let soldMs = null;
    if (l.sold) {
      soldMs = Math.max(listed + DAY, NOW - (1 + Math.floor(rnd() * 5)) * DAY);
      l.soldAt = new Date(soldMs).toISOString();
      const roll = rnd();
      const result = roll < 0.42 ? "same" : roll < 0.72 ? "higher" : "lower";
      let soldPrice = l.price;
      if (result === "higher") {
        soldPrice = roundP(l.price * (1.02 + rnd() * 0.06), l.purpose);
        if (soldPrice <= l.price) soldPrice = roundP(l.price + step, l.purpose);
        if (soldPrice <= l.price) soldPrice = l.price + step;
      } else if (result === "lower") {
        soldPrice = Math.max(step, roundP(l.price * (0.93 + rnd() * 0.05), l.purpose));
        if (soldPrice >= l.price) soldPrice = Math.max(step, l.price - step);
        if (soldPrice >= l.price) soldPrice = Math.max(1, Math.floor(l.price / 2));
      }
      l.saleResult = result;
      l.soldPrice = soldPrice;
    } else {
      l.soldAt = null;
      l.saleResult = null;
      l.soldPrice = null;
    }

    // تاريخ السعر: كل عقار له اتجاه سعري خاص بيه (صاعد أو هابط) + تقلبات واقعية،
    // بيبدأ من سعر أول عرض وينتهي عند السعر الحالي للإعلان.
    const changes = Math.floor(rnd() * 5);
    if (!changes) {
      l.priceHistory = [{ price: l.price, at: new Date(listed).toISOString() }];
      return;
    }
    const trend = (rnd() - 0.5) * 0.085;
    const ratios = Array.from({ length: changes }, (_, k) => {
      let r = trend + (rnd() - 0.5) * 0.06;
      r = Math.max(-0.08, Math.min(0.08, r));
      if (Math.abs(r) < 0.012) r = (k % 2 ? -1 : 1) * 0.018;
      return r;
    });
    let cur = l.price;
    const back = [];
    for (let i = changes - 1; i >= 0; i--) {
      const r = ratios[i];
      let prev = roundP(cur / (1 + r), l.purpose);
      if (prev === cur) prev = cur + (r > 0 ? -1 : 1) * step;
      if (prev < step) prev = step;
      if (prev === cur) prev = cur + step;
      back.push(prev);
      cur = prev;
    }
    const seq = [...back].reverse().concat(l.price);
    const endLimit = Math.max(listed + DAY, (soldMs || NOW) - DAY);
    const spanStart = listed + DAY;
    const span = Math.max(60000, endLimit - spanStart);
    const times = Array.from({ length: changes }, (_, k) => spanStart + ((k + 0.15 + rnd() * 0.7) / changes) * span);
    l.priceHistory = seq.map((price, i) => ({
      price,
      at: new Date(i === 0 ? listed : times[i - 1]).toISOString(),
    }));
  });
})();
