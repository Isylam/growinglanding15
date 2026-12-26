export async function requestJSON(url, options = {}) {
    const response = await fetch(url, options);

    if (!response.ok) {
        throw new Error("Ошибка HTTP: " + response.status);
    }

    return await response.json();
}

export async function loadJSON(file) {
    return await requestJSON(file);
}
