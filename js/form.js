let sending = false;
let contactForm;
let nameInput;
let emailInput;
let phoneInput;
let serviceSelect;
let messageInput;
let agreementInput;
let messageCount;
let formStatus;
let spinner;
let statusText;
let sendBtn;

const nameRe = /^[\p{L}]+(?:[ -][\p{L}]+)*$/u;
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRe = /^\+996\d{9}$/;


function showResult(input, message) {
    const error = document.querySelector("#" + input.id + "-error");

    error.textContent = message;
    input.classList.toggle("invalid", message !== "");
    input.classList.toggle("valid", message === "");
    input.setAttribute("aria-invalid", String(message !== ""));

    return message === "";
}


function validateName() {
    const value = nameInput.value.trim();
    const valid = value.length >= 2 && value.length <= 50 && nameRe.test(value);

    return showResult(nameInput, valid ? "" : "Введите имя: от 2 до 50 букв");
}


function validateEmail() {
    const valid = emailRe.test(emailInput.value.trim());

    return showResult(emailInput, valid ? "" : "Введите корректный email");
}


function validatePhone() {
    const phone = phoneInput.value.trim().replace(/[\s()-]/g, "");
    const valid = phoneRe.test(phone);

    return showResult(phoneInput, valid ? "" : "Введите номер: +996 и 9 цифр");
}

function formatPhone(value) {
    const text = value.trim();

    if (["+", "+9", "+99", "+996"].includes(text)) {
        return text;
    }

    if (text.startsWith("+") && !text.startsWith("+996")) {
        return text;
    }

    let digits = text.replace(/\D/g, "");

    if (text.startsWith("+996") || (digits.startsWith("996") && digits.length >= 12)) {
        digits = digits.slice(3);
    }

    digits = digits.slice(0, 9);

    let result = digits ? `+996 (${digits.slice(0, 3)}` : "";

    if (digits.length > 3) result += `) ${digits.slice(3, 6)}`;
    if (digits.length > 6) result += `-${digits.slice(6, 9)}`;

    return result;
}


function validateService() {
    return showResult(
        serviceSelect,
        serviceSelect.value ? "" : "Выберите услугу"
    );
}


function validateMessage() {
    const length = messageInput.value.trim().length;
    const valid = length >= 10 && length <= 500;

    return showResult(
        messageInput,
        valid ? "" : "Сообщение: от 10 до 500 символов"
    );
}


function validateAgreement() {
    return showResult(
        agreementInput,
        agreementInput.checked ? "" : "Нужно ваше согласие"
    );
}


function updateMessageCount() {
    messageCount.textContent = messageInput.value.length;
}


function clearFormState() {
    for (const [input] of checks) {
        input.classList.remove("valid", "invalid");
        input.removeAttribute("aria-invalid");

        document.querySelector("#" + input.id + "-error").textContent = "";
    }

    messageCount.textContent = "0";
}


let checks = [];


function setState(type, message = "") {
    formStatus.classList.remove("loading", "success", "error");
    formStatus.classList.add(type);

    formStatus.hidden = false;
    spinner.hidden = type !== "loading";
    statusText.textContent = message;

    sendBtn.disabled = type === "loading";
}


function hideStatus() {
    if (sending) return;

    formStatus.hidden = true;
    formStatus.classList.remove("loading", "success", "error");
    statusText.textContent = "";
}


function sendForm(success = true) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (success) {
                resolve("Заявка принята!");
            } else {
                reject(new Error("Ошибка отправки"));
            }
        }, 2000);
    });
}

export function initForm() {
    contactForm = document.querySelector("#contact-form");
    nameInput = document.querySelector("#name");
    emailInput = document.querySelector("#email");
    phoneInput = document.querySelector("#phone");
    serviceSelect = document.querySelector("#service");
    messageInput = document.querySelector("#message");
    agreementInput = document.querySelector("#agreement");
    messageCount = document.querySelector("#message-count");
    formStatus = document.querySelector("#form-status");
    spinner = formStatus.querySelector(".spinner");
    statusText = document.querySelector("#status-text");
    sendBtn = document.querySelector("#send-btn");


    phoneInput.addEventListener("input", () => {
        phoneInput.value = formatPhone(phoneInput.value);
    });


    messageInput.addEventListener("input", updateMessageCount);


    messageInput.value = localStorage.getItem("draft") ?? "";
    updateMessageCount();

    messageInput.addEventListener("input", () => {
        localStorage.setItem("draft", messageInput.value);
    });


    checks = [
        [nameInput, validateName],
        [emailInput, validateEmail],
        [phoneInput, validatePhone],
        [serviceSelect, validateService],
        [messageInput, validateMessage],
        [agreementInput, validateAgreement]
    ];

    for (const [input, validate] of checks) {
        input.addEventListener("input", () => {
            hideStatus();

            if (input.classList.contains("invalid")) {
                validate();
            }
        });
    }


    contactForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        if (sending) return;

        const results = [
            validateName(),
            validateEmail(),
            validatePhone(),
            validateService(),
            validateMessage(),
            validateAgreement()
        ];

        if (!results.every(Boolean)) {
            hideStatus();
            return;
        }

        const data = Object.fromEntries(new FormData(contactForm));

        console.log("Данные формы:", data);

        sending = true;
        setState("loading", "Отправляем...");

        try {
            const result = await sendForm(Math.random() > 0.3);

            contactForm.reset();
            clearFormState();

            localStorage.removeItem("draft");

            setState(
                "success",
                result + " Спасибо, " + data.name.trim() + "!"
            );

        } catch (err) {
            setState("error", err.message);

        } finally {
            sending = false;
            sendBtn.disabled = false;
        }
    });
}

export function orderService(serviceValue) {
    if (!serviceSelect) return;

    serviceSelect.value = serviceValue;

    hideStatus();

    if (serviceSelect.classList.contains("invalid")) {
        validateService();
    }

    document.querySelector("#contact-section").scrollIntoView({
        behavior: "smooth"
    });

    nameInput.focus({ preventScroll: true });
}