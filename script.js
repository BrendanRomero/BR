const projects = [
  {
    title: "Placeholder: launch content hub",
    category: "Content Marketing",
    brand: "AEM Electronics",
    role: "[Your role]",
    result: "[Add a one-line result supported by verified data.]",
    url: "#contact"
  },
  {
    title: "Placeholder: product education series",
    category: "Content Marketing",
    brand: "Holley Performance Products",
    role: "[Your role]",
    result: "[Add a one-line result supported by verified data.]",
    url: "#contact"
  },
  {
    title: "Placeholder: company announcement",
    category: "PR",
    brand: "Apollo Aero",
    role: "[Your role]",
    result: "[Add a one-line result supported by verified data.]",
    url: "#contact"
  },
  {
    title: "Placeholder: media relations campaign",
    category: "PR",
    brand: "Workforce Training Associates",
    role: "[Your role]",
    result: "[Add a one-line result supported by verified data.]",
    url: "#contact"
  },
  {
    title: "Placeholder: customer story film",
    category: "Video",
    brand: "JBCI Construction",
    role: "[Your role]",
    result: "[Add a one-line result supported by verified data.]",
    url: "#contact"
  },
  {
    title: "Placeholder: channel video campaign",
    category: "Video",
    brand: "AEM Electronics",
    role: "[Your role]",
    result: "[Add a one-line result supported by verified data.]",
    url: "#contact"
  }
];

const videos = [
  { id: "VIDEO_ID_1", title: "Video placeholder 01" },
  { id: "VIDEO_ID_2", title: "Video placeholder 02" },
  { id: "VIDEO_ID_3", title: "Video placeholder 03" }
];

const writingSamples = [
  { title: "[Press release or article title]", date: "[Month YYYY]", outlet: "AEM Electronics", url: "#contact" },
  { title: "[Press release or article title]", date: "[Month YYYY]", outlet: "Holley Performance Products", url: "#contact" },
  { title: "[Press release or article title]", date: "[Month YYYY]", outlet: "Apollo Aero", url: "#contact" },
  { title: "[Press release or article title]", date: "[Month YYYY]", outlet: "Workforce Training Associates", url: "#contact" }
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
    const link = createTextElement("a", "project-link", "Replace with project link ↗");
    link.href = project.url || "#contact";
    link.setAttribute("aria-label", `Replace with a project link for ${project.title}`);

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
  const frame = document.createElement("iframe");
  frame.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(video.id)}?rel=0`;
  frame.title = video.title;
  frame.loading = "lazy";
  frame.referrerPolicy = "strict-origin-when-cross-origin";
  frame.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
  frame.allowFullscreen = true;
  const caption = createTextElement("figcaption", "video-caption", `Video ${String(index + 1).padStart(2, "0")} · Replace placeholder ID`);
  figure.append(frame, caption);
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
  link.setAttribute("aria-label", `Replace with article link: ${sample.title}`);
  const action = createTextElement("span", "writing-action", "Replace link ↗");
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
