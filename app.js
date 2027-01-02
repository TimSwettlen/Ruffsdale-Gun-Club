(() => {
  const data = window.clubContent;
  const $ = (selector) => document.querySelector(selector);
  const make = (tag, cls, text) => {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text !== undefined) el.textContent = text;
    return el;
  };
  const localDate = (value) => new Date(`${value}T12:00:00`);
  const fmt = (value, options) => localDate(value).toLocaleDateString("en-US", options);
  const today = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/New_York", year: "numeric", month: "2-digit", day: "2-digit"
  }).format(new Date());

  // Responsive navigation
  const menu = $("#menu-toggle");
  const nav = $("#primary-nav");
  menu.addEventListener("click", () => {
    const open = menu.getAttribute("aria-expanded") === "true";
    menu.setAttribute("aria-expanded", String(!open));
    nav.classList.toggle("nav-open", !open);
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    menu.setAttribute("aria-expanded", "false");
    nav.classList.remove("nav-open");
  }));

  // Event calendar
  const eventMap = new Map();
  data.events.forEach(event => {
    if (!eventMap.has(event.date)) eventMap.set(event.date, []);
    eventMap.get(event.date).push(event);
  });
  let shownMonth = new Date(`${today.slice(0, 7)}-01T12:00:00`);
  const monthLabel = $("#calendar-month");
  const grid = $("#calendar-grid");
  const eventList = $("#event-list");

  function renderMonth() {
    const year = shownMonth.getFullYear();
    const month = shownMonth.getMonth();
    monthLabel.textContent = shownMonth.toLocaleDateString("en-US", { month: "long", year: "numeric" });
    grid.replaceChildren();
    const firstDay = new Date(year, month, 1).getDay();
    const days = new Date(year, month + 1, 0).getDate();
    const prevDays = new Date(year, month, 0).getDate();
    for (let i = 0; i < 42; i++) {
      const dayNum = i - firstDay + 1;
      const inMonth = dayNum >= 1 && dayNum <= days;
      const actualDay = inMonth ? dayNum : (dayNum < 1 ? prevDays + dayNum : dayNum - days);
      const cellDate = new Date(year, month + (dayNum < 1 ? -1 : dayNum > days ? 1 : 0), actualDay);
      const key = `${cellDate.getFullYear()}-${String(cellDate.getMonth()+1).padStart(2,"0")}-${String(cellDate.getDate()).padStart(2,"0")}`;
      const cell = make("div", `calendar-day${inMonth ? "" : " outside"}${key === today ? " today" : ""}`);
      const number = make("span", "day-number", String(actualDay));
      cell.append(number);
      const dayEvents = eventMap.get(key) || [];
      if (dayEvents.length) {
        const eventButton = make("button", "calendar-event-dot", `${dayEvents.length} event${dayEvents.length > 1 ? "s" : ""}`);
        eventButton.type = "button";
        eventButton.setAttribute("aria-label", `${dayEvents.length} event on ${fmt(key, {month:"long",day:"numeric"})}`);
        eventButton.addEventListener("click", () => {
          const target = document.getElementById("event-list");
          target.scrollIntoView({ behavior: "smooth", block: "center" });
          target.querySelectorAll(".event-item").forEach(item => item.classList.remove("event-highlight"));
          const match = [...target.querySelectorAll(".event-item")].find(item => item.dataset.date === key);
          if (match) match.classList.add("event-highlight");
        });
        cell.append(eventButton);
      }
      grid.append(cell);
    }
  }
  $("#prev-month").addEventListener("click", () => { shownMonth = new Date(shownMonth.getFullYear(), shownMonth.getMonth()-1, 1); renderMonth(); });
  $("#next-month").addEventListener("click", () => { shownMonth = new Date(shownMonth.getFullYear(), shownMonth.getMonth()+1, 1); renderMonth(); });
  renderMonth();

  // Upcoming events, including today
  const upcoming = data.events.filter(e => e.date >= today).sort((a,b) => a.date.localeCompare(b.date));
  upcoming.forEach(event => {
    const item = make("article", `event-item${event.provisional ? " provisional" : ""}`);
    item.dataset.date = event.date;
    const dateBox = make("div", "event-date");
    dateBox.append(make("span", "", fmt(event.date, {month:"short"})), make("strong", "", fmt(event.date, {day:"numeric"})));
    const body = make("div", "event-info");
    body.append(make("h4", "", event.title), make("p", "", event.description));
    item.append(dateBox, body, make("span", "event-time", event.time));
    eventList.append(item);
  });
  if (!upcoming.length) $("#event-note").textContent = "No upcoming dates have been posted. Please check back or contact the club.";

  // News cards
  const viewer = $("#viewer");
  function image(name, caption) {
    const img = make("img");
    img.src = `assets/${name}.webp`;
    img.alt = caption;
    img.loading = "lazy";
    return img;
  }
  function showPhoto(name, caption) {
    $("#large").src = `assets/${name}.webp`;
    $("#large").alt = caption;
    $("#photo-caption").textContent = caption;
    viewer.showModal();
  }
  data.news.forEach(news => {
    const article = make("article", "news-card");
    const imageButton = make("button", "news-image");
    imageButton.type = "button";
    imageButton.setAttribute("aria-label", `Enlarge photograph for ${news.title}`);
    imageButton.append(image(news.image, news.title));
    imageButton.addEventListener("click", () => showPhoto(news.image, news.title));
    const body = make("div", "news-body");
    if (news.date) body.append(make("p", "eyebrow", fmt(news.date, {month:"long",day:"numeric",year:"numeric"})));
    body.append(make("h3", "", news.title), make("p", "", news.description));
    article.append(imageButton, body);
    $("#news-list").append(article);
  });

  // Gallery
  data.photos.forEach(photo => {
    const button = make("button", "gallery-item");
    button.type = "button";
    button.append(image(photo.image, photo.caption), make("span", "", photo.caption));
    button.addEventListener("click", () => showPhoto(photo.image, photo.caption));
    $("#gallery").append(button);
  });
  $("#close").addEventListener("click", () => viewer.close());
  viewer.addEventListener("click", event => { if (event.target === viewer) viewer.close(); });
})();