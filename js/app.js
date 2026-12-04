// Datos de ejemplo de productos
const products = [
    { id: 1, producto: "Barbie", precio_venta: 17 },
    { id: 2, producto: "Barrilito", precio_venta: 17 },
    { id: 3, producto: "Chapulin Colorado", precio_venta: 17 },
    { id: 4, producto: "Chispita Mosaico", precio_venta: 15 },
    { id: 5, producto: "Escupidor 15 tiros", precio_venta: 11 },
    { id: 6, producto: "Escupidor 25 tiros", precio_venta: 15 },
    { id: 7, producto: "Luz de Bengala 12", precio_venta: 25 },
    { id: 8, producto: "Luz de Bengala 1 mt", precio_venta: 12 },
    { id: 9, producto: "Misil 120", precio_venta: 180 },
    { id: 10, producto: "Mosaico Mediano", precio_venta: 15 },
    { id: 11, producto: "Pedrito", precio_venta: 12 },
    { id: 12, producto: "Peonia 25 tiros", precio_venta: 320 },
    { id: 13, producto: "Piña", precio_venta: 16 },
    { id: 14, producto: "Pirinola", precio_venta: 15 },
    { id: 15, producto: "Rosa Cracker", precio_venta: 5 },
    { id: 16, producto: "Sky Crucero", precio_venta: 25 },
    { id: 17, producto: "Space Fontana", precio_venta: 15 },
    { id: 18, producto: "Star Blaster", precio_venta: 120 },
    { id: 19, producto: "Super Space", precio_venta: 17 },
    { id: 20, producto: "Telaraña 12 tiros", precio_venta: 270 },
    { id: 21, producto: "Trabuco Mickey", precio_venta: 15 },
    { id: 22, producto: "Tronador", precio_venta: 6 },
    { id: 23, producto: "Volcan Gigante", precio_venta: 20 },
    { id: 24, producto: "Volcan Mediano", precio_venta: 10 },
    { id: 25, producto: "Volcancito", precio_venta: 7 }
];

// Carrito de ventas
let cart = [];

// Inicializar la aplicación
document.addEventListener('DOMContentLoaded', function () {
    // Cargar productos en el select
    const productSelect = document.getElementById('productSelect');
    products.forEach(product => {
        const option = document.createElement('option');
        option.value = product.id;
        option.textContent = `${product.producto} - $${product.precio_venta.toFixed(2)}`;
        productSelect.appendChild(option);
    });

    // Evento para agregar producto al carrito
    document.getElementById('addToCartBtn').addEventListener('click', addToCart);

    // Evento para finalizar la venta
    document.getElementById('checkoutBtn').addEventListener('click', checkout);

    // Evento para cancelar la venta
    document.getElementById('cancelSaleBtn').addEventListener('click', cancelSale);

    // Evento para aceptar la venta
    document.getElementById('acceptSaleBtn').addEventListener('click', acceptSale);

    // Evento para imprimir recibo
    document.getElementById('printReceiptBtn').addEventListener('click', printReceipt);
});

// Función para agregar producto al carrito
function addToCart() {
    const productSelect = document.getElementById('productSelect');
    const quantityInput = document.getElementById('quantityInput');

    const productId = parseInt(productSelect.value);
    const quantity = parseInt(quantityInput.value);

    if (!productId || quantity < 1) {
        showAlertWarning('Por favor, seleccione un producto y una cantidad válida.');
        
        return;
    }

    // Buscar el producto seleccionado
    const product = products.find(p => p.id === productId);

    // Verificar si el producto ya está en el carrito
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        // Si ya existe, actualizar la cantidad
        existingItem.quantity += quantity;
    } else {
        // Si no existe, agregar nuevo item al carrito
        cart.push({
            id: product.id,
            producto: product.producto,
            precio_venta: product.precio_venta,
            quantity: quantity
        });
    }

    // Actualizar la vista del carrito
    updateCartView();

    // Limpiar el formulario
    productSelect.selectedIndex = 0;
    quantityInput.value = 1;
}

// Función para actualizar la vista del carrito
function updateCartView() {
    const cartItems = document.getElementById('cartItems');
    const totalAmount = document.getElementById('totalAmount');

    // Limpiar el carrito
    cartItems.innerHTML = '';

    if (cart.length === 0) {
        // Mostrar mensaje de carrito vacío
        cartItems.innerHTML = `
                    <div class="empty-cart">
                        <i class="bi bi-cart-x" style="font-size: 2rem;"></i>
                        <p class="mt-2">El carrito está vacío</p>
                    </div>
                `;
        totalAmount.textContent = '$0.00';
        return;
    }

    // Calcular total
    let total = 0;

    // Mostrar cada producto en el carrito
    cart.forEach(item => {
        const itemTotal = item.precio_venta * item.quantity;
        total += itemTotal;

        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
                    <div class="d-flex justify-content-between align-items-center">
                        <div>
                            <h6 class="mb-0">${item.producto}</h6>
                            <small class="text-muted">$${item.precio_venta.toFixed(2)} x ${item.quantity}</small>
                        </div>
                        <div class="d-flex align-items-center">
                            <span class="me-2">$${itemTotal.toFixed(2)}</span>
                            <button class="btn btn-sm btn-outline-danger remove-item" data-id="${item.id}">
                                <i class="bi bi-trash"></i>
                            </button>
                        </div>
                    </div>
                `;
        cartItems.appendChild(cartItem);
    });

    // Actualizar el total
    totalAmount.textContent = `$${total.toFixed(2)}`;

    // Agregar eventos a los botones de eliminar
    document.querySelectorAll('.remove-item').forEach(button => {
        button.addEventListener('click', function () {
            const productId = parseInt(this.getAttribute('data-id'));
            removeFromCart(productId);
        });
    });
}

// Función para eliminar producto del carrito
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartView();
}

// Función para cancelar la venta (vaciar el carrito)
function cancelSale() {
    if (cart.length === 0) {

        
        showAlertWarning('El carrito ya está vacío.');
        return;
    }

    if (confirm('¿Está seguro de que desea cancelar la venta y vaciar el carrito?')) {
        cart = [];
        updateCartView();

        //alert('Venta cancelada. El carrito ha sido vaciado.');
    }
}

// Función para aceptar la venta (vaciar carrito y reiniciar formulario)
function acceptSale() {
    // Vaciar el carrito
    cart = [];
    updateCartView();

    // Reiniciar el formulario
    document.getElementById('saleForm').reset();

    // Cerrar el modal
    const saleModal = bootstrap.Modal.getInstance(document.getElementById('saleModal'));
    saleModal.hide();

    // Mostrar mensaje de confirmación
    //alert('Venta completada exitosamente. El carrito ha sido vaciado y el formulario reiniciado.');
}

// Función para finalizar la venta
function checkout() {
    if (cart.length === 0) {
        showAlertWarning('El carrito está vacío. Agregue productos antes de finalizar la venta.');
        //alert('El carrito está vacío. Agregue productos antes de finalizar la venta.');
        return;
    }

    // Calcular total
    const total = cart.reduce((sum, item) => sum + (item.precio_venta * item.quantity), 0);

    // Mostrar detalles de la venta en el modal
    const saleDetails = document.getElementById('saleDetails');
    saleDetails.innerHTML = `
                <h6>Resumen de la Venta:</h6>
                <ul class="list-group mb-3">
                    ${cart.map(item => `
                        <li class="list-group-item d-flex justify-content-between">
                            <span>${item.producto} (${item.quantity})</span>
                            <span>$${(item.precio_venta * item.quantity).toFixed(2)}</span>
                        </li>
                    `).join('')}
                </ul>
                <div class="d-flex justify-content-between">
                    <strong>Total:</strong>
                    <strong>$${total.toFixed(2)}</strong>
                </div>
            `;

    // Mostrar el modal
    const saleModal = new bootstrap.Modal(document.getElementById('saleModal'));
    saleModal.show();
}

// Función para imprimir recibo
function printReceipt() {
    // Crear contenido para imprimir
    const printContent = `
                <div style="font-family: Arial, sans-serif; max-width: 300px; margin: 0 auto;">
                    <h2 style="text-align: center; border-bottom: 1px solid #000; padding-bottom: 10px;">Tienda de Accesorios</h2>
                    <p style="text-align: center;">Recibo de Venta</p>
                    <p style="text-align: center;">${new Date().toLocaleString()}</p>
                    <table style="width: 100%; border-collapse: collapse; margin: 15px 0;">
                        <thead>
                            <tr>
                                <th style="text-align: left; border-bottom: 1px solid #ddd;">Producto</th>
                                <th style="text-align: right; border-bottom: 1px solid #ddd;">Total</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${cart.map(item => `
                                <tr>
                                    <td style="padding: 5px 0;">${item.producto} (${item.quantity})</td>
                                    <td style="text-align: right; padding: 5px 0;">$${(item.precio_venta * item.quantity).toFixed(2)}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                    <div style="border-top: 1px solid #000; padding-top: 10px; font-weight: bold;">
                        <div style="display: flex; justify-content: space-between;">
                            <span>Total:</span>
                            <span>$${cart.reduce((sum, item) => sum + (item.precio_venta * item.quantity), 0).toFixed(2)}</span>
                        </div>
                    </div>
                    <p style="text-align: center; margin-top: 20px;">¡Gracias por su compra!</p>
                </div>
            `;

    // Crear ventana de impresión
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
                <html>
                    <head>
                        <title>Recibo de Venta</title>
                    </head>
                    <body onload="window.print(); window.close();">
                        ${printContent}
                    </body>
                </html>
            `);
    printWindow.document.close();

    // Vaciar el carrito después de imprimir
    cart = [];
    updateCartView();

    // Reiniciar el formulario
    document.getElementById('saleForm').reset();

    // Cerrar el modal
    const saleModal = bootstrap.Modal.getInstance(document.getElementById('saleModal'));
    saleModal.hide();
}

function showAlertWarning(text) {
        Swal.fire({
             title: 'Bootstrap 4 theme',
             theme: 'bootstrap-4',
             title: "Atención",
             text: text,
             icon: "warning"
        })
}