const projects = [
  {
    title: "Multi-channel PPC portfolio",
    category: "Paid Media",
    brand: "Breadcrumb Consulting",
    role: "Paid Media & Content Specialist",
    result: "Managed $20,000 monthly across eight accounts on Google, Meta, and LinkedIn; lowered CPA by 8%.",
    url: "#contact",
    link: "Discuss this work"
  },
  {
    title: "GA4 conversion reporting",
    category: "Paid Media",
    brand: "Breadcrumb Consulting",
    role: "Paid Media & Content Specialist",
    result: "Built conversion tracking and dashboards across eight accounts for CPL, ROI, and ROAS visibility.",
    url: "#contact",
    link: "Discuss this work"
  },
  {
    title: "Repeatable content planning",
    category: "Content Marketing",
    brand: "Breadcrumb Consulting",
    role: "Paid Media & Content Specialist",
    result: "Created multi-channel calendars and weekly CTR/ROI reports; contributed to 30% engagement growth.",
    url: "#contact",
    link: "Discuss this work"
  },
  {
    title: "Weekly long-form video program",
    category: "Content Marketing",
    brand: "Holley Performance Products",
    role: "Digital Marketing Specialist",
    result: "Led pre-production through post-production for videos averaging 50,000 views.",
    url: "#contact",
    link: "Discuss this work"
  },
  {
    title: "Cross-channel audience growth",
    category: "Video",
    brand: "Holley Performance Products",
    role: "Digital Marketing Specialist",
    result: "Managed 400,000+ followers across four channels and grew the audience 28% through daily testing.",
    url: "#contact",
    link: "Discuss this work"
  },
  {
    title: "Independent documentary channel",
    category: "Video",
    brand: "Cutshort",
    role: "Creator & Producer",
    result: "Built 100,000+ subscribers and 17M+ lifetime views; improved thumbnail CTR from 2% to 6.1%.",
    url: "https://www.youtube.com/@Cutshort",
    link: "View channel"
  }
];

const videos = [
  {
    id: "onhpSb-daAw",
    title: 'The Lightest, Brightest, Ultimate 7" Digital Dashboard Display - CD-7 Carbon',
    channel: "AEM Electronics",
    thumbnail: "./assets/videos/aem-cd7-dashboard.jpg",
    start: 0
  },
  {
    id: "mNOYS-duUJY",
    title: "EV Electrical Systems BASICS!",
    channel: "AEM Electronics",
    thumbnail: "./assets/videos/aem-ev-systems-basics.jpg",
    start: 57
  },
  {
    id: "g4c9CNUGCsI",
    title: "Holley Sniper 2 EFI: Your Complete Installation Guide To Sniper 2",
    channel: "Holley",
    thumbnail: "./assets/videos/holley-sniper-installation.jpg",
    start: 0
  },
  {
    id: "5eZhYwDxYPc",
    title: "Inside the $100 Million Disaster of Marvel's Blade",
    channel: "Cutshort",
    thumbnail: "./assets/videos/cutshort-blade-video.jpg",
    start: 187
  },
  {
    id: "92sKxNWaXO4",
    title: "Live at SEMA: Electrifying a Vehicle in Just 3 Days",
    channel: "Ampere EV",
    thumbnail: "./assets/videos/ampere-sema-video.jpg",
    start: 578
  },
  {
    id: "DyzXxzycXgk",
    title: "S3, E1 Mike Rowe Video Interview",
    channel: "The Truck Show Podcast",
    thumbnail: "./assets/videos/truck-show-mike-rowe.jpg",
    start: 1670
  }
];

const writingSamples = [
  { title: "$20,000 in monthly PPC managed", date: "Breadcrumb", outlet: "8 client accounts", url: "#contact", action: "Paid media" },
  { title: "30% engagement increase", date: "Content", outlet: "Multi-channel campaigns", url: "#contact", action: "Strategy" },
  { title: "400,000+ social followers managed", date: "Holley", outlet: "28% audience growth", url: "#contact", action: "Social" },
  { title: "17M+ documentary views", date: "Cutshort", outlet: "100K+ subscribers", url: "https://www.youtube.com/@Cutshort", action: "View channel" }
];

const projectGrid = document.querySelector("#project-grid");
const videoGrid = document.querySelector("#video-grid");
const writingList = document.querySelector("#writing-list");
const filterButtons = document.querySelectorAll(".filter-button");
const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-nav");

document.querySelector("#year").textContent = new Date().getFullYear();

function createTextElement(tagName, className, text) {
  const element = document.createElement(tagName);
  element.className = className;
  element.textContent = text;
  return element;
}

function renderProjects(category = "All") {
  const visibleProjects = category === "All"
    ? projects
    : projects.filter((project) => project.category === category);

  projectGrid.replaceChildren(...visibleProjects.map((project, index) => {
    const card = document.createElement("article");
    card.className = "project-card";

    const number = createTextElement("span", "project-number", String(index + 1).padStart(2, "0"));
    const tag = createTextElement("span", "project-category", project.category);
    const title = createTextElement("h3", "project-title", project.title);
    const brand = createTextElement("p", "project-brand", project.brand);
    const role = createTextElement("p", "project-role", project.role);
    const result = createTextElement("p", "project-result", project.result);
    const link = createTextElement("a", "project-link", `${project.link} ↗`);
    link.href = project.url || "#contact";
    link.setAttribute("aria-label", `${project.link}: ${project.title}`);
    if (project.url.startsWith("http")) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }

    card.append(number, tag, title, brand, role, result, link);
    return card;
  }));
  projectGrid.setAttribute("aria-busy", "false");
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((filterButton) => {
      filterButton.setAttribute("aria-pressed", String(filterButton === button));
    });
    renderProjects(button.dataset.filter);
  });
});

videos.forEach((video, index) => {
  const figure = document.createElement("figure");
  figure.className = "video-card";
  const poster = document.createElement("button");
  poster.className = "video-poster";
  poster.type = "button";
  poster.setAttribute("aria-label", `Play ${video.title}${video.start ? ` at ${video.start} seconds` : ""}`);

  const thumbnail = document.createElement("img");
  thumbnail.className = "video-thumbnail";
  thumbnail.src = video.thumbnail;
  thumbnail.alt = "";
  thumbnail.loading = "lazy";
  thumbnail.decoding = "async";

  const playIcon = createTextElement("span", "video-play", "▶");
  playIcon.setAttribute("aria-hidden", "true");
  poster.append(thumbnail, playIcon);

  if (video.start > 0) {
    const timestamp = createTextElement("span", "video-timestamp", `${Math.floor(video.start / 60)}:${String(video.start % 60).padStart(2, "0")}`);
    timestamp.setAttribute("aria-hidden", "true");
    poster.append(timestamp);
  }

  poster.addEventListener("click", () => {
    const frame = document.createElement("iframe");
    const startParam = video.start > 0 ? `&start=${video.start}` : "";
    frame.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(video.id)}?autoplay=1&rel=0&playsinline=1${startParam}`;
    frame.title = video.title;
    frame.loading = "lazy";
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    frame.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    frame.allowFullscreen = true;
    poster.replaceWith(frame);
    frame.focus();
  });

  const caption = document.createElement("figcaption");
  caption.className = "video-caption";
  caption.append(
    createTextElement("span", "video-channel", video.channel),
    createTextElement("h3", "video-title", video.title)
  );
  figure.append(poster, caption);
  videoGrid.append(figure);
});

writingSamples.forEach((sample, index) => {
  const item = document.createElement("li");
  item.className = "writing-item";
  item.append(
    createTextElement("span", "writing-number", String(index + 1).padStart(2, "0")),
    createTextElement("span", "writing-date", sample.date),
    createTextElement("span", "writing-outlet", sample.outlet)
  );
  const link = createTextElement("a", "writing-link", sample.title);
  link.href = sample.url || "#contact";
  link.setAttribute("aria-label", `${sample.action}: ${sample.title}`);
  const action = createTextElement("span", "writing-action", `${sample.action} ↗`);
  if (sample.url.startsWith("http")) {
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  }
  link.append(action);
  item.append(link);
  writingList.append(item);
});

renderProjects();

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation" : "Close navigation");
  navigation.classList.toggle("is-open", !isExpanded);
});

navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    navigation.classList.remove("is-open");
  }
});
