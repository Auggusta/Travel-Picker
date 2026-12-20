function updateHeaderLinks() {
  let lastCityId = localStorage.getItem('lastCityId');
  let lastDaysCount = localStorage.getItem('lastDaysCount') || 7;
  if (lastCityId) {
    let selectedPlaceLink = document.querySelector('a[href="result.html"]');
    if (selectedPlaceLink) {
      selectedPlaceLink.href = "result.html?id=" + lastCityId;
    }
    let lastRouteLink = document.querySelector('a[href="days.html"]');
    if (lastRouteLink) {
      lastRouteLink.href = "days.html?city=" + lastCityId + "&days=" + lastDaysCount;
    }
  }
}
