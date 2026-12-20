function renderResult() {
  const titleElement = document.querySelector(".result__title");
  if (!titleElement) return;
  const params = getParams();
  let currentCity = null;
  let matchingCities = [];
  if (params.id) {
    for (let i = 0; i < cities.length; i++) {
      if (cities[i].id === params.id) {
        currentCity = cities[i];
      }
    }
    if (currentCity) {
      for (let i = 0; i < cities.length; i++) {
        if (cities[i].climate === currentCity.climate &&
            cities[i].place === currentCity.place &&
            cities[i].budget === currentCity.budget) {
          matchingCities.push(cities[i]);
        }
      }
    }
  }
  if (currentCity === null) {
    for (let i = 0; i < cities.length; i++) {
      if (cities[i].climate === params.climate &&
          cities[i].place === params.place &&
          cities[i].budget === params.budget) {
        matchingCities.push(cities[i]);
      }
    }
    if (matchingCities.length > 0) {
      currentCity = matchingCities[0];
    } else {
      currentCity = cities[0];
    }
  }
  titleElement.innerHTML = currentCity.country + ' <span class="result__city">' + currentCity.city + '</span>';
  const cards = document.querySelectorAll(".card");
  if (cards.length >= 3) {
    cards[0].querySelector(".card__list").innerHTML = renderList(currentCity.food);
    cards[1].querySelector(".card__list").innerHTML = renderList(currentCity.locations);
    cards[2].querySelector(".card__list").innerHTML = renderList(currentCity.activities);
  }
  const otherBtn = document.querySelector('.result_actions .button:first-child');
  if (otherBtn) {
    let currentIndex = -1;
    for (let i = 0; i < matchingCities.length; i++) {
      if (matchingCities[i].id === currentCity.id) currentIndex = i;
    }
    let nextIndex = (currentIndex + 1) % matchingCities.length;
    let nextCity = matchingCities[nextIndex];
    if (nextCity && nextCity.id !== currentCity.id) {
      otherBtn.href = "result.html?id=" + nextCity.id;
      otherBtn.style.display = "inline-block";
    } else {
      otherBtn.style.display = "none";
    }
  }
  const planLink = document.querySelector('.result_actions .button:last-child');
  if (planLink) {
    planLink.href = "plan.html?id=" + currentCity.id;
  }
  const headerPlanLink = document.querySelector('a[href="days.html"]');
  if (headerPlanLink) {
    let lastDaysCount = localStorage.getItem('lastDaysCount') || 7;
    headerPlanLink.href = "days.html?city=" + currentCity.id + "&days=" + lastDaysCount;
  }
  localStorage.setItem('lastCityId', currentCity.id);
}
