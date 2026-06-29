(() => {
  const SKILLS = [
    { category: "Frontend", items: ["HTML", "CSS", "JavaScript", "React", "Responsive Design"] },
    { category: "Backend", items: ["Python", "MySQL", "Node.js"] },
    { category: "UI/UX", items: ["Figma", "Wireframing", "Prototyping", "Design Systems"] },
    { category: "AI & Cloud", items: ["Prompt Engineering", "LLM", "AWS", "Google Cloud"] },
  ];

  const PROJECTS = [
    { title: "Portfolio Website", desc: "Award-winning personal portfolio with 3D graphics.", tech: ["React", "Three.js", "Tailwind"] },
    { title: "SetupMyMenu Dashboard", desc: "Comprehensive dashboard for restaurant management.", tech: ["React", "Node.js", "MySQL"] },
    { title: "AI Chatbot", desc: "Intelligent assistant utilizing LLM APIs.", tech: ["Python", "OpenAI", "React"] },
    { title: "Restaurant Analytics App", desc: "Data visualization for hospitality businesses.", tech: ["React", "D3.js", "AWS"] },
  ];

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Cursor
  const cursor = document.getElementById("custom-cursor");
  const cursorDot = document.getElementById("custom-cursor-dot");
  let x = 0,
    y = 0;
  function onMove(e) {
    x = e.clientX;
    y = e.clientY;
    if (cursor) {
      cursor.style.transform = `translate(${x}px, ${y}px)`;
    }
    if (cursorDot) {
      cursorDot.style.transform = `translate(${x}px, ${y}px)`;
    }
  }
  window.addEventListener("mousemove", onMove, { passive: true });

  // Smooth scroll to top on logo click
  const logoHome = document.getElementById("logoHome");
  if (logoHome) {
    logoHome.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  // Render skills
  const skillsGrid = document.getElementById("skillsGrid");
  if (skillsGrid) {
    skillsGrid.innerHTML = SKILLS.map((g) => {
      return `
        <div class="glass-card skillCard">
          <h3>${escapeHtml(g.category)}</h3>
          <ul>
            ${g.items
              .map(
                (s) => `
                <li class="skillItem"><span class="skillDot" aria-hidden="true"></span>${escapeHtml(s)}</li>
              `
              )
              .join("")}
          </ul>
        </div>
      `;
    }).join("");
  }

  // Render projects
  const projectsGrid = document.getElementById("projectsGrid");
  if (projectsGrid) {
    projectsGrid.innerHTML = PROJECTS.map((p) => {
      return `
        <article class="glass-card projectCard">
          <div class="projectBanner"></div>
          <div class="projectBody">
            <h3>${escapeHtml(p.title)}</h3>
            <p>${escapeHtml(p.desc)}</p>
            <div class="techRow">
              ${p.tech.map((t) => `<span class="techTag">${escapeHtml(t)}</span>`).join("")}
            </div>
            <div class="projectActions">
              <button class="actionBtn" type="button">View Demo</button>
              <button class="actionBtn ghost" type="button">GitHub</button>
            </div>
          </div>
        </article>
      `;
    }).join("");
  }

  // Contact form (simplified)
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");
  const sendBtn = document.getElementById("sendBtn");

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (sendBtn) sendBtn.disabled = true;
      if (formStatus) formStatus.textContent = "Sending...";

      setTimeout(() => {
        if (formStatus) formStatus.textContent = "Message Sent!";
        if (sendBtn) sendBtn.disabled = false;
        contactForm.reset();
        setTimeout(() => {
          if (formStatus) formStatus.textContent = "";
        }, 2500);
      }, 1200);
    });
  }

  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = String(str);
    return div.innerHTML;
  }
})();

