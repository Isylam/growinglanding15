// Задания 04–07: локальные JSON, рендер, состояния и Retry
import { loadJSON } from "./api.js";
import { showState } from "./state.js";
import { setProjects } from "./projects.js";
import { setServices } from "./services.js";
import { setReviews } from "./reviews.js";

const sections = ["services", "projects", "reviews"];
const retryButtons = sections.map((name) => document.querySelector("#" + name + "-retry"));
let loading = false;

function loadContent() {
    return Promise.all([
        loadJSON("projects.json"),
        loadJSON("services.json"),
        loadJSON("reviews.json")
    ]);
}

function renderContent([projects, services, reviews]) {
    setProjects(projects);
    setServices(services);
    setReviews(reviews);

    const data = { projects, services, reviews };
    for (const name of sections) {
        showState(name, data[name].length === 0 ? "empty" : "success");
    }
}

export async function reload() {
    if (loading) return;
    loading = true;
    retryButtons.forEach((button) => (button.disabled = true));

    try {
        sections.forEach((name) => showState(name, "loading"));
        setReviews([]); // останавливаем слайдер на время загрузки
        renderContent(await loadContent());
    } catch (error) {
        sections.forEach((name) => showState(name, "error", error.message));
    } finally {
        loading = false;
        retryButtons.forEach((button) => (button.disabled = false));
    }
}

// один обработчик для всех кнопок «Повторить», добавляется один раз
retryButtons.forEach((button) => button.addEventListener("click", reload));
