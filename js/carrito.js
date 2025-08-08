let cart = JSON.parse(localStorage.getItem('cart')) || [];

function actualizarCarrito() {
    const cartCount = document.getElementById('cart-count');
    const cartItems = document.getElementById('cart-items');
    const totalElement = document.getElementById('cart-total');
    cartCount.textContent = cart.reduce((total, item) => total + item.cantidad, 0);

    cartItems.innerHTML = '';
    let total = 0;

    cart.forEach((item, index) => {
        const li = document.createElement('li');
        li.innerHTML = `
            ${item.nombre} - ${item.precio} x ${item.cantidad}
            <button class="incrementar" data-index="${index}">+</button>
            <button class="decrementar" data-index="${index}">-</button>
            <button class="eliminar" data-index="${index}">Eliminar</button>
        `;
        cartItems.appendChild(li);

        // Calcular el total
        total += parseFloat(item.precio.replace('$', '')) * item.cantidad;
    });

    // Mostrar el total
    totalElement.textContent = `Total: $${total.toFixed(2)}`;

    localStorage.setItem('cart', JSON.stringify(cart));
}

function agregarAlCarrito(event) {
    const producto = event.target.closest('.producto');
    const nombre = producto.querySelector('h3').textContent;
    const precio = producto.querySelector('.precio').textContent;
    const itemIndex = cart.findIndex(item => item.nombre === nombre);

    if (itemIndex > -1) {
        cart[itemIndex].cantidad += 1;
    } else {
        cart.push({ nombre, precio, cantidad: 1 });
    }

    actualizarCarrito();
    alert(`${nombre} ha sido agregado al carrito.`);
}

function manejarCarrito(event) {
    const index = event.target.dataset.index;
    if (event.target.classList.contains('incrementar')) {
        cart[index].cantidad += 1;
    } else if (event.target.classList.contains('decrementar')) {
        cart[index].cantidad -= 1;
        if (cart[index].cantidad <= 0) cart.splice(index, 1);
    } else if (event.target.classList.contains('eliminar')) {
        cart.splice(index, 1);
    }
    actualizarCarrito();
}

document.addEventListener('DOMContentLoaded', () => {
    actualizarCarrito();

    const botonesAgregar = document.querySelectorAll('.agregar-carrito:not([disabled])');
    botonesAgregar.forEach(boton => {
        boton.addEventListener('click', agregarAlCarrito);
    });

    const cartItems = document.getElementById('cart-items');
    cartItems.addEventListener('click', manejarCarrito);
});
