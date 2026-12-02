document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.querySelector('.menu-toggle');
    const navigation = document.querySelector('.navigation');
    const bookingForm = document.querySelector('.booking-form');
    const formMessage = document.querySelector('.form-message');

    const API_URL = 'https://noire-api.anma80945.workers.dev';

    // МОБИЛЬНОЕ МЕНЮ

    if (menuToggle && navigation) {
        menuToggle.setAttribute('aria-expanded', 'false');

        menuToggle.addEventListener('click', () => {
            navigation.classList.toggle('active');

            const isOpen = navigation.classList.contains('active');

            menuToggle.setAttribute('aria-expanded', String(isOpen));
            menuToggle.setAttribute(
                'aria-label',
                isOpen ? 'Закрыть меню' : 'Открыть меню'
            );
        });

        navigation.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navigation.classList.remove('active');
                menuToggle.setAttribute('aria-expanded', 'false');
                menuToggle.setAttribute('aria-label', 'Открыть меню');
            });
        });
    }

    // ФОРМА ЗАПИСИ

    if (bookingForm && formMessage) {
        bookingForm.addEventListener('submit', async event => {
            event.preventDefault();

            if (!bookingForm.reportValidity()) return;

            const name = bookingForm.querySelector('[name="name"]').value.trim();
            const phone = bookingForm.querySelector('[name="phone"]').value.trim();
            const service = bookingForm.querySelector('[name="service"]').value;

            const submitButton = bookingForm.querySelector(
                'button[type="submit"]'
            );

            if (!name || !phone || !service) {
                formMessage.textContent = 'Заполните все поля формы.';
                return;
            }

            submitButton.disabled = true;
            submitButton.textContent = 'Отправка...';
            formMessage.textContent = '';

            try {
                const response = await fetch(API_URL, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        name,
                        phone,
                        service
                    })
                });

                const result = await response.json();

                if (!response.ok || !result.success) {
                    throw new Error('Не удалось отправить заявку');
                }

                formMessage.textContent =
                    'Спасибо! Заявка успешно отправлена. Скоро мы свяжемся с вами.';

                bookingForm.reset();

            } catch (error) {
                console.error('Booking error:', error);

                formMessage.textContent =
                    'Не удалось отправить заявку. Попробуйте ещё раз.';
            } finally {
                submitButton.disabled = false;
                submitButton.textContent = 'Отправить заявку';
            }
        });
    }
});
