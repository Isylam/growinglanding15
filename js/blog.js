// Задания 09–10. Blog: публикации, авторы и комментарии
import { requestJSON } from "./api.js";
import { showState } from "./state.js";

const base = "https://jsonplaceholder.typicode.com";
const searchInput = document.querySelector("#blog-search");
const authorSelect = document.querySelector("#blog-author");
const list = document.querySelector("#blog-list");
const moreButton = document.querySelector("#blog-more");
const noResults = document.querySelector("#blog-no-results");
const retryButton = document.querySelector("#blog-retry");

let posts = [];
let users = [];
let limit = 6;
let loading = false;
// карточка создаётся один раз, поэтому комментарии не теряются при поиске
const cards = new Map();

function filterPosts(query, authorId) {
    return posts.filter((post) =>
        post.title.toLowerCase().includes(query.trim().toLowerCase()) &&
        (authorId === "all" || post.userId === Number(authorId))
    );
}

function createElement(tag, className, text = "") {
    const element = document.createElement(tag);
    element.className = className;
    element.textContent = text;
    return element;
}

function createComments(postId) {
    const area = createElement("div", "comments");
    const status = createElement("p", "load-status");
    const retry = createElement("button", "retry-button", "Повторить");
    const items = createElement("div", "comments-list");
    let pending = false;
    let loaded = false;

    status.setAttribute("role", "status");
    retry.type = "button";
    area.hidden = true;
    area.append(status, retry, items);

    async function load() {
        if (pending || loaded) return;
        pending = true;
        retry.hidden = true;
        status.hidden = false;
        status.textContent = "Загрузка комментариев...";

        try {
            const comments = await requestJSON(base + "/posts/" + postId + "/comments");

            items.replaceChildren();
            for (const comment of comments) {
                const item = createElement("div", "comment");
                item.append(
                    createElement("strong", "comment-name", comment.name),
                    createElement("p", "comment-body", comment.body)
                );
                items.appendChild(item);
            }

            loaded = true;
            status.hidden = comments.length > 0;
            status.textContent = comments.length > 0 ? "" : "Комментариев пока нет.";
        } catch (error) {
            status.textContent = "Не удалось загрузить комментарии. " + error.message;
            retry.hidden = false;
        } finally {
            pending = false;
        }
    }

    retry.addEventListener("click", load);

    return { area, load };
}

function createBlogCard(post, author) {
    const card = createElement("article", "blog-card");
    const button = createElement("button", "read-more", "Читать подробнее");
    const comments = createComments(post.id);

    button.type = "button";
    button.setAttribute("aria-expanded", "false");
    button.addEventListener("click", () => {
        const open = comments.area.hidden;
        comments.area.hidden = !open;
        button.textContent = open ? "Свернуть" : "Читать подробнее";
        button.setAttribute("aria-expanded", String(open));
        if (open) comments.load();
    });

    card.append(
        createElement("h3", "blog-title", post.title),
        createElement("p", "blog-body", post.body),
        createElement("p", "blog-author-name", author?.name ?? "Неизвестный автор"),
        button,
        comments.area
    );

    return card;
}

function renderBlog() {
    const filtered = filterPosts(searchInput.value, authorSelect.value);

    list.replaceChildren();
    for (const post of filtered.slice(0, limit)) {
        if (!cards.has(post.id)) {
            const author = users.find((user) => user.id === post.userId);
            cards.set(post.id, createBlogCard(post, author));
        }
        list.appendChild(cards.get(post.id));
    }

    noResults.hidden = filtered.length > 0;
    moreButton.hidden = limit >= filtered.length;
}

function fillAuthors() {
    const all = document.createElement("option");
    all.value = "all";
    all.textContent = "Все авторы";
    authorSelect.replaceChildren(all);

    for (const user of users) {
        const option = document.createElement("option");
        option.value = user.id;
        option.textContent = user.name;
        authorSelect.appendChild(option);
    }
}

export async function loadBlog() {
    if (loading) return;
    loading = true;
    retryButton.disabled = true;
    showState("blog", "loading");

    try {
        [posts, users] = await Promise.all([
            requestJSON(base + "/posts"),
            requestJSON(base + "/users")
        ]);

        cards.clear();
        limit = 6;
        fillAuthors();
        renderBlog();
        showState("blog", posts.length === 0 ? "empty" : "success");
    } catch (error) {
        showState("blog", "error", error.message);
    } finally {
        loading = false;
        retryButton.disabled = false;
    }
}

function resetAndRender() {
    limit = 6;
    renderBlog();
}

searchInput.addEventListener("input", resetAndRender);
authorSelect.addEventListener("change", resetAndRender);
moreButton.addEventListener("click", () => {
    limit += 6;
    renderBlog();
});
retryButton.addEventListener("click", loadBlog);
