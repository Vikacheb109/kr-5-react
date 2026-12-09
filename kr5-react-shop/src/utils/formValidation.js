export function validateOrderForm(formData) {

    const errors = {};

    const name = formData.name.trim();
    const email = formData.email.trim();
    const phone = formData.phone.trim();
    const comment = formData.comment.trim();

    // Проверка имени
    if (name.length < 2) {
        errors.name = 'Введите имя (минимум 2 символа)';
    }

    // Проверка email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        errors.email = 'Пожалуйста, введите корректный email';
    }

    // Проверка телефона
    const phonePattern = /^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/;

    if (!phonePattern.test(phone)) {
        errors.phone = 'Телефон должен быть в формате +7 (999) 123-45-67';
    }

    // Проверка комментария
    if (comment.length > 0 && comment.length < 7) {
        errors.comment = 'Комментарий должен содержать минимум 7 символов';
    }

    // Проверка согласия
    if (!formData.agreement) {
        errors.agreement = 'Необходимо согласиться на обработку данных';
    }

    return errors;
}