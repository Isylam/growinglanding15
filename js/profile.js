// Данные и блоки из лабораторных 6–10 и 14 (профиль, навыки, уровень, счётчик)
const developer = {
    name: "Ичам",
    position: "JS-разработчик",
    age: 18,
    projectCount: 9,
    completedProjects: 6,
    monthsLearning: 6,
    isAvailable: true,
    isStudent: true,
    contacts: {
        email: "icham@example.com",
        phone: "+8 800 555 3535",
        city: "Бишкек"
    },
    skills: ["HTML", "CSS", "JavaScript", "Git", "Figma"]
};

const bio = "Меня зовут Ичам. Что я люблю и не люблю - этого я вам не скажу. И о мечте говорить тоже нет смысла. А любимых занятий у меня много.";
const projectName = "Growing Landing";

function setText(selector, value) {
    document.querySelector(selector).textContent = value;
}

function renderSkills(skills) {
    const container = document.querySelector("#skills-list");
    container.replaceChildren();

    for (const skill of skills) {
        const tag = document.createElement("span");
        tag.classList.add("skill-item");
        tag.textContent = skill;
        container.appendChild(tag);
    }

    setText("#skills-count", skills.length);
}

function renderProfile() {
    setText("#profile-name", developer.name);
    setText("#profile-profession", developer.position);
    setText("#profile-city", developer.contacts.city);
    setText("#profile-age", developer.age + " лет");
    setText("#profile-status", developer.isAvailable ? "Свободен" : "Занят");
    setText("#profile-avatar", developer.name[0]);
    setText("#profile-bio", bio);

    setText("#stat-total", developer.projectCount);
    setText("#stat-completed", developer.completedProjects);
    setText("#stat-average", (developer.projectCount / developer.monthsLearning).toFixed(1));
    setText("#stat-months", developer.monthsLearning);

    setText("#info-name", developer.name);
    setText("#info-profession", developer.position.toLowerCase());
    setText("#info-city", developer.contacts.city);
    setText("#info-email", developer.contacts.email);
    setText("#info-phone", developer.contacts.phone);
    setText("#info-age", developer.age + " лет");
    setText("#info-student", developer.isStudent ? "Да" : "Нет");
    setText("#info-project", projectName.toUpperCase());
    setText("#sentence-concat", "Меня зовут " + developer.name + ". Я живу в городе " + developer.contacts.city + ".");
}

function getLevel(count) {
    if (count < 0) return "Ошибка: некорректное количество проектов!";
    if (count === 0) return "Нет проектов";
    if (count <= 2) return "Новичок";
    if (count <= 5) return "Начинающий разработчик";
    if (count <= 10) return "Продвинутый разработчик";
    return "Опытный разработчик";
}

function getCategory(type) {
    switch (type) {
        case "web":
            return ["Веб-сайт", "Создание сайтов и веб-приложений для бизнеса и портфолио", "Интернет-магазин"];
        case "mobile":
            return ["Мобильное приложение", "Приложения для смартфонов", "Приложение доставки"];
        case "game":
            return ["Игра", "Разработка компьютерных игр", "2D-платформер"];
        case "design":
            return ["UX/UI дизайн", "Дизайн интерфейсов", "Макет в Figma"];
        case "other":
            return ["Другое", "Другие цифровые проекты", "Собственный проект"];
        default:
            return ["Категория не найдена", "—", "—"];
    }
}

// Лабораторная №7
function renderLevel() {
    const projectsCount = developer.projectCount;
    const experience = developer.monthsLearning;
    const age = developer.age;
    const userRole = "student";
    const isRegistered = true;
    const basePrice = 10000;

    const level = getLevel(projectsCount);
    const isAdult = age >= 18;
    const adultText = isAdult ? "Совершеннолетний" : "Несовершеннолетний";

    let juniorText = "Пока не может претендовать на Junior";
    if (projectsCount < 0) {
        juniorText = "Невозможно определить: ошибка в данных";
    } else if (isAdult && experience >= 6 && projectsCount >= 3) {
        juniorText = "Может претендовать на Junior";
    }

    let accessText = "Доступ разрешён";
    if (!isRegistered) {
        accessText = "Доступ запрещён (Сначала зарегистрируйтесь!)";
    } else if (!isAdult) {
        accessText = "Доступ запрещён (Только с 18 лет!)";
    } else if (userRole !== "student" && userRole !== "teacher") {
        accessText = "Доступ запрещён (нужен статус student или teacher)";
    }

    let percent = 0;
    if (userRole === "student") percent = 30;
    else if (userRole === "teacher") percent = 20;

    const amount = basePrice * percent / 100;
    const finalText = basePrice - amount + " сом";

    setText("#t1-projects", projectsCount);
    setText("#t1-experience", experience);
    setText("#t1-age", age);
    setText("#t1-adult", adultText);
    setText("#t1-level", level);
    setText("#t1-junior", juniorText);

    setText("#t2-role", userRole);
    setText("#t2-registered", isRegistered ? "Да" : "Нет");
    setText("#t2-age", age);
    setText("#t2-base", basePrice + " сом");
    setText("#t2-access", accessText);
    setText("#t2-percent", percent + "%");
    setText("#t2-amount", amount + " сом");
    setText("#t2-final", finalText);

    const [name, description, example] = getCategory(document.querySelector("#projectType").value);
    setText("#t3-name", name);
    setText("#t3-description", description);
    setText("#t3-example", example);

    setText("#t4-name", developer.name);
    setText("#t4-age", age + " лет (" + adultText.toLowerCase() + ")");
    setText("#t4-projects", projectsCount);
    setText("#t4-experience", experience + " мес.");
    setText("#t4-level", level);
    setText("#t4-junior", juniorText);
    setText("#t4-category", name);
    setText("#t4-description", description);
    setText("#t4-example", example);
    setText("#t4-access", accessText);
    setText("#t4-base", basePrice + " сом");
    setText("#t4-discount", percent + "% (" + amount + " сом)");
    setText("#t4-final", finalText);
    setText("#t4-status", projectsCount >= 7 ? "Завершён" : "В разработке");
}

// Лабораторная №14: счётчик загрузок вкладки
function countVisit() {
    const visits = Number(sessionStorage.getItem("visits") ?? 0) + 1;
    sessionStorage.setItem("visits", String(visits));
    setText("#visits-count", visits);
}

export function initProfile() {
    renderProfile();
    renderSkills(developer.skills);
    renderLevel();
    countVisit();
}
