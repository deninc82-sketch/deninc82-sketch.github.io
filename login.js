'use strict';

const loginModal = document.getElementById('loginModal');
const openLoginBtn = document.getElementById('openLoginBtn');
const logoutBtn = document.getElementById('logoutBtn');
const closeModalBtn = document.getElementById('closeModalBtn');
const cancelBtn = document.getElementById('cancelBtn');
const loginForm = document.getElementById('loginForm');
const statusMessage = document.getElementById('statusMessage');

// Функція відкриття модального вікна
function openModal() {
    loginModal.classList.add('open');
}

// Функція закриття модального вікна та очищення форми
function closeModal() {
    loginModal.classList.remove('open');
    loginForm.reset();
}

// Оновлення інтерфейсу залежно від статусу авторизації
function updateAuthUI(username) {
    if (username) {
        statusMessage.textContent = `Вітаємо, ${username}! Ви успішно авторизовані.`;
        openLoginBtn.classList.add('hide');
        logoutBtn.classList.remove('hide');
    } else {
        statusMessage.textContent = 'Ви не авторизовані.';
        openLoginBtn.classList.remove('hide');
        logoutBtn.classList.add('hide');
    }
}

// 1. Перевірка при завантаженні сторінки через подію DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
    const savedUser = localStorage.getItem('authUser') || sessionStorage.getItem('authUser');

    if (savedUser) {
        updateAuthUI(savedUser);
    } else {
        updateAuthUI(null);
        // За бажанням можна одразу відкривати модальне вікно для неавторизованого користувача:
        openModal();
    }
});

// Відкриття модального вікна по кнопці
openLoginBtn.addEventListener('click', openModal);

// Закриття модального вікна по кнопці "Х" та кнопці "Відмінити"
closeModalBtn.addEventListener('click', closeModal);
cancelBtn.addEventListener('click', closeModal);

// Закриття при кліку поза межами модального вікна
loginModal.addEventListener('click', (event) => {
    if (event.target === loginModal) {
        closeModal();
    }
});

// Обробка відправки форми ("Увійти")
loginForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const loginValue = document.getElementById('loginInput').value.trim();
    const passwordValue = document.getElementById('passwordInput').value.trim();
    const rememberMe = document.getElementById('rememberMe').checked;

    if (!loginValue || !passwordValue) {
        alert('Будь ласка, заповніть усі поля.');
        return;
    }

    // Якщо обрано "Запам'ятати мене" — зберігаємо у localStorage, інакше — у sessionStorage
    if (rememberMe) {
        localStorage.setItem('authUser', loginValue);
    } else {
        sessionStorage.setItem('authUser', loginValue);
    }

    updateAuthUI(loginValue);
    closeModal();
});

// Вихід із системи
logoutBtn.addEventListener('click', () => {
    localStorage.removeItem('authUser');
    sessionStorage.removeItem('authUser');
    updateAuthUI(null);
});
