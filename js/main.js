(function () {
  const DATA = window.SIDEWALK_DATA || [];
  const homeView = document.getElementById("home");
  const storyView = document.getElementById("story");
  const storyContent = document.getElementById("storyContent");
  const overlay = document.getElementById("mapOverlay");
  const cardGrid = document.getElementById("cardGrid");

  // ---- Build map hotspots ----
  DATA.forEach((s) => {
    const spot = document.createElement("button");
    spot.className = "hotspot";
    spot.style.left = s.hotspot.x + "%";
    spot.style.top = s.hotspot.y + "%";
    spot.setAttribute("aria-label", s.nameVi);
    spot.innerHTML = `
      <span class="pulse"></span>
      <span class="dot"></span>
      <span class="tip">
        <strong>${s.nameVi}</strong>
        <em>${s.teaser}</em>
      </span>`;
    spot.addEventListener("click", () => goToStory(s.id));
    overlay.appendChild(spot);
  });

  // ---- Build story cards ----
  DATA.forEach((s) => {
    const card = document.createElement("button");
    card.className = "story-card";
    card.innerHTML = `
      <span class="card-vi">${s.nameVi}</span>
      <span class="card-en">${s.nameEn}</span>
      <span class="card-teaser">${s.teaser}</span>
      <span class="card-go">Enter the story &rarr;</span>`;
    card.addEventListener("click", () => goToStory(s.id));
    cardGrid.appendChild(card);
  });

  // ---- Routing ----
  function goToStory(id) {
    if (location.hash !== "#" + id) {
      location.hash = id;
    } else {
      render();
    }
  }

  function render() {
    const id = location.hash.replace("#", "");
    const story = DATA.find((s) => s.id === id);
    if (story) {
      renderStory(story);
      homeView.classList.add("hidden");
      storyView.classList.remove("hidden");
      window.scrollTo(0, 0);
    } else {
      storyView.classList.add("hidden");
      homeView.classList.remove("hidden");
      // release video resources
      storyContent.innerHTML = "";
    }
  }

  function p(arr) {
    return arr.map((t) => `<p>${t}</p>`).join("");
  }

  function renderStory(s) {
    storyContent.innerHTML = `
      <header class="story-hero">
        <div class="container">
          <p class="story-vi">${s.nameVi}</p>
          <h1 class="story-title">${s.title}</h1>
          <p class="story-sub">${s.sub}</p>
        </div>
      </header>

      <section class="story-section">
        <div class="container narrow">
          <h2 class="block-head">Opening Scene</h2>
          <div class="prose">${p(s.opening)}</div>
        </div>
      </section>

      <section class="story-section dark">
        <div class="container">
          <h2 class="block-head">${s.embedHtml ? "360° Space" : "3D Space"}</h2>
          <p class="block-intro">${s.space}</p>
          ${s.embedHtml ? s.embedHtml : `
          <model-viewer
            class="model"
            src="${s.model}"
            alt="3D scan of ${s.nameVi}"
            camera-controls
            touch-action="pan-y"
            auto-rotate
            shadow-intensity="1"
            exposure="1"
            ar
            loading="lazy">
            <div class="model-loading" slot="poster">Loading 3D model…</div>
          </model-viewer>
          `}
        </div>
      </section>

      <section class="story-section">
        <div class="container narrow">
          <h2 class="block-head">Video Interview</h2>
          <p class="block-intro">${s.interviewIntro}</p>
          <div class="video-wrap">
            <video controls preload="metadata" playsinline>
              <source src="${s.video}" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </section>

      <section class="story-section">
        <div class="container narrow">
          <h2 class="block-head">Story</h2>
          <div class="prose">${p(s.story)}</div>
        </div>
      </section>

      <section class="story-section reflection">
        <div class="container narrow">
          <h2 class="block-head">Reflection</h2>
          <div class="prose"><p>${s.reflection}</p></div>
        </div>
      </section>

      <nav class="story-nav">
        <div class="container">
          <button class="back-btn-inline" data-back>&larr; Return to map</button>
          <button class="next-btn" data-next="${nextId(s.id)}">Next story &rarr;</button>
        </div>
      </nav>
    `;

    storyContent.querySelectorAll("[data-back]").forEach((b) =>
      b.addEventListener("click", () => (location.hash = ""))
    );
    const nextBtn = storyContent.querySelector("[data-next]");
    if (nextBtn) nextBtn.addEventListener("click", () => goToStory(nextBtn.dataset.next));
  }

  function nextId(id) {
    const i = DATA.findIndex((s) => s.id === id);
    return DATA[(i + 1) % DATA.length].id;
  }

  document.getElementById("backBtn").addEventListener("click", () => (location.hash = ""));

  // Scroll cue: smooth scroll to narrative
  const cue = document.getElementById("scrollCue");
  if (cue) {
    cue.addEventListener("click", () =>
      window.scrollTo({ top: window.innerHeight, behavior: "smooth" })
    );
  }

  window.addEventListener("hashchange", render);
  render();
})();
