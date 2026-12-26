
let reviews = [];
let currentIndex = 0;

function renderSlide() {
    if (reviews.length === 0) return;

    const review = reviews[currentIndex];
    const ratingEl = document.querySelector("#review-rating");

    document.querySelector("#review-text").textContent = review.text;
    document.querySelector("#review-author").textContent = review.author;

    ratingEl.textContent =
        "★".repeat(review.rating) + "☆".repeat(5 - review.rating);

    ratingEl.setAttribute("aria-label", "Оценка " + review.rating + " из 5");

    document.querySelector("#review-counter").textContent =
        String(currentIndex + 1).padStart(2, "0") +
        " / " +
        String(reviews.length).padStart(2, "0");
}

function nextSlide() {
    if (reviews.length === 0) return;
    currentIndex = (currentIndex + 1) % reviews.length;
    renderSlide();
}

function prevSlide() {
    if (reviews.length === 0) return;
    currentIndex = (currentIndex - 1 + reviews.length) % reviews.length;
    renderSlide();
}

const slider = document.querySelector(".slider");
let intervalId = null;

function startSlider() {
    if (intervalId !== null || reviews.length <= 1) return;

    intervalId = setInterval(nextSlide, 5000);
}

function stopSlider() {
    clearInterval(intervalId);
    intervalId = null;
}

document.querySelector(".slider-prev").addEventListener("click", prevSlide);
document.querySelector(".slider-next").addEventListener("click", nextSlide);

slider.addEventListener("mouseenter", stopSlider);
slider.addEventListener("mouseleave", startSlider);

export function setReviews(data) {
    reviews = data;
    currentIndex = 0;

    stopSlider(); // пустой массив или новые данные: старый интервал не нужен
    renderSlide();
    startSlider();
}
