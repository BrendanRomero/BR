const projects = [
  {
    title: "Independent documentary channel",
    category: "Video",
    brand: "Cutshort",
    role: "Video · independent",
    topRight: "Cutshort · 2019 – present",
    result: "Researched, scripted, edited, and published every video, and A/B tested titles and thumbnails on all of them.",
    url: "https://www.youtube.com/@Cutshort",
    link: "View channel",
    layout: "cutshort",
    metrics: [
      { value: "17M+", label: "lifetime views" },
      { value: "100K+", label: "subscribers" },
      { value: "2% → 6.1%", label: "click-through rate" }
    ]
  },
  {
    title: "Multi-channel PPC portfolio",
    category: "Paid Media",
    brand: "Breadcrumb Consulting",
    role: "Paid media · Breadcrumb Consulting",
    result: "Moved budget by CPA across Google, Meta, and LinkedIn and cut CPA 8%.",
    url: "#contact",
    link: "Discuss this work",
    layout: "ppc",
    metric: "$20K",
    metricLabel: "managed per month, 8 accounts"
  },
  {
    title: "Repeatable content planning",
    category: "Content Marketing",
    brand: "Breadcrumb Consulting",
    role: "Paid media · Breadcrumb Consulting",
    result: "Created multi-channel calendars and weekly CTR/ROI reports; contributed to 30% engagement growth.",
    url: "#contact",
    link: "Discuss this work",
    layout: "compact",
    metric: "+30%",
    metricLabel: "engagement across platforms",
    cardTitle: "Content planning and GA4 reporting",
    cardDescription: "Repeatable content calendars, plus conversion dashboards showing CPL, ROI, and ROAS."
  },
  {
    title: "Weekly long-form video",
    category: "Video",
    brand: "Holley Performance Products",
    role: "Video · Holley Performance Products",
    result: "Led pre-production through post-production for videos averaging 50,000 views.",
    url: "#contact",
    link: "Discuss this work",
    layout: "compact",
    metric: "50K",
    metricLabel: "average views per video",
    cardTitle: "Weekly long-form video",
    cardDescription: "Led every video from pre-production through post."
  },
  {
    title: "Cross-channel audience growth",
    category: "Content Marketing",
    brand: "Holley Performance Products",
    role: "Content · Holley Performance Products",
    result: "Managed 400,000+ followers across four channels and grew the audience 28% through daily testing.",
    url: "#contact",
    link: "Discuss this work",
    layout: "compact",
    metric: "+28%",
    metricLabel: "follower growth on 400K+ base",
    cardTitle: "Cross-channel audience growth",
    cardDescription: "Posted daily across four channels, testing short video, live, and infographics."
  },
  {
    title: "JBCI Construction brand development",
    category: "Content Marketing",
    brand: "JBCI Construction",
    role: "Brand development · JBCI Construction",
    result: "Dedicated brand development case study placeholder.",
    url: "#contact",
    link: "Add case study",
    layout: "compact",
    metric: "Case study",
    metricLabel: "Brand scope and outcomes to be documented",
    cardTitle: "JBCI Construction brand development",
    cardDescription: "Placeholder for a dedicated brand case study covering visual identity, messaging, and marketing materials."
  }
];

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
    id: "mNOYS-duUJY",
    title: "EV Electrical Systems BASICS!",
    channel: "AEM Electronics",
    thumbnail: "./assets/videos/aem-ev-systems-basics.jpg",
    start: 57,
    type: "Educational content",
    objective: "Explain EV electrical systems in an accessible, practical format.",
    audience: "EV builders, technicians, and technical learners",
    responsibility: "Script development and video production",
    purpose: "Category education and brand expertise"
  },
  {
    id: "g4c9CNUGCsI",
    title: "Holley Sniper 2 EFI: Your Complete Installation Guide To Sniper 2",
    channel: "Holley",
    thumbnail: "./assets/videos/holley-sniper-installation.jpg",
    start: 0,
    type: "Product education",
    objective: "Walk viewers through installation and setup so they can understand the complete process.",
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

const projectGrid = document.querySelector("#project-grid");
const videoGrid = document.querySelector("#video-grid");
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

  projectGrid.classList.toggle("is-filtered", category !== "All");
  projectGrid.replaceChildren(...visibleProjects.map((project) => {
    const card = document.createElement("article");
    card.className = `project-card project-card-${project.layout || "compact"}`;

    const header = document.createElement("div");
    header.className = "project-card-header";
    header.append(createTextElement("p", "project-category", project.role));
    if (project.topRight) {
      header.append(createTextElement("p", "project-category project-category-right", project.topRight));
    }

    if (project.layout === "cutshort") {
      const metrics = document.createElement("div");
      metrics.className = "project-metrics";
      project.metrics.forEach((item) => {
        const metric = document.createElement("div");
        metric.className = "project-metric";
        metric.append(
          createTextElement("strong", "project-metric-value", item.value),
          createTextElement("span", "project-metric-label", item.label)
        );
        metrics.append(metric);
      });
      const title = createTextElement("h3", "project-title", "Independent documentary channel");
      const description = createTextElement("p", "project-result", project.result);
      const link = createTextElement("a", "project-link", `${project.link} ↗`);
      link.href = project.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      card.append(header, metrics, title, description, link);
      return card;
    }

    if (project.layout === "ppc") {
      const metric = document.createElement("div");
      metric.className = "project-metric project-metric-main";
      metric.append(
        createTextElement("strong", "project-metric-value", project.metric),
        createTextElement("span", "project-metric-label", project.metricLabel)
      );
      const title = createTextElement("h3", "project-title", project.title);
      const description = createTextElement("p", "project-result", project.result);
      const link = createTextElement("a", "project-link", `${project.link} ↗`);
      link.href = project.url;
      card.append(header, metric, title, description, link);
      return card;
    }

    const metric = document.createElement("div");
    metric.className = "project-metric project-metric-main";
    metric.append(
      createTextElement("strong", "project-metric-value", project.metric),
      createTextElement("span", "project-metric-label", project.metricLabel)
    );
    const title = createTextElement("h3", "project-title", project.cardTitle);
    const description = createTextElement("p", "project-result", project.cardDescription);
    const link = createTextElement("a", "project-link", `${project.link} ↗`);
    link.href = project.url || "#contact";
    card.append(header, metric, title, description, link);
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
    createTextElement("h3", "video-title", video.title),
    createTextElement("p", "video-type", video.type),
    createTextElement("p", "video-description", video.objective)
  );
  const context = document.createElement("dl");
  context.className = "video-context";
  [
    ["Audience", video.audience],
    ["My role", video.responsibility],
    ["Purpose", video.purpose]
  ].forEach(([term, detail]) => {
    const group = document.createElement("div");
    group.append(
      createTextElement("dt", "video-context-term", term),
      createTextElement("dd", "video-context-detail", detail)
    );
    context.append(group);
  });
  caption.append(context);
  figure.append(poster, caption);
  videoGrid.append(figure);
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
