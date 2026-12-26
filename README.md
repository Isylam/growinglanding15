# Growing Landing

Учебный сайт «Обо мне», который растёт от лабораторной к лабораторной. Лабораторная №15: Fetch API, ES Modules и GitHub Pages.

Публичная ссылка: https://isylam.github.io/growinglanding15/

## Технологии

HTML, CSS, Vanilla JavaScript (ES Modules), Fetch API, JSONPlaceholder. Без React, SCSS, сторонних библиотек и `innerHTML` для карточек.

## Функционал

- проекты, услуги и отзывы загружаются из `data/*.json`;
- Blog: публикации, авторы и комментарии из JSONPlaceholder, поиск, фильтр по автору, «Показать ещё»;
- состояния Loading / Error / Empty / Success и кнопка «Повторить»;
- поиск с Debounce, фильтры, сортировка, избранное;
- тема, FAQ, слайдер отзывов, форма с валидацией и черновиком (отправка имитируется).

## Запуск

Открыть папку в VS Code и нажать **Open with Live Server** на `index.html`. Через `file://` сайт не заработает.

## Структура

| Файл | За что отвечает |
| --- | --- |
| `js/main.js` | точка входа |
| `js/api.js` | `requestJSON`, `loadJSON` |
| `js/content.js` | загрузка локальных данных, Retry |
| `js/state.js` | состояния разделов |
| `js/storage.js` | чтение и запись LocalStorage |
| `js/projects.js`, `services.js`, `reviews.js` | локальные разделы |
| `js/blog.js` | раздел Blog |
| `js/theme.js`, `faq.js`, `form.js`, `profile.js` | тема, FAQ, форма, профиль |
| `js/api-demo.js` | учебные GET, POST, PUT, PATCH, DELETE |

Проверка HTTP-методов (в Console открытого сайта):

```js
(await import("./js/api-demo.js")).demo()
```

JSONPlaceholder только имитирует изменения и не сохраняет их.

## Скриншоты

![Главный экран](images/screenshot-main.png)

![Проекты](images/screenshot-projects.png)
