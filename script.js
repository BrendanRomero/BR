const videos = [
  {
    id: "onhpSb-daAw",
    title: 'The Lightest, Brightest, Ultimate 7" Digital Dashboard Display - CD-7 Carbon',
    channel: "AEM Electronics",
    thumbnail: "./assets/videos/aem-cd7-dashboard.jpg",
    start: 0,
    type: "Product marketing",
    objective: "Show the display’s features and help potential customers understand how it fits their vehicle.",
    audience: "Automotive enthusiasts and vehicle builders",
    responsibility: "Production and video presentation",
    purpose: "Product education and consideration"
  },
  {
    id: "5eZhYwDxYPc",
    title: "Inside the $100 Million Disaster of Marvel's Blade",
    channel: "Cutshort",
    thumbnail: "https://i.ytimg.com/vi/5eZhYwDxYPc/hqdefault.jpg",
    start: 395,
    type: "Independent documentary",
    objective: "Explore the production history and challenges behind Marvel's Blade.",
    audience: "Film-history viewers and documentary audiences",
    responsibility: "Research, scripting, editing, and publication",
    purpose: "Audience growth and independent storytelling"
  },
  {
    id: "CVveszK5V2E",
    title: "Holley High Voltage 2021: 1972 Plymouth “Project Electrollite”",
    channel: "Holley",
    thumbnail: "https://i.ytimg.com/vi/CVveszK5V2E/hqdefault.jpg",
    start: 0,
    type: "Product education",
    objective: "Showcase the electrified 1972 Plymouth and Holley's high-voltage performance technology.",
    audience: "Automotive owners and EFI installers",
    responsibility: "Video production and instructional presentation",
    purpose: "Purchase support and product adoption"
  },
  {
    id: "WXwXaBu1uPU",
    title: "The $50 Million Disaster of James Cameron's Spider-Man",
    channel: "Cutshort",
    thumbnail: "./assets/videos/replacement-video.jpg",
    start: 1112,
    type: "Independent documentary",
    objective: "Research and tell the story behind an unproduced film project.",
    audience: "Film-history viewers and documentary audiences",
    responsibility: "Research, scripting, editing, and publication",
    purpose: "Audience growth and independent storytelling"
  },
  {
    id: "92sKxNWaXO4",
    title: "Live at SEMA: Electrifying a Vehicle in Just 3 Days",
    channel: "Ampere EV",
    thumbnail: "./assets/videos/ampere-sema-video.jpg",
    start: 578,
    type: "Event promotion",
    objective: "Document an accelerated vehicle-electrification project during SEMA.",
    audience: "Automotive professionals and EV industry audiences",
    responsibility: "Video planning, filming, and production",
    purpose: "Event coverage and brand visibility"
  },
  {
    id: "DyzXxzycXgk",
    title: "S3, E1 Mike Rowe Video Interview",
    channel: "The Truck Show Podcast",
    thumbnail: "./assets/videos/truck-show-mike-rowe.jpg",
    start: 1670,
    type: "Promotional interview",
    objective: "Present an interview segment featuring Mike Rowe for a truck-industry podcast audience.",
    audience: "Truck enthusiasts and workforce-focused viewers",
    responsibility: "Interview production and final video presentation",
    purpose: "Editorial engagement and audience interest"
  }
];

const videoGrid = document.querySelector("#video-grid");
const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-nav");
const toolkitGrid = document.querySelector("#toolkit-grid");

const toolkitCategories = [
  { title: "Paid media", tools: ["Google Ads", "Meta Ads", "YouTube Ads", "TikTok Ads", "LinkedIn Ads"] },
  { title: "Analytics", tools: ["Google Analytics 4", "YouTube Analytics", "Looker Studio", "Google Tag Manager", "Microsoft Excel", "Tableau"] },
  { title: "Search and research", tools: ["Semrush", "Google Trends", "Google Search Console"] },
  { title: "Social and publishing", tools: ["YouTube Studio", "Buffer", "Hootsuite", "Later"] },
  { title: "Email and CRM", tools: ["HubSpot", "Mailchimp", "ActiveCampaign", "Klaviyo", "Salesforce", "Marketo"] },
  { title: "Video and design", tools: ["Adobe Premiere Pro", "Adobe After Effects", "Adobe Photoshop", "Adobe Audition", "Adobe Illustrator", "Canva", "CapCut"] },
  { title: "Project and operations", tools: ["Notion", "Asana", "Slack"] },
  { title: "AI and workflow", tools: ["Claude", "Gemini"] }
];

toolkitGrid.replaceChildren(...toolkitCategories.map(({ title, tools }) => {
  const category = document.createElement("article");
  category.className = "toolkit-category";

  const categoryTitle = document.createElement("h3");
  categoryTitle.className = "toolkit-category-title";
  categoryTitle.textContent = title;

  const list = document.createElement("ul");
  tools.forEach((tool) => {
    const item = document.createElement("li");
    item.textContent = tool;
    list.append(item);
  });

  category.append(categoryTitle, list);
  return category;
}));

document.querySelector("#year").textContent = new Date().getFullYear();

function createTextElement(tagName, className, text) {
  const element = document.createElement(tagName);
  element.className = className;
  element.textContent = text;
  return element;
}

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
    createTextElement("h3", "video-title", video.title),
    createTextElement("p", "video-type", video.type),
    createTextElement("p", "video-description", video.objective)
  );
  figure.append(poster, caption);
  videoGrid.append(figure);
});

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
