// Начало 12 лабы
// 1
let projects = [];

const projectsList = document.querySelector("#projects-list");
const categoryButtons = document.querySelectorAll(".category");
const techSelect = document.querySelector("#tech");
const sortSelect = document.querySelector("#sort");
const countElement = document.querySelector("#count");
const emptyState = document.querySelector("#empty-state");
const showMoreButton = document.querySelector("#show-more");


let category = "all";
let technology = "all";
let sortBy = "default";
let limit = 4;
let query = "";

// 14 лаба 4
const allowedCategories = [...categoryButtons].map(function (button) {
    return button.dataset.category;
});
const allowedTechnologies = [...techSelect.options].map(function (option) {
    return option.value;
});
const allowedSorts = [...sortSelect.options].map(function (option) {
    return option.value;
});


function readJSON(key, fallback) {
    try {
        const raw = localStorage.getItem(key);
        return raw === null ? fallback : JSON.parse(raw);
    } catch (error) {
        return fallback;
    }
}

function saveFilters() {
    localStorage.setItem("filters", JSON.stringify({ category, technology, sortBy }));
}

function restoreFilters() {
    const saved = readJSON("filters", {}) ?? {};

    if (allowedCategories.includes(saved.category)) category = saved.category;
    if (allowedTechnologies.includes(saved.technology)) technology = saved.technology;
    if (allowedSorts.includes(saved.sortBy)) sortBy = saved.sortBy;

    techSelect.value = technology;
    sortSelect.value = sortBy;
    categoryButtons.forEach(function (button) {
        button.classList.toggle("active", button.dataset.category === category);
    });
}

// 14 лаба 7
let favorites = readJSON("favorites", []);
if (!Array.isArray(favorites)) {
    favorites = [];
}

function toggleFavorite(id) {
    if (favorites.includes(id)) {
        favorites = favorites.filter(function (item) {
            return item !== id;
        });
    } else {
        favorites.push(id);
    }

    localStorage.setItem("favorites", JSON.stringify(favorites));
    updateProjects();

    const sameHeart = projectsList.querySelector('[data-favorite-id="' + id + '"]');
    if (sameHeart) sameHeart.focus();
}

// 14 лаба 8
let onlyFavorites = false;
const favoritesToggle = document.querySelector("#favorites-toggle");
const favoritesCount = document.querySelector("#favorites-count");

function filterFavorites(items) {
    return onlyFavorites
        ? items.filter(function (project) {
            return favorites.includes(project.id);
        })
        : items;
}

function updateFavoritesCount() {
    favoritesCount.textContent = favorites.length;
}

// 13 лаба 3–4
function searchProjects(projectsToSearch, searchQuery = "") {
    const text = searchQuery.trim().toLowerCase();

    return projectsToSearch.filter(function (project) {
        return project.title.toLowerCase().includes(text) ||
            project.description.toLowerCase().includes(text) ||
            project.technologies.some(function (tech) {
                return tech.toLowerCase().includes(text);
            });
    });
}

// 7
function createProjectCard(project) {
    const card = document.createElement("article");
    card.classList.add("project-card");

    const image = document.createElement("img");
    image.classList.add("project-image");
    image.src = project.image;
    image.alt = project.title;

    const content = document.createElement("div");
    content.classList.add("project-content");

    const title = document.createElement("h3");
    title.textContent = project.title;

    const description = document.createElement("p");
    description.classList.add("project-description");
    description.textContent = project.description;

    const technologies = document.createElement("div");
    technologies.classList.add("project-technologies");

    project.technologies.forEach(function (tech) {
        const tag = document.createElement("span");
        tag.classList.add("project-tag");
        tag.textContent = tech;
        technologies.appendChild(tag);
    });

    const details = document.createElement("div");
    details.classList.add("project-details");

    const rating = document.createElement("span");
    rating.textContent = "★ " + project.rating + " / 5";

    const year = document.createElement("span");
    year.textContent = String(project.year);

    details.appendChild(rating);
    details.appendChild(year);

    content.appendChild(title);
    content.appendChild(description);
    content.appendChild(technologies);
    content.appendChild(details);

    card.appendChild(image);
    card.appendChild(content);

    // 14 лаба, задание 7: кнопка-сердечко
    const isFavorite = favorites.includes(project.id);
    const heart = document.createElement("button");
    heart.type = "button";
    heart.classList.add("favorite-button");
    heart.dataset.favoriteId = project.id;
    heart.textContent = isFavorite ? "♥" : "♡";
    heart.setAttribute("aria-pressed", String(isFavorite));
    heart.setAttribute("aria-label", "Избранное: " + project.title);
    heart.addEventListener("click", function () {
        toggleFavorite(project.id);
    });
    card.appendChild(heart);

    return card;
}

// 8
function renderProjects(projectsToRender, limit = 4) {
    projectsList.textContent = "";

    const visibleProjects = projectsToRender.slice(0, limit);

    visibleProjects.forEach(function (project) {
        projectsList.appendChild(createProjectCard(project));
    });
}

// 9
function filterProjects(projectsToFilter, selectedCategory = "all") {
    if (selectedCategory === "all") {
        return projectsToFilter;
    }

    return projectsToFilter.filter(function (project) {
        return project.category === selectedCategory;
    });
}

// 10
function filterByTechnology(projectsToFilter, selectedTechnology = "all") {
    if (selectedTechnology === "all") {
        return projectsToFilter;
    }

    return projectsToFilter.filter(function (project) {
        return project.technologies.includes(selectedTechnology);
    });
}

// 11
function sortProjects(projectsToSort, selectedSort = "default") {
    const sortedProjects = [...projectsToSort];

    if (selectedSort === "title-asc") {
        sortedProjects.sort(function (a, b) {
            return a.title.localeCompare(b.title, "ru");
        });
    } else if (selectedSort === "title-desc") {
        sortedProjects.sort(function (a, b) {
            return b.title.localeCompare(a.title, "ru");
        });
    } else if (selectedSort === "rating") {
        sortedProjects.sort(function (a, b) {
            return b.rating - a.rating;
        });
    } else if (selectedSort === "year") {
        sortedProjects.sort(function (a, b) {
            return b.year - a.year;
        });
    }

    return sortedProjects;
}

// 12
function updateCounter(count) {
    const displayedCount = Math.min(count, limit);
    countElement.textContent =
        "Найдено: " + count + " из " + projects.length +
        " | Отображается: " + displayedCount;
}

// 14
function updateEmptyState(filteredProjects) {
    const isEmpty = filteredProjects.length === 0;

    emptyState.classList.toggle("hidden", !isEmpty);
    showMoreButton.hidden = limit >= filteredProjects.length;
}

// 15
function updateProjects() {
    let filteredProjects = searchProjects(projects, query);
    filteredProjects = filterProjects(filteredProjects, category);
    filteredProjects = filterByTechnology(filteredProjects, technology);
    filteredProjects = filterFavorites(filteredProjects);
    filteredProjects = sortProjects(filteredProjects, sortBy);

    updateFavoritesCount();
    renderProjects(filteredProjects, limit);
    updateCounter(filteredProjects.length);
    updateEmptyState(filteredProjects);
}


categoryButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        category = button.dataset.category;
        limit = 4;

        categoryButtons.forEach(function (categoryButton) {
            categoryButton.classList.remove("active");
        });

        button.classList.add("active");
        saveFilters();
        updateProjects();
    });
});


techSelect.addEventListener("change", function () {
    technology = techSelect.value;
    limit = 4;
    saveFilters();
    updateProjects();
});


sortSelect.addEventListener("change", function () {
    sortBy = sortSelect.value;
    limit = 4;
    saveFilters();
    updateProjects();
});

// 13
function showMore() {
    limit += 4;
    updateProjects();
}

showMoreButton.addEventListener("click", showMore);

// 14 лаба 8
favoritesToggle.addEventListener("click", function () {
    onlyFavorites = !onlyFavorites;
    limit = 4;
    favoritesToggle.classList.toggle("active", onlyFavorites);
    favoritesToggle.setAttribute("aria-pressed", String(onlyFavorites));
    updateProjects();
});

// 13 лаба 2 и 5
const searchInput = document.querySelector("#project-search");
const clearSearchButton = document.querySelector("#clear-search");

function changeQuery() {
    query = searchInput.value;
    limit = 4;
    updateProjects();
}

// 14 лаба 11
function debounce(fn, delay = 300) {
    let timerId;
    return (...args) => {
        clearTimeout(timerId);
        timerId = setTimeout(() => fn(...args), delay);
    };
}

const delayedUpdate = debounce(updateProjects, 300);

searchInput.addEventListener("input", () => {
    query = searchInput.value;
    limit = 4;
    delayedUpdate();
});

clearSearchButton.addEventListener("click", function () {
    searchInput.value = "";
    changeQuery();
    searchInput.focus();
});

// Конец 12 лабы

export function setProjects(data) {
    projects = data;
    limit = 4;
    updateProjects();
}