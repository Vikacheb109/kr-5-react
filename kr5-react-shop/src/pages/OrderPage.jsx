//главный компонент формы оофрмления заказа
import { useState, useEffect } from 'react';

import FormField from '../components/FormField.jsx';

import { validateOrderForm } from '../utils/formValidation.js';


const STORAGE_KEY = 'shop-spa-order-draft'; //черновик сохраняется в хранилище

const initialFormData = { //исходные значения формы
    name: '',
    email: '',
    phone: '',
    comment: '',
    agreement: false
};


function OrderPage({ productName = '' }) {

    const [formData, setFormData] = useState(initialFormData);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [formMessage, setFormMessage] = useState('');
    const [draftLoaded, setDraftLoaded] = useState(false);


    // Проверяем данные формы
    const errors = validateOrderForm(formData);
    const isFormValid = Object.keys(errors).length === 0;


    // Загружаем сохранённый черновик
    useEffect(function() {
        const savedDraft = localStorage.getItem(STORAGE_KEY);

        if (savedDraft) {
            try {
                const parsedDraft = JSON.parse(savedDraft);

                if (parsedDraft && typeof parsedDraft === 'object') {
                    setFormData({
                        ...initialFormData,
                        ...parsedDraft
                    });
                }

            } catch {
                localStorage.removeItem(STORAGE_KEY);
            }
        }

        setDraftLoaded(true); //закончили проверять черновик, можно сохранять изменения

    }, []);


    // Сохраняем изменения формы
    useEffect(function() {

        if (!draftLoaded) {
            return;
        }

        const isEmpty =
            formData.name === '' &&
            formData.email === '' &&
            formData.phone === '' &&
            formData.comment === '' &&
            formData.agreement === false;

        if (isEmpty) {
            localStorage.removeItem(STORAGE_KEY);
        } else {
            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(formData)
            );
        }

    }, [formData, draftLoaded]);


    // Обновляем поле при вводе
    function handleFieldChange(event) {

        const { name, value, type, checked } = event.target;

        setFormData(function(previousData) {
            return {
                ...previousData,
                [name]: type === 'checkbox' ? checked : value
            };
        });

        setFormMessage('');
    }


    // Отправка формы
    function handleSubmit(event) {

        event.preventDefault();
        setIsSubmitted(true);

        if (!isFormValid) {
            setFormMessage('Проверьте правильность заполнения формы');
            return;
        }

        console.table({
            ...formData,
            product: productName || 'Не выбран'
        });

        setFormMessage('Спасибо! Ваша заявка успешно подготовлена');

        setFormData(initialFormData);
        setIsSubmitted(false);

        localStorage.removeItem(STORAGE_KEY);
    }


    // Очистка формы
    function handleReset() {
        setFormData(initialFormData);

        setFormMessage('');
        setIsSubmitted(false);

        localStorage.removeItem(STORAGE_KEY);
    }


    return (
        <section className="order-page" id="order">

            <h2>Оформление заявки</h2>
            {productName && (
                <p className="order-selected-product">
                    Выбранный товар: <strong>{productName}</strong>
                </p>
            )}

            <p>
                Заполните форму заказа.
                Незавершённый черновик сохраняется в браузере.
            </p>

            <form
                className="order-form"
                onSubmit={handleSubmit}
                noValidate
            >

                <FormField
                    label="Имя"
                    name="name"
                    value={formData.name}
                    error={isSubmitted ? errors.name : ''}
                    onChange={handleFieldChange}
                    placeholder="Введите имя"
                />

                <FormField
                    label="Email"
                    name="email"
                    type="email"
                    value={formData.email}
                    error={isSubmitted ? errors.email : ''}
                    onChange={handleFieldChange}
                    placeholder="example@mail.ru"
                />

                <FormField
                    label="Телефон"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    error={isSubmitted ? errors.phone : ''}
                    onChange={handleFieldChange}
                    placeholder="+7 (999) 123-45-67"
                />

                <FormField
                    label="Комментарий"
                    name="comment"
                    value={formData.comment}
                    error={isSubmitted ? errors.comment : ''}
                    onChange={handleFieldChange}
                    placeholder="Комментарий к заказу"
                    as="textarea"
                />

                <div className="order-agreement">

                    <label>
                        <input
                            type="checkbox"
                            name="agreement"
                            checked={formData.agreement}
                            onChange={handleFieldChange}
                        />

                        Я согласен на обработку персональных данных
                    </label>

                    {isSubmitted && errors.agreement && (
                        <p className="form-field__error">
                            {errors.agreement}
                        </p>
                    )}

                </div>

                <div className="order-form__actions">

                    <button
                        type="submit"
                        className="order-form__submit"
                    >
                        Отправить заявку
                    </button>

                    <button
                        type="button"
                        className="order-form__reset"
                        onClick={handleReset}
                    >
                        Очистить черновик
                    </button>

                </div>

                {formMessage && (
                    <p className="form-message" role="status">
                        {formMessage}
                    </p>
                )}

            </form>

        </section>
    );
}

export default OrderPage;