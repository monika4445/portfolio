document.getElementById("year").textContent = new Date().getFullYear();

function renderSkills() {
    const grid = document.getElementById("skillsGrid");
    grid.innerHTML = CONFIG.skills
        .map(skill => `<span class="skill-tag">${skill}</span>`)
        .join("");
}

function renderProjects() {
    const grid = document.getElementById("projectsGrid");
    grid.innerHTML = CONFIG.projects
        .map(project => {
            const imageHtml = project.image
                ? `<div class="project-card__image"><img src="${project.image}" alt="${project.title}" loading="lazy"></div>`
                : `<div class="project-card__image">${project.title}</div>`;

            const tagsHtml = project.tags
                .map(tag => `<span class="project-card__tag">${tag}</span>`)
                .join("");

            const linksHtml = [
                project.github ? `<a href="${project.github}" target="_blank" rel="noopener" class="btn btn--outline btn--sm">GitHub</a>` : "",
                project.live ? `<a href="${project.live}" target="_blank" rel="noopener" class="btn btn--primary btn--sm">Live Demo</a>` : "",
            ].join("");

            return `
                <article class="project-card fade-in">
                    ${imageHtml}
                    <div class="project-card__body">
                        <h3 class="project-card__title">${project.title}</h3>
                        <p class="project-card__desc">${project.description}</p>
                        <div class="project-card__tags">${tagsHtml}</div>
                        <div class="project-card__links">${linksHtml}</div>
                    </div>
                </article>
            `;
        })
        .join("");
}

function setupThemeToggle() {
    const toggle = document.getElementById("themeToggle");
    const saved = localStorage.getItem("theme");
    if (saved) document.documentElement.setAttribute("data-theme", saved);

    toggle.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme");
        const next = current === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        localStorage.setItem("theme", next);
    });
}

function setupMobileNav() {
    const toggle = document.getElementById("navToggle");
    const menu = document.getElementById("navMenu");

    toggle.addEventListener("click", () => {
        menu.classList.toggle("open");
    });

    menu.querySelectorAll(".nav__link").forEach(link => {
        link.addEventListener("click", () => menu.classList.remove("open"));
    });
}

function setupScrollAnimations() {
    const observer = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.1 }
    );

    document.querySelectorAll(".fade-in").forEach(el => observer.observe(el));
}

function setupNavScroll() {
    const nav = document.getElementById("nav");
    let lastScroll = 0;

    window.addEventListener("scroll", () => {
        const current = window.scrollY;
        nav.style.transform = current > lastScroll && current > 100 ? "translateY(-100%)" : "translateY(0)";
        nav.style.transition = "transform 0.3s ease";
        lastScroll = current;
    });
}

renderSkills();
renderProjects();
setupThemeToggle();
setupMobileNav();
setupScrollAnimations();
setupNavScroll();
