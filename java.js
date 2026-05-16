document.addEventListener('DOMContentLoaded', () => {

    const botones = document.querySelectorAll('.comprar-btn');

    botones.forEach(btn => {

        btn.addEventListener('click', () => {

            alert('Moto agregada al carrito');

        });

    });

});