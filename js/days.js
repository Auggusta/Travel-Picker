function renderDays() {
  const daysContainer = document.getElementById("days-container");
  if (!daysContainer) return;
  const url = new URLSearchParams(window.location.search);
  const cityId = url.get("city") || url.get("id");
  let daysCount = parseInt(url.get("days")) || 7;
  let currentCity = null;
  for (let i = 0; i < cities.length; i++) {
    if (cities[i].id === cityId) currentCity = cities[i];
  }
  if (!currentCity) {
    document.getElementById("plan-title").innerText = "Город не выбран";
    return;
  }
  document.getElementById("plan-title").innerHTML = 'План поездки<br><span style="font-size: 0.6em; color: #666;">' + currentCity.city + ' · ' + daysCount + ' дней</span>';
  let baseFood = [];
  for (let i = 0; i < currentCity.food.length; i++) baseFood.push(currentCity.food[i].name);
  let extraFood = [
    "Завтрак в местной пекарне", "Обед на фермерском рынке", "Ужин в рыбном ресторане",
    "Гастрономический тур по улицам", "Дегустация местных десертов", "Обед в традиционном доме",
    "Ужин на смотровой площадке", "Перекус в уличном фургоне", "Ужин с живой музыкой",
    "Завтрак с видом на море", "Пикник с местными продуктами", "Посещение винного бара"
  ];
  let finalFood = [];
  for (let k = 0; k < 3; k++) {
    for (let i = 0; i < baseFood.length; i++) finalFood.push(baseFood[i]);
  }
  for (let i = 0; i < extraFood.length; i++) finalFood.push(extraFood[i]);
  finalFood.sort(function() { return Math.random() - 0.5; });
  let activityPool = [];
  for (let i = 0; i < currentCity.locations.length; i++) activityPool.push(currentCity.locations[i].name);
  for (let i = 0; i < currentCity.activities.length; i++) activityPool.push(currentCity.activities[i].name);
  let extraActions = [
    "Посещение Центральной площади", "Прогулка по Городскому парку", "Выход на Смотровую площадку",
    "Прогулка по Набережной", "Экскурсия в Историческом квартале", "Визит в Ботанический сад",
    "Поход в Местный театр", "Посещение Художественной галереи", "Осмотр Главного собора",
    "Бродилки по Старому городу", "Аренда велосипедов", "Прогулка на лодке",
    "Пикник на природе", "Поход по сувенирным лавкам", "Фотосессия на закате",
    "Шопинг на Местном рынке", "Вечерняя прогулка по огням", "Экскурсия с местным гидом",
    "Мастер-класс по местной кухне", "Расслабляющие Спа-процедуры", "Аренда самокатов",
    "Йога на пляже", "Катание на лошадях", "Полет на воздушном шаре",
    "Поездка на квадроциклах", "Дегустация местных вин", "Посещение фермерского рынка",
    "Ночная экскурсия по городу", "Прыжок с парашютом", "Морская рыбалка",
    "Утренняя пробежка по парку", "Посещение антикварных лавок", "Катание на колесе обозрения",
    "Игра в гольф", "Посещение аквапарка", "Аренда катера",
    "Полет на параплане", "Серфинг", "Дайвинг",
    "Снорклинг", "Рыбалка с лодки", "Изучение местной архитектуры",
    "Посещение музея истории", "Выставка современного искусства", "Концерт живой музыки",
    "Театральное представление", "Кино в местном кинотеатре", "Чайная церемония",
    "Посещение ремесленной мастерской", "Уроки местного танца", "Экскурсия в соседнюю деревню",
    "Поездка на винодельню", "Посещение сыроварни", "Сбор фруктов на ферме",
    "Прогулка по лесу", "Хайкинг в горы", "Поездка к водопаду",
    "Посещение пещеры", "Экскурсия по подземельям", "Наблюдение за звездами",
    "Рассвет на природе", "Закат на пляже", "Игра в пляжный волейбол",
    "Пикник в горах", "Катание на катамаране", "Прогулка на теплоходе"
  ];
  for (let i = 0; i < extraActions.length; i++) activityPool.push(extraActions[i]);
  let uniqueActivities = [];
  for (let i = 0; i < activityPool.length; i++) {
    if (uniqueActivities.indexOf(activityPool[i]) === -1) {
      uniqueActivities.push(activityPool[i]);
    }
  }
  activityPool = uniqueActivities;
  activityPool.sort(function() { return Math.random() - 0.5; });
  let html = "";
  let foodIndex = 0;
  let activityIndex = 0;
  for (let i = 1; i <= daysCount; i++) {
    let dayActivities = [];
    let iconClass = "day__icon_castle";
    if (i === 1) {
      iconClass = "day__icon_plane";
      dayActivities.push("Прилёт, трансфер и заселение в отель");
      dayActivities.push("Отдых после дороги");
      dayActivities.push(finalFood[foodIndex] || "Ужин в ближайшем кафе");
      foodIndex++;
    } else if (i === daysCount) {
      iconClass = "day__icon_plane";
      dayActivities.push(finalFood[foodIndex] || "Завтрак в отеле");
      foodIndex++;
      dayActivities.push("Сборы и выселение из отеля");
      dayActivities.push("Трансфер в аэропорт и вылет");
    } else {
      let act1 = activityPool[activityIndex] || "Прогулка по городу";
      activityIndex++;
      let act2 = activityPool[activityIndex] || "Свободное время";
      activityIndex++;
      let food = finalFood[foodIndex] || "Обед в местном кафе";
      foodIndex++;
      dayActivities = [act1, act2, food];
      dayActivities.sort(function() { return Math.random() - 0.5; });
      if (food.toLowerCase().indexOf('тур') !== -1 || food.toLowerCase().indexOf('дегустация') !== -1) {
        iconClass = getIconForText(food);
      } else {
        iconClass = getIconForText(act1);
      }
    }
    html += "<article class='day'>";
    html += "<div class='day__text'>";
    html += "<h2 class='day__title'>День " + i + "</h2>";
    html += "<ul class='day__list'>";
    for (let j = 0; j < dayActivities.length; j++) {
      html += "<li>" + dayActivities[j] + "</li>";
    }
    html += "</ul></div>";
    html += "<div class='day__icon " + iconClass + "'></div>";
    html += "</article>";
  }
  daysContainer.innerHTML = html;
  localStorage.setItem('lastCityId', currentCity.id);
}

