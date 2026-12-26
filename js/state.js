// Задание 06. Общая функция состояний: loading, error, empty, success
export function showState(section, state, message = "") {
    const status = document.querySelector("#" + section + "-status");
    const retry = document.querySelector("#" + section + "-retry");
    const content = document.querySelector("#" + section + "-content");

    const texts = {
        loading: "Загрузка...",
        error: "Не удалось загрузить данные. " + message,
        empty: "Пока здесь ничего нет.",
        success: ""
    };

    status.textContent = texts[state];
    status.hidden = state === "success";
    retry.hidden = state !== "error";
    content.hidden = state !== "success";
}
