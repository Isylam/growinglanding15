import { loadJSON } from "./api.js";
import { setProjects } from "./projects.js";
import { setServices } from "./services.js";
import { setReviews } from "./reviews.js";
import { initTheme } from "./theme.js";
import { initFAQ } from "./faq.js";
import { initForm } from "./form.js";

async function init() {
    initTheme();
    initFAQ();
    initForm();
    
    try {
        const [projects, services, reviews] = await Promise.all([
            loadJSON("data/projects.json"),
            loadJSON("data/services.json"),
            loadJSON("data/reviews.json")
        ]);

        setProjects(projects);
        setServices(services);
        setReviews(reviews);

        console.log("Проекты загружены:", projects);
        console.log("Услуги загружены:", services);
        console.log("Отзывы загружены:", reviews);

    } catch (error) {
        console.error("Ошибка загрузки данных:", error);
    }
}

init();