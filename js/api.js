// Задание 03. Универсальная загрузка
export async function requestJSON(url, options) {
    const response = await fetch(url, options);

    // fetch не считает 404 или 500 ошибкой, поэтому проверяем сами
    if (!response.ok) {
        throw new Error("HTTP " + response.status);
    }

    return response.json();
}

export function loadJSON(file) {
    return requestJSON("./data/" + file);
}
