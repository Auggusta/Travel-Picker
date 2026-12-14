const cities = [
  {
    id: "antalya", country: "Турция", city: "Анталья", climate: "hot", place: "sea", budget: "low",
    food: [{name:"Piyazci Ahmet", address:"Sinan Mah, 1250. Sk"},{name:"Balikci Halil", address:"Kaleici Marina"},{name:"Vanilla", address:"Hesapci Sk. No:33"},{name:"Arma", address:"Izmirli Ali Efendi Sk."},{name:"7 Mehmet", address:"Dumlupinar Bulvari"},{name:"Seraser", address:"Kaleici, Karanlik Sk."}],
    locations: [{name:"Ворота Адриана", address:"Hadrian's Gate"},{name:"Город Калеичи", address:"Kaleici"},{name:"Водопад Дюден", address:"Duden Waterfalls"},{name:"Башня Хыдырлык", address:"Hidirlik Tower"},{name:"Археологический м.", address:"Konyaalti Cad. No:1"},{name:"Гора Олимпос", address:"Olympos Teleferik"}],
    activities: [{name:"На лодке по бухтам", address:"Kaleici Marina"},{name:"Пляж Коньяалты", address:"Konyaalti Beach"},{name:"Пляж Лара", address:"Lara Beach"},{name:"Шопинг в ТЦ", address:"MarkAntalya AVM"},{name:"Аквапарк", address:"Kadriye Mah"},{name:"Ужин на море", address:"Kaleici Marina"}]
  },
  {
    id: "sharm", country: "Египет", city: "Шарм-эль-Шейх", climate: "hot", place: "sea", budget: "low",
    food: [{name:"Fares Seafood", address:"El Hadaba"},{name:"Sofra", address:"Naama Bay"},{name:"Hard Rock Cafe", address:"Naama Bay"},{name:"El Masrien", address:"Old Market"},{name:"Dananeer", address:"Old Market"},{name:"Pacha", address:"Naama Bay"}],
    locations: [{name:"Наама Бей", address:"Naama Bay"},{name:"Старый рынок", address:"Old Market"},{name:"Мечеть Аль-Сахаба", address:"El Hadaba"},{name:"Набережная", address:"Sharm El Maya"},{name:"Рас-Мохаммед", address:"Ras Mohammed"},{name:"Заповедник Набк", address:"Nabq"}],
    activities: [{name:"Дайвинг", address:"Ras Mohammed"},{name:"Снорклинг", address:"Naama Bay"},{name:"Квадроциклы", address:"Desert"},{name:"Яхта", address:"Sharm El Maya"},{name:"Пляж", address:"Nabq"},{name:"Рынок", address:"Old Market"}]
  },
  {
    id: "phuket", country: "Таиланд", city: "Пхукет", climate: "hot", place: "sea", budget: "mid",
    food: [{name:"Blue Elephant", address:"Phuket Town"},{name:"Mom Tri's", address:"Kata"},{name:"Kan Eang", address:"Chalong"},{name:"One Chun", address:"Phuket Town"},{name:"Banzaan", address:"Patong"},{name:"Raya", address:"Phuket Town"}],
    locations: [{name:"Пляж Патонг", address:"Patong"},{name:"Пляж Ката", address:"Kata"},{name:"Большой Будда", address:"Chalong"},{name:"Старый город", address:"Phuket Town"},{name:"Остров Джеймс Бонд", address:"Phang Nga"},{name:"Смотровая", address:"Promthep"}],
    activities: [{name:"Снорклинг", address:"Phi Phi"},{name:"Серфинг", address:"Kata"},{name:"Слоновье сафари", address:"Chalong"},{name:"Старый город", address:"Phuket Town"},{name:"Пляж", address:"Patong"},{name:"Массаж", address:"Patong"}]
  },
  {
    id: "nhatrang", country: "Вьетнам", city: "Нячанг", climate: "hot", place: "sea", budget: "mid",
    food: [{name:"Lanterns", address:"Nguyen Thien Thuat"},{name:"Lac Canh", address:"Nguyen Binh Khiem"},{name:"Ana Marina", address:"Vinh Truong"},{name:"Nha Trang Xua", address:"Nguyen Dinh Chieu"},{name:"Costa", address:"Tran Phu"},{name:"Sailing Club", address:"Tran Phu"}],
    locations: [{name:"Набережная", address:"Tran Phu"},{name:"Грязевая ванна", address:"Thap Ba"},{name:"Башни По Нагар", address:"Xom Bong"},{name:"Остров Хон Че", address:"Hon Che"},{name:"Кафедральный собор", address:"Nguyen Trai"},{name:"Пагода Лонг Сон", address:"23/10 Street"}],
    activities: [{name:"Дайвинг", address:"Hon Mun"},{name:"Острова", address:"Boat Trip"},{name:"Грязи", address:"Thap Ba"},{name:"Пляж", address:"Bai Dai"},{name:"Шопинг", address:"Night Market"},{name:"Спа", address:"Center"}]
  },
  {
    id: "maldives", country: "Мальдивы", city: "Мале", climate: "hot", place: "sea", budget: "high",
    food: [{name:"Symphony", address:"Hulhumale"},{name:"Seagull", address:"Male"},{name:"The Sea House", address:"Hulhumale"},{name:"Royal Garden", address:"Male"},{name:"Belle Amie", address:"Hulhumale"},{name:"Food Bank", address:"Male"}],
    locations: [{name:"Национальный музей", address:"Male"},{name:"Пятничная мечеть", address:"Male"},{name:"Парк Султана", address:"Male"},{name:"Искусственный пляж", address:"Male"},{name:"Рыбный рынок", address:"Male"},{name:"Остров Виллингили", address:"South Male Atoll"}],
    activities: [{name:"Дайвинг", address:"Maldives"},{name:"Снорклинг", address:"Maldives"},{name:"Рыбалка", address:"Maldives"},{name:"Спа", address:"Resort"},{name:"Вилла", address:"Resort"},{name:"Закат на лодке", address:"Dhoni"}]
  },
  {
    id: "mauritius", country: "Маврикий", city: "Порт-Луи", climate: "hot", place: "sea", budget: "high",
    food: [{name:"Le Château", address:"Domaine"},{name:"La Clef des Champs", address:"Pamplemousses"},{name:"Chez Tino", address:"Trou d'Eau Douce"},{name:"Le Pescatore", address:"Grand Baie"},{name:"Escale Creole", address:"Port Louis"},{name:"Le Capitaine", address:"Grand Baie"}],
    locations: [{name:"Ботанический сад", address:"Pamplemousses"},{name:"Пляж Флик-ан-Флак", address:"Flic en Flac"},{name:"Черная река", address:"Black River"},{name:"Остров Иль-о-Серф", address:"East Coast"},{name:"Порт-Луи", address:"Port Louis"},{name:"Водопад", address:"Chamarel"}],
    activities: [{name:"Пляж", address:"Flic en Flac"},{name:"Снорклинг", address:"Blue Bay"},{name:"Хайкинг", address:"Black River"},{name:"Яхта", address:"Grand Baie"},{name:"Дегустация", address:"Chamarel"},{name:"Спа", address:"Resort"}]
  },
  {
    id: "tashkent", country: "Узбекистан", city: "Ташкент", climate: "hot", place: "city", budget: "low",
    food: [{name:"Плов-центр", address:"Osiyo"},{name:"Чорсу", address:"Chorsu Bazaar"},{name:"Milliy Taomlar", address:"Amir Temur"},{name:"Caravan", address:"Mirabad"},{name:"Afsona", address:"Pushkin"},{name:"Jumanji", address:"Shota Rustaveli"}],
    locations: [{name:"Рынок Чорсу", address:"Chorsu"},{name:"Метро Космонавтов", address:"Metro"},{name:"Площадь Регистан", address:"Registan"},{name:"Хаст-Имам", address:"Hast Imam"},{name:"Телебашня", address:"Yunusabad"},{name:"Парк Амира Темура", address:"Amir Temur"}],
    activities: [{name:"Рынок", address:"Chorsu"},{name:"Метро-тур", address:"Metro"},{name:"Плов-мастер-класс", address:"Osiyo"},{name:"Прогулка", address:"Amir Temur"},{name:"Шопинг", address:"Samarqand Darvoza"},{name:"Театр", address:"Navoi"}]
  },
  {
    id: "yerevan", country: "Армения", city: "Ереван", climate: "hot", place: "city", budget: "low",
    food: [{name:"Taverna", address:"Saryan"},{name:"Lavash", address:"Tumanyan"},{name:"Pandok", address:"Saryan"},{name:"Dolmama", address:"Pushkin"},{name:"Sherep", address:"Amiryan"},{name:"Karas", address:"Northern Ave"}],
    locations: [{name:"Каскад", address:"Tamanyan"},{name:"Площадь Республики", address:"Republic Square"},{name:"Матенадаран", address:"Mesrop Mashtots"},{name:"Голубая мечеть", address:"Mashtots"},{name:"Вернисаж", address:"Aram"},{name:"Эребуни", address:"Erebuni"}],
    activities: [{name:"Вернисаж", address:"Aram"},{name:"Каскад", address:"Tamanyan"},{name:"Дегустация", address:"Ararat"},{name:"Прогулка", address:"Northern Ave"},{name:"Коньячный завод", address:"Ararat"},{name:"Матенадаран", address:"Mashtots"}]
  },
  {
    id: "tunis", country: "Тунис", city: "Хаммамет", climate: "hot", place: "city", budget: "mid",
    food: [{name:"Dar Zarrouk", address:"Hammamet"},{name:"Le Barberousse", address:"Hammamet"},{name:"La Terrasse", address:"Hammamet"},{name:"Chez Achour", address:"Hammamet"},{name:"Restaurant du Port", address:"Hammamet"},{name:"Pizza Romana", address:"Hammamet"}],
    locations: [{name:"Медина", address:"Hammamet"},{name:"Форт", address:"Hammamet"},{name:"Набережная", address:"Hammamet"},{name:"Пляж", address:"Hammamet"},{name:"Музей", address:"Hammamet"},{name:"Сиди-Бу-Саид", address:"Tunis"}],
    activities: [{name:"Пляж", address:"Hammamet"},{name:"Медина", address:"Hammamet"},{name:"Гольф", address:"Hammamet"},{name:"Рынок", address:"Hammamet"},{name:"Хаммам", address:"Hammamet"},{name:"Пиратский корабль", address:"Hammamet"}]
  },
  {
    id: "dubai", country: "ОАЭ", city: "Дубай", climate: "hot", place: "city", budget: "mid",
    food: [{name:"Pierchic", address:"Al Qasr"},{name:"Nobu", address:"Atlantis"},{name:"Zuma", address:"DIFC"},{name:"Ossiano", address:"Atlantis"},{name:"Ravi", address:"Satwa"},{name:"Al Ustad", address:"Karama"}],
    locations: [{name:"Бурдж-Халифа", address:"Downtown"},{name:"Дубай Молл", address:"Downtown"},{name:"Палм Джумейра", address:"Palm"},{name:"Дубай Марина", address:"Marina"},{name:"Старый город", address:"Bastakiya"},{name:"Пустыня", address:"Desert"}],
    activities: [{name:"Бурдж-Халифа", address:"Downtown"},{name:"Сафари", address:"Desert"},{name:"Пляж", address:"Jumeirah"},{name:"Шопинг", address:"Mall of Emirates"},{name:"Аквапарк", address:"Atlantis"},{name:"Яхта", address:"Marina"}]
  },
  {
    id: "singapore", country: "Сингапур", city: "Сингапур", climate: "hot", place: "city", budget: "high",
    food: [{name:"Lau Pa Sat", address:"Raffles Quay"},{name:"Maxwell", address:"Maxwell Road"},{name:"Chinatown Complex", address:"Smith Street"},{name:"Newton", address:"Newton Circus"},{name:"Jumbo", address:"Clarke Quay"},{name:"Tiong Bahru", address:"Tiong Bahru"}],
    locations: [{name:"Марина Бэй", address:"Marina Bay"},{name:"Сады у залива", address:"Marina Bay"},{name:"Мерлион", address:"Merlion Park"},{name:"Чайнатаун", address:"Chinatown"},{name:"Остров Сентоза", address:"Sentosa"},{name:"Аэропорт Чанги", address:"Changi"}],
    activities: [{name:"Сады у залива", address:"Marina Bay"},{name:"Сентоза", address:"Sentosa"},{name:"Колесо обозрения", address:"Marina Bay"},{name:"Хокер-тур", address:"Lau Pa Sat"},{name:"Шопинг", address:"Orchard Road"},{name:"Ночное сафари", address:"Mandai"}]
  },
  {
    id: "tokyo", country: "Япония", city: "Токио", climate: "hot", place: "city", budget: "high",
    food: [{name:"Sukiyabashi Jiro", address:"Ginza"},{name:"Ichiran", address:"Shibuya"},{name:"Tsukiji", address:"Tsukiji"},{name:"Omoide Yokocho", address:"Shinjuku"},{name:"Narisawa", address:"Minato"},{name:"Afuri", address:"Ebisu"}],
    locations: [{name:"Токийская башня", address:"Minato"},{name:"Синдзюку", address:"Shinjuku"},{name:"Сибуя", address:"Shibuya"},{name:"Императорский дворец", address:"Chiyoda"},{name:"Асакуса", address:"Taito"},{name:"Одайба", address:"Odaiba"}],
    activities: [{name:"Перекресток", address:"Shibuya"},{name:"Робот-шоу", address:"Shinjuku"},{name:"Диснейленд", address:"Urayasu"},{name:"Сакура", address:"Ueno"},{name:"Аниме", address:"Akihabara"},{name:"Суши", address:"Tsukiji"}]
  },
  {
    id: "dagestan", country: "Россия", city: "Махачкала", climate: "hot", place: "nature", budget: "low",
    food: [{name:"Чуду", address:"Махачкала"},{name:"Хинкальная", address:"Махачкала"},{name:"Кавказ", address:"Махачкала"},{name:"Рыбный рынок", address:"Махачкала"},{name:"Чайхана", address:"Махачкала"},{name:"Шашлычная", address:"Махачкала"}],
    locations: [{name:"Сулакский каньон", address:"Сулак"},{name:"Бархан Сарыкум", address:"Кумторкала"},{name:"Дербент", address:"Дербент"},{name:"Гамсутль", address:"Гуниб"},{name:"Водопад", address:"Хунзах"},{name:"Каспийск", address:"Каспийск"}],
    activities: [{name:"Каньон", address:"Сулак"},{name:"Бархан", address:"Сарыкум"},{name:"Дербент", address:"Дербент"},{name:"Дегустация", address:"Дербент"},{name:"Пляж", address:"Каспийск"},{name:"Хайкинг", address:"Гуниб"}]
  },
  {
    id: "tbilisi", country: "Грузия", city: "Тбилиси", climate: "hot", place: "nature", budget: "low",
    food: [{name:"Хачапури", address:"Тбилиси"},{name:"Шавис Нахшви", address:"Тбилиси"},{name:"Барбарестан", address:"Тбилиси"},{name:"Хинкали", address:"Тбилиси"},{name:"Кофейня", address:"Тбилиси"},{name:"Шашлык", address:"Тбилиси"}],
    locations: [{name:"Старый город", address:"Тбилиси"},{name:"Крепость Нарикала", address:"Тбилиси"},{name:"Серные бани", address:"Тбилиси"},{name:"Мтацминда", address:"Тбилиси"},{name:"Мост Мира", address:"Тбилиси"},{name:"Озеро Лиси", address:"Тбилиси"}],
    activities: [{name:"Старый город", address:"Тбилиси"},{name:"Канатка", address:"Тбилиси"},{name:"Серные бани", address:"Тбилиси"},{name:"Дегустация вина", address:"Тбилиси"},{name:"Рынок", address:"Тбилиси"},{name:"Прогулка", address:"Тбилиси"}]
  },
  {
    id: "bali", country: "Индонезия", city: "Бали", climate: "hot", place: "nature", budget: "mid",
    food: [{name:"Warung Babi Guling", address:"Ubud"},{name:"Locavore", address:"Ubud"},{name:"Jimbaran", address:"Jimbaran"},{name:"Potato Head", address:"Seminyak"},{name:"Warung Nasi", address:"Canggu"},{name:"Bebek Bengil", address:"Ubud"}],
    locations: [{name:"Рисовые террасы", address:"Tegallalang"},{name:"Храм Танах Лот", address:"Tanah Lot"},{name:"Вулкан Батур", address:"Kintamani"},{name:"Обезьяний лес", address:"Ubud"},{name:"Пляж", address:"Seminyak"},{name:"Водопад", address:"Tegenungan"}],
    activities: [{name:"Серфинг", address:"Canggu"},{name:"Йога", address:"Ubud"},{name:"Вулкан", address:"Batur"},{name:"Снорклинг", address:"Amed"},{name:"Рисовые террасы", address:"Tegallalang"},{name:"Спа", address:"Ubud"}]
  },
  {
    id: "srilanka", country: "Шри-Ланка", city: "Коломбо", climate: "hot", place: "nature", budget: "mid",
    food: [{name:"Ministry of Crab", address:"Colombo"},{name:"Nihonbashi", address:"Colombo"},{name:"Upali's", address:"Colombo"},{name:"The Lagoon", address:"Colombo"},{name:"Street Food", address:"Galle Face"},{name:"Seafood", address:"Mount Lavinia"}],
    locations: [{name:"Галле", address:"Galle"},{name:"Слоновий питомник", address:"Pinnawala"},{name:"Храм Зуба Будды", address:"Kandy"},{name:"Чайные плантации", address:"Nuwara Eliya"},{name:"Пляж", address:"Mirissa"},{name:"Коломбо", address:"Colombo"}],
    activities: [{name:"Сафари", address:"Yala"},{name:"Слоны", address:"Pinnawala"},{name:"Поезд", address:"Ella"},{name:"Серфинг", address:"Weligama"},{name:"Чай", address:"Nuwara Eliya"},{name:"Пляж", address:"Mirissa"}]
  },
  {
    id: "seychelles", country: "Сейшелы", city: "Виктория", climate: "hot", place: "nature", budget: "high",
    food: [{name:"Marie Antoinette", address:"Victoria"},{name:"La Plage", address:"Beau Vallon"},{name:"Baobab", address:"Beau Vallon"},{name:"The Boat House", address:"Beau Vallon"},{name:"Del Place", address:"Victoria"},{name:"Paris Cafe", address:"Victoria"}],
    locations: [{name:"Рынок Виктории", address:"Victoria"},{name:"Ботанический сад", address:"Victoria"},{name:"Пляж Бо Валлон", address:"Beau Vallon"},{name:"Морской заповедник", address:"Sainte Anne"},{name:"Черепаший остров", address:"Moyenne Island"},{name:"Водопад", address:"Mahe"}],
    activities: [{name:"Пляж", address:"Beau Vallon"},{name:"Снорклинг", address:"Marine Park"},{name:"Хайкинг", address:"Morne Seychellois"},{name:"Яхта", address:"Eden Island"},{name:"Рынок", address:"Victoria"},{name:"Спа", address:"Resort"}]
  },
  {
    id: "borabora", country: "Французская Полинезия", city: "Бора-Бора", climate: "hot", place: "nature", budget: "high",
    food: [{name:"Bloody Mary's", address:"Bora Bora"},{name:"La Villa Mahana", address:"Bora Bora"},{name:"Fare Hoa", address:"Bora Bora"},{name:"St. James", address:"Bora Bora"},{name:"Matira", address:"Matira"},{name:"Yacht Club", address:"Bora Bora"}],
    locations: [{name:"Гора Отеману", address:"Bora Bora"},{name:"Лагуна", address:"Bora Bora"},{name:"Пляж Матира", address:"Matira"},{name:"Коралловый сад", address:"Lagoon"},{name:"Смотровая", address:"Mount Popoti"},{name:"Деревня", address:"Vaitape"}],
    activities: [{name:"Снорклинг", address:"Lagoon"},{name:"Акулы", address:"Lagoon"},{name:"Хайкинг", address:"Otemanu"},{name:"Вилла", address:"Resort"},{name:"Каяк", address:"Lagoon"},{name:"Спа", address:"Resort"}]
  },
  {
    id: "sochi", country: "Россия", city: "Сочи", climate: "mild", place: "sea", budget: "low",
    food: [{name:"Баран-Рапан", address:"ул. Черноморская, 3"},{name:"Хачапури и Вино", address:"ул. Несебрская, 6"},{name:"Мама Фета", address:"ул. Навагинская, 9"},{name:"Ривьера", address:"ул. Егорова, 1"},{name:"Сыроварня", address:"Курортный проспект, 75"},{name:"Чайхона", address:"Морской переулок, 2"}],
    locations: [{name:"Олимпийский парк", address:"Адлер"},{name:"Роза Хутор", address:"Красная Поляна"},{name:"Дендрарий", address:"Курортный проспект, 74"},{name:"Морской порт", address:"ул. Войкова, 1"},{name:"Красная Поляна", address:"Красная Поляна"},{name:"Скайпарк", address:"Адлер"}],
    activities: [{name:"Пляж", address:"Ривьера"},{name:"Канатка", address:"Роза Хутор"},{name:"Аквапарк", address:"Адлер"},{name:"Прогулка на яхте", address:"Морской порт"},{name:"Горы", address:"Красная Поляна"},{name:"Сочи Парк", address:"Адлер"}]
  },
  {
    id: "kaliningrad", country: "Россия", city: "Калининград", climate: "mild", place: "sea", budget: "low",
    food: [{name:"Круассан-кафе", address:"ул. Черняховского, 15"},{name:"Хмель", address:"Ленинский проспект, 2"},{name:"Кенигсберг", address:"ул. Октябрьская, 2"},{name:"Рыбный рынок", address:"ул. Профессора Севастьянова"},{name:"Тарелка", address:"ул. Верхнеозерная, 1"},{name:"Пивоварня", address:"ул. Гагарина, 1"}],
    locations: [{name:"Куршская коса", address:"Зеленоградск"},{name:"Кафедральный собор", address:"о. Канта"},{name:"Рыбная деревня", address:"наб. Эпроновская"},{name:"Форт №5", address:"ул. Булатова"},{name:"Амалиенау", address:"район Амалиенау"},{name:"Зеленоградск", address:"Зеленоградск"}],
    activities: [{name:"Куршская коса", address:"Зеленоградск"},{name:"Море", address:"Зеленоградск"},{name:"Музей янтаря", address:"пл. Маршала Василевского"},{name:"Прогулка", address:"Рыбная деревня"},{name:"Дегустация", address:"Пивоварня"},{name:"Форт", address:"Форт №5"}]
  },
  {
    id: "batumi", country: "Грузия", city: "Батуми", climate: "mild", place: "sea", budget: "mid",
    food: [{name:"Хачапури", address:"Батуми"},{name:"Рыбный рынок", address:"Батуми"},{name:"Таверна", address:"Батуми"},{name:"Хинкали", address:"Батуми"},{name:"Кофейня", address:"Батуми"},{name:"Шашлык", address:"Батуми"}],
    locations: [{name:"Набережная", address:"Батуми"},{name:"Пляж", address:"Батуми"},{name:"Ботанический сад", address:"Мцване-Концхи"},{name:"Канатная дорога", address:"Батуми"},{name:"Старый город", address:"Батуми"},{name:"Площадь", address:"Батуми"}],
    activities: [{name:"Пляж", address:"Батуми"},{name:"Канатка", address:"Батуми"},{name:"Ботанический сад", address:"Мцване-Концхи"},{name:"Прогулка", address:"Набережная"},{name:"Рынок", address:"Батуми"},{name:"Дегустация", address:"Батуми"}]
  },
  {
    id: "lisbon", country: "Португалия", city: "Лиссабон", climate: "mild", place: "sea", budget: "mid",
    food: [{name:"Pasteis de Belem", address:"Belem"},{name:"Time Out Market", address:"Cais do Sodre"},{name:"Cervejaria Ramiro", address:"Intendente"},{name:"A Cevicheria", address:"Principe Real"},{name:"Taberna", address:"Alfama"},{name:"Sea Me", address:"Chiado"}],
    locations: [{name:"Башня Белен", address:"Belem"},{name:"Монастырь Жеронимуш", address:"Belem"},{name:"Замок Св. Георгия", address:"Alfama"},{name:"Площадь Коммерции", address:"Baixa"},{name:"Алфама", address:"Alfama"},{name:"Смотровая", address:"Santa Catarina"}],
    activities: [{name:"Трамвай 28", address:"Lisbon"},{name:"Прогулка", address:"Alfama"},{name:"Фаду", address:"Alfama"},{name:"Пляж", address:"Cascais"},{name:"Дегустация", address:"Time Out"},{name:"Круиз", address:"Tejo"}]
  },
  {
    id: "nice", country: "Франция", city: "Ницца", climate: "mild", place: "sea", budget: "high",
    food: [{name:"Le Chantecler", address:"Negresco"},{name:"La Merenda", address:"Rue Raoul Bosio"},{name:"Chez Pipo", address:"Rue Bavastro"},{name:"Fenocchio", address:"Place Rossetti"},{name:"Boccaccio", address:"Rue Massena"},{name:"Le Safari", address:"Cours Saleya"}],
    locations: [{name:"Английская набережная", address:"Promenade des Anglais"},{name:"Старый город", address:"Vieux Nice"},{name:"Замковый холм", address:"Colline du Château"},{name:"Площадь Массена", address:"Place Massena"},{name:"Монако", address:"Monaco"},{name:"Канны", address:"Cannes"}],
    activities: [{name:"Пляж", address:"Promenade"},{name:"Прогулка", address:"Vieux Nice"},{name:"Рынок", address:"Cours Saleya"},{name:"Монако", address:"Monaco"},{name:"Яхта", address:"Port"},{name:"Музей Матисса", address:"Cimiez"}]
  },
  {
    id: "monaco", country: "Монако", city: "Монте-Карло", climate: "mild", place: "sea", budget: "high",
    food: [{name:"Le Louis XV", address:"Hotel de Paris"},{name:"Joël Robuchon", address:"Metropole"},{name:"Blue Bay", address:"Monte Carlo Bay"},{name:"Castelroc", address:"Place du Palais"},{name:"Brasserie de Monaco", address:"Port Hercule"},{name:"Nikki Beach", address:"Fairmont"}],
    locations: [{name:"Казино Монте-Карло", address:"Place du Casino"},{name:"Княжеский дворец", address:"Place du Palais"},{name:"Порт Эркюль", address:"Port Hercule"},{name:"Океанографический музей", address:"Avenue Saint-Martin"},{name:"Японский сад", address:"Avenue Princesse Grace"},{name:"Пляж Ларвотто", address:"Larvotto"}],
    activities: [{name:"Казино", address:"Monte Carlo"},{name:"Формула-1", address:"Circuit"},{name:"Яхта", address:"Port Hercule"},{name:"Пляж", address:"Larvotto"},{name:"Шопинг", address:"Golden Square"},{name:"Смена караула", address:"Palace"}]
  },
  {
    id: "spb", country: "Россия", city: "Санкт-Петербург", climate: "mild", place: "city", budget: "low",
    food: [{name:"Пышечная", address:"Большая Конюшенная, 25"},{name:"Столовая №1", address:"Невский проспект, 44"},{name:"Марчеллис", address:"Невский проспект, 21"},{name:"Бахрома", address:"Набережная Мойки, 16"},{name:"Кофейня", address:"Невский проспект, 60"},{name:"Булочная", address:"Садовая, 30"}],
    locations: [{name:"Эрмитаж", address:"Дворцовая площадь, 2"},{name:"Петергоф", address:"Разводная, 2"},{name:"Спас на Крови", address:"Набережная Грибоедова, 2"},{name:"Исаакиевский собор", address:"Исаакиевская пл., 4"},{name:"Петропавловская крепость", address:"Петропавловская, 3"},{name:"Летний сад", address:"Летний сад"}],
    activities: [{name:"Развод мостов", address:"Набережная"},{name:"Прогулка на катере", address:"Каналы"},{name:"Метро-тур", address:"Станции метро"},{name:"Крыши", address:"Центр"},{name:"Летний сад", address:"Летний сад"},{name:"Стрит-арт", address:"Лиговский проспект"}]
  },
  {
    id: "minsk", country: "Беларусь", city: "Минск", climate: "mild", place: "city", budget: "low",
    food: [{name:"Кухмистр", address:"ул. Энгельса, 21"},{name:"Васильки", address:"пр. Независимости, 16"},{name:"Лидо", address:"ул. Кульман, 5"},{name:"Графтио", address:"ул. Октябрьская, 16"},{name:"Чайхана", address:"пр. Победителей, 89"},{name:"Дринкбар", address:"ул. Зыбицкая, 4"}],
    locations: [{name:"Ворота Минска", address:"пл. Независимости"},{name:"Проспект Независимости", address:"пр. Независимости"},{name:"Мирский замок", address:"Мир"},{name:"Несвижский замок", address:"Несвиж"},{name:"Ботанический сад", address:"ул. Сурганова"},{name:"Верхний город", address:"пл. Свободы"}],
    activities: [{name:"Верхний город", address:"пл. Свободы"},{name:"Мир и Несвиж", address:"Замки"},{name:"Дегустация", address:"Дринкбар"},{name:"Прогулка", address:"пр. Независимости"},{name:"Рынок", address:"Комаровка"},{name:"Парк Горького", address:"Парк"}]
  },
  {
    id: "istanbul", country: "Турция", city: "Стамбул", climate: "mild", place: "city", budget: "mid",
    food: [{name:"Çiya Sofrası", address:"Kadıköy"},{name:"Karaköy Güllüoğlu", address:"Karaköy"},{name:"Hafız Mustafa", address:"Sirkeci"},{name:"Tarihi Sultanahmet Köftecisi", address:"Sultanahmet"},{name:"Nusr-Et", address:"Etiler"},{name:"Van Kahvaltı Evi", address:"Cihangir"}],
    locations: [{name:"Айя-София", address:"Sultanahmet"},{name:"Голубая мечеть", address:"Sultanahmet"},{name:"Дворец Топкапы", address:"Sultanahmet"},{name:"Галатская башня", address:"Galata"},{name:"Гранд-базар", address:"Beyazıt"},{name:"Босфор", address:"Ortaköy"}],
    activities: [{name:"Круиз по Босфору", address:"Eminönü"},{name:"Гранд-базар", address:"Beyazıt"},{name:"Галатская башня", address:"Galata"},{name:"Хаммам", address:"Sultanahmet"},{name:"Рынок", address:"Kadıköy"},{name:"Дегустация", address:"Sirkeci"}]
  },
  {
    id: "seoul", country: "Южная Корея", city: "Сеул", climate: "mild", place: "city", budget: "mid",
    food: [{name:"Gwangjang Market", address:"Jongno"},{name:"Myeongdong Kyoja", address:"Myeongdong"},{name:"Maple Tree House", address:"Itaewon"},{name:"Tosokchon", address:"Seochon"},{name:"Jin Ok Hwa", address:"Gwanghwamun"},{name:"BHC Chicken", address:"Gangnam"}],
    locations: [{name:"Дворец Кёнбоккун", address:"Jongno"},{name:"N Seoul Tower", address:"Namsan"},{name:"Букчон Ханок", address:"Bukchon"},{name:"Площадь Кванхвамун", address:"Gwanghwamun"},{name:"Река Хан", address:"Yeouido"},{name:"DDP", address:"Dongdaemun"}],
    activities: [{name:"Дворец", address:"Jongno"},{name:"Ханок", address:"Bukchon"},{name:"Рынок", address:"Gwangjang"},{name:"K-Pop", address:"Gangnam"},{name:"Шопинг", address:"Myeongdong"},{name:"Ночной город", address:"Namsan"}]
  },
  {
    id: "london", country: "Великобритания", city: "Лондон", climate: "mild", place: "city", budget: "high",
    food: [{name:"Dishoom", address:"Shoreditch"},{name:"Sketch", address:"Mayfair"},{name:"Borough Market", address:"Southwark"},{name:"The Ledbury", address:"Notting Hill"},{name:"Flat Iron", address:"Soho"},{name:"Padella", address:"Borough"}],
    locations: [{name:"Биг-Бен", address:"Westminster"},{name:"Тауэр", address:"Tower Hill"},{name:"Букингемский дворец", address:"Westminster"},{name:"Лондонский глаз", address:"South Bank"},{name:"Британский музей", address:"Bloomsbury"},{name:"Тауэрский мост", address:"Tower Bridge"}],
    activities: [{name:"Двухэтажный автобус", address:"City"},{name:"Театр", address:"West End"},{name:"Британский музей", address:"Bloomsbury"},{name:"Рынок", address:"Borough"},{name:"Парки", address:"Hyde Park"},{name:"Пабы", address:"Soho"}]
  },
  {
    id: "newyork", country: "США", city: "Нью-Йорк", climate: "mild", place: "city", budget: "high",
    food: [{name:"Katz's Deli", address:"Lower East Side"},{name:"Joe's Pizza", address:"Greenwich Village"},{name:"Le Bernardin", address:"Midtown"},{name:"Shake Shack", address:"Madison Square"},{name:"Chelsea Market", address:"Chelsea"},{name:"Peter Luger", address:"Brooklyn"}],
    locations: [{name:"Таймс-сквер", address:"Midtown"},{name:"Центральный парк", address:"Manhattan"},{name:"Статуя Свободы", address:"Liberty Island"},{name:"Эмпайр-стейт-билдинг", address:"Midtown"},{name:"Бруклинский мост", address:"Brooklyn"},{name:"Метрополитен-музей", address:"Upper East Side"}],
    activities: [{name:"Таймс-сквер", address:"Midtown"},{name:"Центральный парк", address:"Manhattan"},{name:"Бродвей", address:"Theater District"},{name:"Бруклинский мост", address:"Brooklyn"},{name:"Шопинг", address:"5th Avenue"},{name:"Статуя Свободы", address:"Ferry"}]
  },
  {
    id: "karelia", country: "Россия", city: "Карелия", climate: "mild", place: "nature", budget: "low",
    food: [{name:"Карельская горница", address:"Петрозаводск"},{name:"В Карелии поесть", address:"Петрозаводск"},{name:"Ягель", address:"Петрозаводск"},{name:"Рыбный рынок", address:"Сортавала"},{name:"Кафе у озера", address:"Рускеала"},{name:"Пирожковая", address:"Петрозаводск"}],
    locations: [{name:"Рускеала", address:"Сортавала"},{name:"Кижи", address:"Кижи"},{name:"Валаам", address:"Валаам"},{name:"Ладожское озеро", address:"Ладога"},{name:"Гора Паасо", address:"Сортавала"},{name:"Национальный парк", address:"Паанаярви"}],
    activities: [{name:"Рускеала", address:"Сортавала"},{name:"Кижи", address:"Кижи"},{name:"Прогулка на лодке", address:"Ладога"},{name:"Хайкинг", address:"Паасо"},{name:"Рыбалка", address:"Озеро"},{name:"Баня", address:"Рускеала"}]
  },
  {
    id: "armenia", country: "Армения", city: "Ереван", climate: "mild", place: "nature", budget: "low",
    food: [{name:"Taverna", address:"Saryan"},{name:"Lavash", address:"Tumanyan"},{name:"Pandok", address:"Saryan"},{name:"Dolmama", address:"Pushkin"},{name:"Sherep", address:"Amiryan"},{name:"Karas", address:"Northern Ave"}],
    locations: [{name:"Озеро Севан", address:"Sevan"},{name:"Гарни", address:"Garni"},{name:"Гегард", address:"Goght"},{name:"Нораванк", address:"Areni"},{name:"Каскад", address:"Tamanyan"},{name:"Хор Вирап", address:"Ararat"}],
    activities: [{name:"Севан", address:"Sevan"},{name:"Гарни", address:"Garni"},{name:"Дегустация вина", address:"Areni"},{name:"Монастыри", address:"Goght"},{name:"Каскад", address:"Yerevan"},{name:"Рынок", address:"Vernissage"}]
  },
  {
    id: "bled", country: "Словения", city: "Блед", climate: "mild", place: "nature", budget: "mid",
    food: [{name:"Bled Castle Restaurant", address:"Bled Castle"},{name:"Ostarija Peglez'n", address:"Cesta svobode"},{name:"Sova", address:"Cesta svobode"},{name:"Gostilna Pri Planincu", address:"Grajska cesta"},{name:"Vila Prešeren", address:"Cesta svobode"},{name:"Krema", address:"Cesta svobode"}],
    locations: [{name:"Озеро Блед", address:"Lake Bled"},{name:"Замок Блед", address:"Bled Castle"},{name:"Остров на озере", address:"Bled Island"},{name:"Ущелье Винтгар", address:"Vintgar"},{name:"Национальный парк Триглав", address:"Triglav"},{name:"Озеро Бохинь", address:"Bohinj"}],
    activities: [{name:"Лодка", address:"Lake Bled"},{name:"Замок", address:"Bled Castle"},{name:"Винтгар", address:"Vintgar"},{name:"Хайкинг", address:"Triglav"},{name:"Кремовый торт", address:"Krema"},{name:"Велосипед", address:"Bohinj"}]
  },
  {
    id: "capetown", country: "ЮАР", city: "Кейптаун", climate: "mild", place: "nature", budget: "mid",
    food: [{name:"The Test Kitchen", address:"Woodstock"},{name:"Gold Restaurant", address:"Waterfront"},{name:"Codfather", address:"Camps Bay"},{name:"Mama Africa", address:"Long Street"},{name:"V&A Food Market", address:"Waterfront"},{name:"Harbour House", address:"Kalk Bay"}],
    locations: [{name:"Столовая гора", address:"Table Mountain"},{name:"Мыс Доброй Надежды", address:"Cape Point"},{name:"Пляж Кампс-Бэй", address:"Camps Bay"},{name:"Роббенэйланд", address:"Robben Island"},{name:"Бо-Каап", address:"Bo-Kaap"},{name:"Кирстенбош", address:"Kirstenbosch"}],
    activities: [{name:"Сафари", address:"Aquila"},{name:"Пингвины", address:"Boulders Beach"},{name:"Мыс Доброй Надежды", address:"Cape Point"},{name:"Винодельни", address:"Stellenbosch"},{name:"Пляж", address:"Camps Bay"},{name:"Роббенэйланд", address:"Ferry"}]
  },
  {
    id: "zermatt", country: "Швейцария", city: "Церматт", climate: "mild", place: "nature", budget: "high",
    food: [{name:"Chez Vrony", address:"Findeln"},{name:"Alpine Gourmet", address:"InterContinental"},{name:"Snowboat", address:"Bahnhofstrasse"},{name:"Schäferstube", address:"Romantik Hotel"},{name:"The Omnia", address:"Auf dem Fels"},{name:"Grampi's", address:"Bahnhofstrasse"}],
    locations: [{name:"Маттерхорн", address:"Matterhorn"},{name:"Горногорск", address:"Gornergrat"},{name:"Ледник", address:"Matterhorn Glacier Paradise"},{name:"Озеро Риффель", address:"Riffelsee"},{name:"Деревня", address:"Zermatt Center"},{name:"Смотровая", address:"Sunnegga"}],
    activities: [{name:"Маттерхорн", address:"Matterhorn"},{name:"Канатка", address:"Gornergrat"},{name:"Хайкинг", address:"Riffelsee"},{name:"Лыжи", address:"Glacier"},{name:"Шопинг", address:"Bahnhofstrasse"},{name:"Спа", address:"Hotel"}]
  },
  {
    id: "banff", country: "Канада", city: "Банф", climate: "mild", place: "nature", budget: "high",
    food: [{name:"The Bison", address:"Banff Ave"},{name:"Park Distillery", address:"Banff Ave"},{name:"Grizzly House", address:"Banff Ave"},{name:"Bear Street Tavern", address:"Bear Street"},{name:"Eden", address:"Rimrock Resort"},{name:"Tooloulou's", address:"Caribou Street"}],
    locations: [{name:"Озеро Луиз", address:"Lake Louise"},{name:"Озеро Морейн", address:"Moraine Lake"},{name:"Гора Салфур", address:"Sulphur Mountain"},{name:"Ледник Атабаска", address:"Icefields Parkway"},{name:"Банф Спрингс", address:"Banff"},{name:"Ущелье Джонстон", address:"Johnston Canyon"}],
    activities: [{name:"Озеро Луиз", address:"Lake Louise"},{name:"Каноэ", address:"Moraine Lake"},{name:"Канатка", address:"Sulphur Mountain"},{name:"Ледник", address:"Athabasca"},{name:"Хайкинг", address:"Johnston Canyon"},{name:"Спа", address:"Banff Springs"}]
  },
  {
    id: "vladivostok", country: "Россия", city: "Владивосток", climate: "cold", place: "sea", budget: "low",
    food: [{name:"Пельмени", address:"ул. Светланская, 10"},{name:"Супра", address:"ул. Светланская, 20"},{name:"То15", address:"ул. Светланская, 15"},{name:"Кафе у моря", address:"Спортивная гавань"},{name:"Рыбный рынок", address:"ул. Светланская"},{name:"Чайхана", address:"ул. Алеутская"}],
    locations: [{name:"Русский мост", address:"Приморский край"},{name:"Токаревский маяк", address:"Токаревская кошка"},{name:"Владивостокская крепость", address:"остров Русский"},{name:"Набережная", address:"Спортивная гавань"},{name:"Океанариум", address:"остров Русский"},{name:"Смотровая", address:"Орлиное гнездо"}],
    activities: [{name:"Море", address:"Спортивная гавань"},{name:"Мосты", address:"Русский мост"},{name:"Маяк", address:"Токаревская кошка"},{name:"Краб", address:"Рыбный рынок"},{name:"Океанариум", address:"остров Русский"},{name:"Прогулка", address:"Набережная"}]
  },
  {
    id: "murmansk", country: "Россия", city: "Мурманск", climate: "cold", place: "sea", budget: "low",
    food: [{name:"Тундра", address:"пр. Ленина, 82"},{name:"Царская охота", address:"ул. Ленина, 76"},{name:"Терраса", address:"ул. Ленина, 86"},{name:"Мурманск", address:"пр. Ленина"},{name:"Рыбный рынок", address:"ул. Полярные Зори"},{name:"Кафе", address:"ул. Ленина"}],
    locations: [{name:"Алеша", address:"ул. Ленина"},{name:"Ледокол Ленин", address:"Морской вокзал"},{name:"Морской вокзал", address:"Портовый проезд"},{name:"Териберка", address:"Териберка"},{name:"Самый северный Макдоналдс", address:"ул. Ленина"},{name:"Набережная", address:"Портовый проезд"}],
    activities: [{name:"Ледокол", address:"Морской вокзал"},{name:"Северное сияние", address:"Териберка"},{name:"Море", address:"Набережная"},{name:"Киты", address:"Териберка"},{name:"Смотровая", address:"Алеша"},{name:"Рынок", address:"ул. Полярные Зори"}]
  },
  {
    id: "tallinn", country: "Эстония", city: "Таллин", climate: "cold", place: "sea", budget: "mid",
    food: [{name:"Olde Hansa", address:"Vana turg 1"},{name:"Rataskaevu 16", address:"Rataskaevu 16"},{name:"Farm", address:"Mündi 5"},{name:"Kolm Sibulat", address:"Koplinski 6"},{name:"Vaike Rataskaevu", address:"Niguliste 2"},{name:"Pegasus", address:"Harju 1"}],
    locations: [{name:"Старый город", address:"Vanalinn"},{name:"Ратушная площадь", address:"Raekoja plats"},{name:"Александро-Невский собор", address:"Lossi plats"},{name:"Смотровая Кохтуотса", address:"Toompea"},{name:"Порт", address:"Sadama"},{name:"Кадриорг", address:"Kadriorg"}],
    activities: [{name:"Старый город", address:"Vanalinn"},{name:"Смотровая", address:"Toompea"},{name:"Рождественский рынок", address:"Raekoja plats"},{name:"Море", address:"Sadama"},{name:"Парк", address:"Kadriorg"},{name:"Глинтвейн", address:"Vanalinn"}]
  },
  {
    id: "busan", country: "Южная Корея", city: "Пусан", climate: "cold", place: "sea", budget: "mid",
    food: [{name:"Jagalchi Market", address:"Jagalchi"},{name:"Gukje Market", address:"Nampo-dong"},{name:"Haeundae", address:"Haeundae"},{name:"Seomyeon", address:"Seomyeon"},{name:"Biff Square", address:"Nampo-dong"},{name:"Millak", address:"Millak"}],
    locations: [{name:"Пляж Хэундэ", address:"Haeundae"},{name:"Храм Хэдон Ёнгун", address:"Haedong"},{name:"Рынок Чагальчи", address:"Jagalchi"},{name:"Гамчхон", address:"Gamcheon"},{name:"Пусанская башня", address:"Yongdusan"},{name:"Мост Кванан", address:"Gwangalli"}],
    activities: [{name:"Пляж", address:"Haeundae"},{name:"Храм", address:"Haedong"},{name:"Рынок", address:"Jagalchi"},{name:"Море", address:"Gwangalli"},{name:"Капсульный поезд", address:"Haeundae"},{name:"Еда", address:"Biff Square"}]
  },
  {
    id: "reykjavik", country: "Исландия", city: "Рейкьявик", climate: "cold", place: "sea", budget: "high",
    food: [{name:"Dill", address:"Laugavegur 59"},{name:"Grillmarkadurinn", address:"Lækjargata 2a"},{name:"Messinn", address:"Lækjargata 6b"},{name:"Bæjarins Beztu", address:"Tryggvagata"},{name:"Sægreifinn", address:"Geirsgata 8"},{name:"Fish Company", address:"Grofin 2"}],
    locations: [{name:"Хатльгримскиркья", address:"Hallgrímstorg"},{name:"Харпа", address:"Austurbakki 2"},{name:"Старый порт", address:"Geirsgata"},{name:"Солнечный странник", address:"Sæbraut"},{name:"Голубая лагуна", address:"Grindavik"},{name:"Золотое кольцо", address:"Route 1"}],
    activities: [{name:"Северное сияние", address:"Tour"},{name:"Киты", address:"Old Harbour"},{name:"Голубая лагуна", address:"Grindavik"},{name:"Церковь", address:"Hallgrímstorg"},{name:"Гейзеры", address:"Golden Circle"},{name:"Пабы", address:"Laugavegur"}]
  },
  {
    id: "tromso", country: "Норвегия", city: "Тромсё", climate: "cold", place: "sea", budget: "high",
    food: [{name:"Fiskekompaniet", address:"Killengreens gate 6"},{name:"Emma's Drømmekjøkken", address:"Kirkegata 8"},{name:"Mathallen", address:"Grønnegata 83"},{name:"Bardus", address:"Grønnegata"},{name:"Arctandria", address:"Tromsbøl 1"},{name:"Polaria", address:"Hjalmar Johansens gate 12"}],
    locations: [{name:"Полярный музей", address:"Søndre Tollbodgate 11"},{name:"Собор Арктики", address:"Hans Nilsens vei 41"},{name:"Канатная дорога", address:"Solliveien 12"},{name:"Ботанический сад", address:"Folkeparken 1"},{name:"Порт", address:"Samuel Arnesens gate"},{name:"Гора Шерьёвка", address:"Fjellheisen"}],
    activities: [{name:"Северное сияние", address:"Tromsø Safari"},{name:"Хаски", address:"Kvaløya"},{name:"Киты", address:"Båtservice"},{name:"Сноукайтинг", address:"Prestvannet"},{name:"Ледяной бар", address:"Ice Domes"},{name:"Олени", address:"Arctic Reindeer"}]
  },
  {
    id: "novosibirsk", country: "Россия", city: "Новосибирск", climate: "cold", place: "city", budget: "low",
    food: [{name:"Дрова", address:"ул. Ленина, 10"},{name:"Сибирская", address:"Красный проспект, 25"},{name:"Пельменная", address:"ул. Ленина"},{name:"Сыроварня", address:"Красный проспект"},{name:"Чайхана", address:"ул. Ленина"},{name:"Столовая", address:"Красный проспект"}],
    locations: [{name:"Оперный театр", address:"Красный проспект"},{name:"Зоопарк", address:"ул. Тимофеева"},{name:"Академгородок", address:"Академгородок"},{name:"Центральный парк", address:"ул. Фрунзе"},{name:"Часовня", address:"ул. Ленина"},{name:"Бугринский мост", address:"Бугринский мост"}],
    activities: [{name:"Оперный", address:"Красный проспект"},{name:"Зоопарк", address:"ул. Тимофеева"},{name:"Академгородок", address:"Академгородок"},{name:"Гуляния", address:"Центральный парк"},{name:"Мост", address:"Бугринский"},{name:"Каток", address:"Центральный парк"}]
  },
  {
    id: "astana", country: "Казахстан", city: "Астана", climate: "cold", place: "city", budget: "low",
    food: [{name:"Line Brew", address:"ул. Достык"},{name:"Astana Nury", address:"пр. Туран"},{name:"Kaganat", address:"ул. Кенесары"},{name:"Sandyq", address:"пр. Мангилик Ел"},{name:"Del Papa", address:"пр. Туран"},{name:"Rumi", address:"ул. Достык"}],
    locations: [{name:"Байтерек", address:"пр. Мангилик Ел"},{name:"Хан Шатыр", address:"пр. Туран"},{name:"Дворец мира", address:"пр. Мангилик Ел"},{name:"Мечеть Хазрет Султан", address:"ул. Достык"},{name:"Набережная", address:"р. Есиль"},{name:"Нур Алем", address:"пр. Мангилик Ел"}],
    activities: [{name:"Байтерек", address:"пр. Мангилик Ел"},{name:"Хан Шатыр", address:"пр. Туран"},{name:"Мечеть", address:"ул. Достык"},{name:"Набережная", address:"р. Есиль"},{name:"Нур Алем", address:"пр. Мангилик Ел"},{name:"Каток", address:"Центральный парк"}]
  },
  {
    id: "harbin", country: "Китай", city: "Харбин", climate: "cold", place: "city", budget: "mid",
    food: [{name:"Modern Ice Bar", address:"Central Street"},{name:"Harbin Beer", address:"Central Street"},{name:"Russian Cafe", address:"Central Street"},{name:"Dumpling House", address:"Daoli"},{name:"Hotpot", address:"Nangang"},{name:"Street Food", address:"Central Street"}],
    locations: [{name:"Центральная улица", address:"Central Street"},{name:"Софийский собор", address:"Daoli"},{name:"Ледяной город", address:"Sun Island"},{name:"Солнечный остров", address:"Sun Island"},{name:"Река Сунгари", address:"Songhua River"},{name:"Тигровый парк", address:"Songbei"}],
    activities: [{name:"Ледяной город", address:"Sun Island"},{name:"Собор", address:"Daoli"},{name:"Центральная улица", address:"Central Street"},{name:"Река", address:"Songhua"},{name:"Тигры", address:"Songbei"},{name:"Горка", address:"Sun Island"}]
  },
  {
    id: "belgrade", country: "Сербия", city: "Белград", climate: "cold", place: "city", budget: "mid",
    food: [{name:"Little Bay", address:"Dositejeva 9a"},{name:"Question Mark", address:"Kralja Petra 6"},{name:"Lorenzo & Kakalamba", address:"Cvijićeva 110"},{name:"To Je To", address:"Bulevar Despota Stefana"},{name:"Ambar", address:"Karadjordjeva 2-4"},{name:"Zapata", address:"Knez Mihailova"}],
    locations: [{name:"Калемегдан", address:"Kalemegdan"},{name:"Церковь Святого Саввы", address:"Krušedolska"},{name:"Улица Кнез Михаилова", address:"Knez Mihailova"},{name:"Скадарлия", address:"Skadarlija"},{name:"Земун", address:"Zemun"},{name:"Ада Циганлия", address:"Ada Ciganlija"}],
    activities: [{name:"Крепость", address:"Kalemegdan"},{name:"Скадарлия", address:"Skadarlija"},{name:"Церковь", address:"Vračar"},{name:"Улица", address:"Knez Mihailova"},{name:"Река", address:"Ada Ciganlija"},{name:"Клубы", address:"Splavovi"}]
  },
  {
    id: "copenhagen", country: "Дания", city: "Копенгаген", climate: "cold", place: "city", budget: "high",
    food: [{name:"Noma", address:"Refshalevej 96"},{name:"Torvehallerne", address:"Israels Plads"},{name:"Reffen", address:"Refshalevej"},{name:"Kødbyens Fiskebar", address:"Flaesketorvet 100"},{name:"Paper Island", address:"Papirøen"},{name:"Gasoline Grill", address:"Landgreven 10"}],
    locations: [{name:"Нюхавн", address:"Nyhavn"},{name:"Русалочка", address:"Langelinie"},{name:"Тиволи", address:"Vesterbrogade 3"},{name:"Амалиенборг", address:"Amalienborg"},{name:"Кристиания", address:"Christiania"},{name:"Круглая башня", address:"Købmagergade 52A"}],
    activities: [{name:"Нюхавн", address:"Nyhavn"},{name:"Тиволи", address:"Vesterbrogade"},{name:"Велосипед", address:"City"},{name:"Русалочка", address:"Langelinie"},{name:"Кристиания", address:"Christiania"},{name:"Хюгге", address:"Cafe"}]
  },
  {
    id: "amsterdam", country: "Нидерланды", city: "Амстердам", climate: "cold", place: "city", budget: "high",
    food: [{name:"Foodhallen", address:"Bellamyplein 51"},{name:"Moeders", address:"Rozengracht 251"},{name:"The Pancake Bakery", address:"Prinsengracht 191"},{name:"Brouwerij 't IJ", address:"Funenkade 7"},{name:"Winkel 43", address:"Noordermarkt 43"},{name:"De Kas", address:"Kamerlingh Onneslaan 3"}],
    locations: [{name:"Рейксмузеум", address:"Museumstraat 1"},{name:"Ван Гог", address:"Museumplein 6"},{name:"Анне Франк", address:"Prinsengracht 263"},{name:"Квартал красных фонарей", address:"De Wallen"},{name:"Вонделпарк", address:"Vondelpark"},{name:"Каналы", address:"Grachtengordel"}],
    activities: [{name:"Круиз", address:"Canals"},{name:"Велосипед", address:"City"},{name:"Музеи", address:"Museumplein"},{name:"Квартал", address:"De Wallen"},{name:"Парк", address:"Vondelpark"},{name:"Пивоварня", address:"Funenkade"}]
  },
  {
    id: "khibiny", country: "Россия", city: "Кировск", climate: "cold", place: "nature", budget: "low",
    food: [{name:"Полярник", address:"Кировск"},{name:"Хибины", address:"Кировск"},{name:"Чайхана", address:"Кировск"},{name:"Столовая", address:"Кировск"},{name:"Кафе у горы", address:"Кировск"},{name:"Пиццерия", address:"Кировск"}],
    locations: [{name:"Хибины", address:"Хибины"},{name:"Гора Айкуайвенчорр", address:"Кировск"},{name:"Ботанический сад", address:"Кировск"},{name:"Снежная деревня", address:"Кировск"},{name:"Озеро Малый Вудъявр", address:"Кировск"},{name:"Ущелье Рамзая", address:"Хибины"}],
    activities: [{name:"Лыжи", address:"Айкуайвенчорр"},{name:"Северное сияние", address:"Хибины"},{name:"Хайкинг", address:"Рамзая"},{name:"Снегоходы", address:"Хибины"},{name:"Озеро", address:"Малый Вудъявр"},{name:"Снежная деревня", address:"Кировск"}]
  },
  {
    id: "plitvice", country: "Хорватия", city: "Плитвицкие озера", climate: "cold", place: "nature", budget: "low",
    food: [{name:"Licka Kuca", address:"Plitvice"},{name:"Degenija", address:"Plitvice"},{name:"Jezerce", address:"Plitvice"},{name:"Poljana", address:"Plitvice"},{name:"Korana", address:"Plitvice"},{name:"Vila Velebita", address:"Plitvice"}],
    locations: [{name:"Водопады", address:"Plitvice Lakes"},{name:"Озеро Козьяк", address:"Plitvice"},{name:"Большой водопад", address:"Plitvice"},{name:"Смотровая", address:"Vidikovac"},{name:"Пещера", address:"Plitvice"},{name:"Лес", address:"Plitvice"}],
    activities: [{name:"Озера", address:"Plitvice"},{name:"Водопады", address:"Plitvice"},{name:"Лодка", address:"Kozjak"},{name:"Хайкинг", address:"Plitvice"},{name:"Фото", address:"Vidikovac"},{name:"Поезд", address:"Plitvice"}]
  },
  {
    id: "lapland", country: "Финляндия", city: "Рованиеми", climate: "cold", place: "nature", budget: "mid",
    food: [{name:"Nili", address:"Rovaniemi"},{name:"Koti Pizza", address:"Rovaniemi"},{name:"Monte Rosa", address:"Rovaniemi"},{name:"Santa's Salmon", address:"Arctic Circle"},{name:"Roka", address:"Rovaniemi"},{name:"Cafe", address:"Rovaniemi"}],
    locations: [{name:"Деревня Санты", address:"Arctic Circle"},{name:"Арктический музей", address:"Rovaniemi"},{name:"Олений парк", address:"Rovaniemi"},{name:"Замок Ледяной", address:"Snowman World"},{name:"Гора Оунасваара", address:"Rovaniemi"},{name:"Хаски-парк", address:"Rovaniemi"}],
    activities: [{name:"Санта", address:"Arctic Circle"},{name:"Хаски", address:"Rovaniemi"},{name:"Северное сияние", address:"Rovaniemi"},{name:"Олени", address:"Rovaniemi"},{name:"Снегоходы", address:"Rovaniemi"},{name:"Музей", address:"Rovaniemi"}]
  },
  {
    id: "transylvania", country: "Румыния", city: "Брашов", climate: "cold", place: "nature", budget: "mid",
    food: [{name:"Sergiana", address:"Brasov"},{name:"Bella Musica", address:"Brasov"},{name:"La Ceaun", address:"Brasov"},{name:"Roata", address:"Brasov"},{name:"Gaura Dulce", address:"Brasov"},{name:"Dei Frati", address:"Brasov"}],
    locations: [{name:"Замок Бран", address:"Bran"},{name:"Замок Пелеш", address:"Sinaia"},{name:"Черная церковь", address:"Brasov"},{name:"Гора Тампа", address:"Brasov"},{name:"Старый город", address:"Brasov"},{name:"Замок Рышнов", address:"Rasnov"}],
    activities: [{name:"Замок Дракулы", address:"Bran"},{name:"Замок Пелеш", address:"Sinaia"},{name:"Канатка", address:"Tampa"},{name:"Старый город", address:"Brasov"},{name:"Хайкинг", address:"Carpati"},{name:"Пивоварня", address:"Brasov"}]
  },
  {
    id: "courchevel", country: "Франция", city: "Куршевель", climate: "cold", place: "nature", budget: "high",
    food: [{name:"Le Chabichou", address:"Rue des Chenus"},{name:"La Cendrée", address:"Rue de l'Église"},{name:"La Folie Douce", address:"Sommet de la Saulire"},{name:"Le Farçon", address:"La Tania"},{name:"L'Atelier", address:"Rue du Marquis"},{name:"Le Pilatus", address:"Rue des Verdons"}],
    locations: [{name:"Озеро Ла-Розьер", address:"Lac de la Rosière"},{name:"Вершина Сомелье", address:"Saulire"},{name:"Деревня Сен-Бон", address:"Saint-Bon-Tarentaise"},{name:"Церковь Сен-Бон", address:"Église Saint-Bon"},{name:"Долина Вануаз", address:"Vanoise National Park"},{name:"Горнолыжная школа", address:"ESF Courchevel 1850"}],
    activities: [{name:"Хели-ски", address:"Altiport"},{name:"Шопинг", address:"Rue du Marquis"},{name:"Спа Aquamotion", address:"Courchevel Village"},{name:"Параплан", address:"Saulire"},{name:"Обед на склоне", address:"Le Cap Horn"},{name:"Снегоходы", address:"La Tania"}]
  },
  {
    id: "aspen", country: "США", city: "Аспен", climate: "cold", place: "nature", budget: "high",
    food: [{name:"Matsuhisa", address:"Aspen"},{name:"Cache Cache", address:"Aspen"},{name:"Element 47", address:"Aspen"},{name:"Ajax Tavern", address:"Aspen"},{name:"Meat & Cheese", address:"Aspen"},{name:"Cloud Nine", address:"Aspen Highlands"}],
    locations: [{name:"Гора Аспен", address:"Aspen Mountain"},{name:"Мароун Беллс", address:"Maroon Bells"},{name:"Аспен Хайлендс", address:"Aspen Highlands"},{name:"Сноумасс", address:"Snowmass"},{name:"Бутики", address:"Galena Street"},{name:"Музей", address:"Aspen"}],
    activities: [{name:"Лыжи", address:"Aspen Mountain"},{name:"Сноуборд", address:"Snowmass"},{name:"Хайкинг", address:"Maroon Bells"},{name:"Шопинг", address:"Galena Street"},{name:"Спа", address:"Hotel"},{name:"Ресторан на горе", address:"Cloud Nine"}]
  }
];
const plans = {
  "antalya": {
    "7_friends_active": [
      { title: "Прилёт и Старый город", items: ["Заселение в отель Kaleici", "Прогулка по Воротам Адриана", "Ужин в Piyazci Ahmet"] },
      { title: "Пляж и водные виды спорта", items: ["Пляж Коньяалты", "Парасейлинг и гидроциклы", "Вечерний бар на набережной"] },
      { title: "Экстрим и горы", items: ["Поездка на канатной дороге Olympos Teleferik", "Обед с видом на горы", "Свободное время"] },
      { title: "Древние руины", items: ["Поездка в древний город Фаселис", "Купание на пляже рядом с руинами", "Ужин в 7 Mehmet"] },
      { title: "Водопад и природа", items: ["Водопад Дюден", "Пикник в парке", "Ночной клуб в Кемере"] },
      { title: "Шопинг и развлечения", items: ["ТЦ MarkAntalya", "Океанариум", "Прощальный ужин"] },
      { title: "Вылет", items: ["Завтрак в отеле", "Трансфер в аэропорт"] }
    ],
    "7_family_calm": [
      { title: "Знакомство с городом", items: ["Прогулка по парку Karaalioglu", "Смотровая площадка", "Ужин в семейном ресторане Vanilla"] },
      { title: "Пляжный день", items: ["Пляж Лара (песчаный, пологий вход)", "Обед в кафе на пляже", "Отдых в отеле"] },
      { title: "Развлечения для детей", items: ["Аквапарк The Land of Legends", "Шоу дельфинов", "Ужин в отеле"] },
      { title: "История", items: ["Археологический музей", "Прогулка по Старому городу", "Кафе с мороженым"] },
      { title: "Природа", items: ["Водопад Дюден (верхний)", "Поездка на лодке", "Тихий вечер"] },
      { title: "Шопинг", items: ["Рынок специй", "Покупка сувениров", "Ужин в Arma"] },
      { title: "Вылет", items: ["Сборы", "Трансфер в аэропорт"] }
    ]
  }
};
const dayTemplates = {
  active: [
    "Прилёт и знакомство с городом",
    "Пляж и водные виды спорта",
    "Экстрим и активный отдых",
    "Поездка к главным достопримечательностям",
    "Природа и походы",
    "Шопинг и вечерние развлечения",
    "Вылет и сборы",
    "Свободный день (отдых)",
    "Выездная экскурсия",
    "Местная гастрономия",
    "Исследование скрытых мест",
    "Расслабление после активностей"
  ],
  calm: [
    "Прилёт и спокойная прогулка",
    "Пляж и релакс",
    "Культурная программа (музеи)",
    "Прогулка по паркам и набережным",
    "Спа-день и отдых в отеле",
    "Семейный ужин в тихом ресторане",
    "Вылет и сборы",
    "Свободное время",
    "Поездка на природу без спешки",
    "Посещение местных рынков",
    "Чтение и отдых на пляже",
    "Легкая прогулка перед отъездом"
  ],
  extreme: [
    "Прилёт и разведка",
    "Экстремальные водные виды спорта",
    "Горы, каньоны и походы",
    "Джиппинг или квадроциклы",
    "Погружение с аквалангом (дайвинг)",
    "Ночная жизнь и тусовки",
    "Вылет и сборы",
    "Свободный день (восстановление сил)",
    "Поездка в труднодоступные места",
    "Зиплайн или параплан",
    "Спелеотуризм или рафтинг",
    "Экстремальный отдых"
  ]
};
const foodFillers = ["Ужин в местном ресторане", "Обед в кафе с видом", "Гастрономический тур", "Ужин в отеле", "Пробуем местную уличную еду"];
const restFillers = ["Свободное время", "Отдых на пляже", "Шопинг за сувенирами", "Прогулка по городу"];
