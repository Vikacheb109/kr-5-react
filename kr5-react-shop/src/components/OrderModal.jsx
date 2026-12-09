import { useEffect, useRef } from 'react';

import OrderPage from '../pages/OrderPage.jsx';


function OrderModal({ product, onClose }) {

    const dialogRef = useRef(null); //создает ссылку на дом элемент, чтобы обращатьс напрямую


    useEffect(function() {
        const dialog = dialogRef.current; //достаем из ссылки dialog

        if (dialog && !dialog.open) {
            dialog.showModal();
        }
    }, []); //выполни один раз после первого рендера


    function handleClose() { //обработчик закрытия
        dialogRef.current.close();
    }


    return (
        <dialog
            ref={dialogRef} //привязка дом элемента к ссылке
            className="order-dialog"
            onClose={onClose}
        >

            <button
                type="button"
                className="order-dialog__close"
                onClick={handleClose}
            >
                ✕
            </button>

            <OrderPage productName={product.name} />

        </dialog>
    );
}

export default OrderModal;