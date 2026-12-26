
export function initFAQ() {
    const questions = document.querySelectorAll(".faq-question");

    for (const button of questions) {
        button.addEventListener("click", () => {
            const item = button.closest(".faq-item");
            const wasOpen = item.classList.contains("active");

            for (const other of questions) {
                other.closest(".faq-item").classList.remove("active");
                other.setAttribute("aria-expanded", "false");
                other.querySelector(".faq-icon").textContent = "+";
            }

            if (!wasOpen) {
                item.classList.add("active");
                button.setAttribute("aria-expanded", "true");
                button.querySelector(".faq-icon").textContent = "−";
            }
        });
    }
}
