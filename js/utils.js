function getParams() {
  const url = new URLSearchParams(window.location.search);
  return {
    climate: url.get("climate"),
    place: url.get("place"),
    budget: url.get("budget"),
    id: url.get("id")
  };
}

function renderList(items) {
  let html = "";
  for (let i = 0; i < items.length; i++) {
    html += "<li class='card__item'>";
    html += "<address class='card__address'>" + items[i].address + "</address>";
    html += "<span class='card__name'>" + items[i].name + "</span>";
    html += "</li>";
  }
  return html;
}

function getIconForText(text) {
  if (!text) return 'day__icon_castle';
  let t = text.toLowerCase();
  if (t.indexOf('пляж') !== -1 || t.indexOf('море') !== -1 || t.indexOf('купан') !== -1 || t.indexOf('волн') !== -1 || t.indexOf('сноркл') !== -1 || t.indexOf('побереж') !== -1) return 'day__icon_waves';
  if (t.indexOf('лодк') !== -1 || t.indexOf('катер') !== -1 || t.indexOf('яхт') !== -1 || t.indexOf('набереж') !== -1 || t.indexOf('порт') !== -1 || t.indexOf('круиз') !== -1 || t.indexOf('паром') !== -1 || t.indexOf('прогулка на') !== -1) return 'day__icon_ferry';
  if (t.indexOf('гор') !== -1 || t.indexOf('парк') !== -1 || t.indexOf('природ') !== -1 || t.indexOf('поход') !== -1 || t.indexOf('лес') !== -1 || t.indexOf('водопад') !== -1 || t.indexOf('пещер') !== -1 || t.indexOf('пикник') !== -1 || t.indexOf('сафари') !== -1) return 'day__icon_mountains';
  if (t.indexOf('спорт') !== -1 || t.indexOf('квадро') !== -1 || t.indexOf('серф') !== -1 || t.indexOf('дайв') !== -1 || t.indexOf('актив') !== -1 || t.indexOf('аренда') !== -1 || t.indexOf('велосипед') !== -1 || t.indexOf('самокат') !== -1 || t.indexOf('лошад') !== -1 || t.indexOf('парашют') !== -1 || t.indexOf('йог') !== -1) return 'day__icon_surf';
  if (t.indexOf('музе') !== -1 || t.indexOf('галер') !== -1 || t.indexOf('собор') !== -1 || t.indexOf('храм') !== -1 || t.indexOf('театр') !== -1 || t.indexOf('экскурс') !== -1 || t.indexOf('истори') !== -1 || t.indexOf('архитектур') !== -1 || t.indexOf('дворец') !== -1 || t.indexOf('крепост') !== -1 || t.indexOf('тур') !== -1 || t.indexOf('дегустац') !== -1) return 'day__icon_temple';
  return 'day__icon_castle';
}
