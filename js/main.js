
/* dark mode toggle */
const themeBtn = document.querySelector("#themeBtn");

themeBtn.addEventListener("click", () => {
  const root = document.documentElement;
  const goDark = root.getAttribute("data-bs-theme") !== "dark";
  root.setAttribute("data-bs-theme", goDark ? "dark" : "light");
  themeBtn.textContent = goDark ? "Light mode" : "Dark mode";
  themeBtn.setAttribute("aria-pressed", goDark);
});

/* read more toggle */
const moreText = document.querySelector("#moreText");
const readMoreBtn = document.querySelector("#readMoreBtn");

if (readMoreBtn) {
  readMoreBtn.addEventListener("click", () => {
    const isHidden = moreText.classList.toggle("d-none");
    readMoreBtn.textContent = isHidden ? "Read more" : "Show less";
    readMoreBtn.setAttribute("aria-expanded", !isHidden);
  });
}

/* grabbing all elements from html files */
const projectList = document.querySelector("#projectList");
const aboutCard = document.querySelector("#aboutCard");
const detailsCard = document.querySelector("#detailsCard");

const savedCount = document.querySelector("#savedCount");
const savedIds = [];

const dialogTitle = document.querySelector("#projectDialogTitle");
const dialogMeta = document.querySelector("#projectDialogMeta");
const dialogText = document.querySelector("#projectDialogText");
const dialogTools = document.querySelector("#projectDialogTools");
const dialogLink = document.querySelector("#projectDialogLink");

/* functions to generate html for cards in card gallery */
function cardHTML(item) {
  return `
    <div class="col-12 md:col-6 lg:col-4">
      <article class="card h-100">
        <img src="${item.image}" class="card-img-top" alt="${item.imageAlt}">
        <div class="card-body">
          <div class="card-meta">
            <span class="badge badge-subtle theme-primary">${item.category}</span>
            <span>${item.format}</span>
          </div>
          <h3 class="card-title h5">${item.title}</h3>
          <p>${item.description}</p>
          <div class="card-actions">
            <button type="button" class="btn-outline theme-primary details-btn"
              data-bs-toggle="dialog" data-bs-target="#projectDialog"
              data-id="${item.id}">Details</button>
            <button type="button" class="btn-outline theme-primary save-btn"
              data-id="${item.id}" aria-pressed="false">Save</button>
          </div>
        </div>
      </article>
    </div>`;
}

/* function to generate html for about card */
function aboutCardHTML(info) {
  return `
    <aside class="card info-panel h-100" aria-label="About Julia">
      <div class="card-body">
        <h2 class="h4">${info.heading}</h2>
        <p>${info.text}</p>
        <dl>
          <dt>Status</dt>
          <dd>${info.status}</dd>
          <dt>Email</dt>
          <dd><a href="mailto:${info.email}">${info.email}</a></dd>
        </dl>
      </div>
    </aside>`;
}

/* function to generate html for project details card */
function detailsCardHTML(study) {
  return `
    <div class="card">
      <div class="card-body">
        <h2 class="h4">Project details</h2>
        <dl class="meta-list">
          ${study.meta.map(row => `<dt>${row.label}</dt><dd>${row.value}</dd>`).join("")}
        </dl>
        <h3 class="h5">Tools</h3>
        <ul class="tools-grid">
          ${study.tools.map(tool => `<li>${tool}</li>`).join("")}
        </ul>
      </div>
    </div>`;
}

/* populate html elements with data from js/data.js */

if (aboutCard) {
  aboutCard.innerHTML = aboutCardHTML(aboutInfo);
}

if (detailsCard) {
  detailsCard.innerHTML = detailsCardHTML(caseStudy);
}

if (projectList) {
  projectList.innerHTML = items.map(cardHTML).join("");

  /* event delegation for save and details buttons */
  projectList.addEventListener("click", event => {
    const saveBtn = event.target.closest(".save-btn");
    const detailsBtn = event.target.closest(".details-btn");

    if (saveBtn) {
      const id = Number(saveBtn.dataset.id);
      const isSaved = saveBtn.classList.toggle("is-saved");
      saveBtn.textContent = isSaved ? "Saved" : "Save";
      saveBtn.setAttribute("aria-pressed", isSaved);

      if (isSaved) {
        savedIds.push(id);
      } else {
        savedIds.splice(savedIds.indexOf(id), 1);
      }

      savedCount.textContent = savedIds.length;
    }

    if (detailsBtn) {
      const item = items.find(item => item.id === Number(detailsBtn.dataset.id));
      dialogTitle.textContent = item.title;
      dialogMeta.textContent = item.category + " | " + item.format;
      dialogText.textContent = item.description;
      dialogTools.textContent = "Tools: " + item.tools;
      dialogLink.href = item.page;
      dialogLink.hidden = item.page === "";
    }
  });
}

/* contact form character count */
const message = document.querySelector("#contactMessage");
const charCount = document.querySelector("#charCount");

if (message) {
  message.addEventListener("input", () => {
    charCount.textContent = message.value.length;
  });
}