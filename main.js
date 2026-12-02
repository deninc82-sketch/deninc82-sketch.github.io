'use strict';

// Знаходимо блок сповіщення (alert)
const alertBox = document.getElementById('alert') || document.querySelector('.alert');

// Допоміжна функція для очищення попередніх класів кольору alert
function resetAlertClasses() {
    alertBox.classList.remove(
        'alert-primary',
        'alert-secondary',
        'alert-success',
        'alert-danger',
        'alert-warning',
        'alert-info'
    );
}

// 1. Кнопка btn-primary (подія onclick)
const btnPrimary = document.querySelector('.btn-primary');
btnPrimary.onclick = function () {
    resetAlertClasses();
    alertBox.classList.add('alert-primary');
    alertBox.textContent = 'A simple primary alert—check it out!';
};

// 2. Кнопка btn-secondary (прослуховувач click)
const btnSecondary = document.querySelector('.btn-secondary');
btnSecondary.addEventListener('click', function () {
    resetAlertClasses();
    alertBox.classList.add('alert-primary'); // За умовою завдання додається alert-primary
    alertBox.textContent = 'A simple secondary alert—check it out!';
});

// 3 та 4. Кнопка btn-success (події mouseover та mouseout)
const btnSuccess = document.querySelector('.btn-success');

btnSuccess.addEventListener('mouseover', function () {
    resetAlertClasses();
    alertBox.classList.add('alert-success');
    alertBox.textContent = 'A simple success alert—check it out!';
});

btnSuccess.addEventListener('mouseout', function () {
    alertBox.classList.remove('alert-success');
    alertBox.textContent = '';
});

// 5. Кнопка btn-danger (події focus та focusout)
const btnDanger = document.querySelector('.btn-danger');

btnDanger.addEventListener('focus', function () {
    resetAlertClasses();
    alertBox.classList.add('alert-danger');
    alertBox.textContent = 'A simple danger alert—check it out!';
});

btnDanger.addEventListener('focusout', function () {
    alertBox.classList.remove('alert-danger');
    alertBox.textContent = '';
});

// 6. Перемикання теми (кнопки btn-dark та btn-light)
const btnDark = document.querySelector('.btn-dark');
const btnLight = document.querySelector('.btn-light');

function toggleMode() {
    document.body.classList.toggle('dark-mode');

    if (document.body.classList.contains('dark-mode')) {
        btnLight.classList.remove('hide');
        btnDark.classList.add('hide');
    } else {
        btnDark.classList.remove('hide');
        btnLight.classList.add('hide');
    }
}

btnDark.addEventListener('click', toggleMode);
btnLight.addEventListener('click', toggleMode);

// 7. Кнопка btn-info (подія keypress та клавіша Enter)
const btnInfo = document.querySelector('.btn-info');

btnInfo.addEventListener('keypress', function (event) {
    if (event.key === 'Enter') {
        event.preventDefault();
        resetAlertClasses();
        alertBox.classList.add('alert-info');
        alertBox.textContent = 'A simple info alert—check it out!';
    }
});

// 8. Пошук усіх карток .card та виведення .card-title у консоль через цикл for
const cards = document.querySelectorAll('.card');

for (let i = 0; i < cards.length; i++) {
    const title = cards[i].querySelector('.card-title');
    console.log(title.textContent);
}

// 9. Додавання обробника click на кожну кнопку .add-to-cart всередині .card
for (let i = 0; i < cards.length; i++) {
    const addToCartBtn = cards[i].querySelector('.add-to-cart');
    const title = cards[i].querySelector('.card-title');

    addToCartBtn.addEventListener('click', function (event) {
        event.preventDefault(); // Запобігаємо переходу за посиланням href="#"
        console.log(title.textContent);
    });
}
