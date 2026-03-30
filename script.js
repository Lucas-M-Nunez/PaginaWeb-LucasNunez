// ============ BASE DE DATOS DE PRODUCTOS ============
const productosBD = {
    gabinetes: [
        {
            id: 1,
            nombre: "Corsair Crystal 360RGB",
            precio: 189.99,
            descripcion: "Gabinete con cristal templado y 3 ventiladores RGB",
            categoria: "gabinetes",
            marca: "corsair",
            rango_precio: "100-200",
            stock: true,
            imagen: "🖥️"
        },
        {
            id: 2,
            nombre: "NZXT H510 Flow",
            precio: 149.99,
            descripcion: "Diseño compacto con flujo de aire optimizado",
            categoria: "gabinetes",
            marca: "nzxt",
            rango_precio: "100-200",
            stock: true,
            imagen: "🖥️"
        },
        {
            id: 3,
            nombre: "Lian Li O11 Dynamic",
            precio: 259.99,
            descripcion: "Gabinete modular con soporte para doble radiador",
            categoria: "gabinetes",
            marca: "lian-li",
            rango_precio: "200+",
            stock: true,
            imagen: "🖥️"
        },
        {
            id: 4,
            nombre: "Corsair iCUE 4000D",
            precio: 99.99,
            descripcion: "Gabinete económico con buen flujo de aire",
            categoria: "gabinetes",
            marca: "corsair",
            rango_precio: "0-100",
            stock: true,
            imagen: "🖥️"
        },
        {
            id: 5,
            nombre: "NZXT H710i",
            precio: 229.99,
            descripcion: "Control RGB integrado con pantalla LCD",
            categoria: "gabinetes",
            marca: "nzxt",
            rango_precio: "200+",
            stock: true,
            imagen: "🖥️"
        }
    ],
    procesadores: [
        {
            id: 6,
            nombre: "Intel Core i9-14900KS",
            precio: 699.99,
            descripcion: "Procesador de 24 núcleos, máximo rendimiento",
            categoria: "procesadores",
            marca: "intel",
            generacion: "14th-gen",
            rango_precio: "600+",
            stock: true,
            imagen: "⚙️"
        },
        {
            id: 7,
            nombre: "AMD Ryzen 9 7950X3D",
            precio: 649.99,
            descripcion: "24 núcleos con 3D V-Cache para gaming",
            categoria: "procesadores",
            marca: "amd",
            generacion: "7th-pag",
            rango_precio: "600+",
            stock: true,
            imagen: "⚙️"
        },
        {
            id: 8,
            nombre: "Intel Core i7-14700K",
            precio: 419.99,
            descripcion: "20 núcleos para gaming y productividad",
            categoria: "procesadores",
            marca: "intel",
            generacion: "14th-gen",
            rango_precio: "400-600",
            stock: true,
            imagen: "⚙️"
        },
        {
            id: 9,
            nombre: "AMD Ryzen 7 5800X3D",
            precio: 299.99,
            descripcion: "8 núcleos con excelente rendimiento en gaming",
            categoria: "procesadores",
            marca: "amd",
            generacion: "5th-gen",
            rango_precio: "200-400",
            stock: true,
            imagen: "⚙️"
        },
        {
            id: 10,
            nombre: "Intel Core i5-14600K",
            precio: 179.99,
            descripcion: "14 núcleos, buena relación precio-rendimiento",
            categoria: "procesadores",
            marca: "intel",
            generacion: "14th-gen",
            rango_precio: "0-200",
            stock: true,
            imagen: "⚙️"
        }
    ],
    memorias: [
        {
            id: 11,
            nombre: "Corsair Dominator Platinum DDR5 32GB",
            precio: 189.99,
            descripcion: "DDR5 6000MHz CAS36, rendimiento máximo",
            categoria: "memorias",
            tipo: "ddr5",
            capacidad: "32gb",
            rango_precio: "100-200",
            stock: true,
            imagen: "💾"
        },
        {
            id: 12,
            nombre: "G.Skill Trident Z5 DDR5 64GB",
            precio: 349.99,
            descripcion: "DDR5 6000MHz, kit de 64GB para multitarea",
            categoria: "memorias",
            tipo: "ddr5",
            capacidad: "64gb",
            rango_precio: "200+",
            stock: true,
            imagen: "💾"
        },
        {
            id: 13,
            nombre: "Kingston Fury Beast DDR4 16GB",
            precio: 49.99,
            descripcion: "DDR4 3200MHz, opción económica y confiable",
            categoria: "memorias",
            tipo: "ddr4",
            capacidad: "16gb",
            rango_precio: "0-50",
            stock: true,
            imagen: "💾"
        },
        {
            id: 14,
            nombre: "Corsair Dominator DDR4 32GB",
            precio: 99.99,
            descripcion: "DDR4 3600MHz, rendimiento comprobado",
            categoria: "memorias",
            tipo: "ddr4",
            capacidad: "32gb",
            rango_precio: "50-100",
            stock: true,
            imagen: "💾"
        },
        {
            id: 15,
            nombre: "AIDA64 RGB DDR5 32GB",
            precio: 169.99,
            descripcion: "DDR5 5600MHz con iluminación RGB personalizable",
            categoria: "memorias",
            tipo: "ddr5",
            capacidad: "32gb",
            rango_precio: "100-200",
            stock: true,
            imagen: "💾"
        }
    ],
    "tarjetas-graficas": [
        {
            id: 16,
            nombre: "NVIDIA RTX 4090",
            precio: 1399.99,
            descripcion: "RTX 4090 24GB, máximo rendimiento absoluto",
            categoria: "tarjetas-graficas",
            marca: "nvidia",
            vram: "24gb",
            rango_precio: "1000+",
            stock: false,
            imagen: "🎮"
        },
        {
            id: 17,
            nombre: "AMD Radeon RX 7900 XTX",
            precio: 899.99,
            descripcion: "24GB VRAM, excelente ratio rendimiento/precio",
            categoria: "tarjetas-graficas",
            marca: "amd",
            vram: "24gb",
            rango_precio: "600-1000",
            stock: true,
            imagen: "🎮"
        },
        {
            id: 18,
            nombre: "NVIDIA RTX 4070 Ti SUPER",
            precio: 799.99,
            descripcion: "RTX 4070 Ti SUPER 16GB, gaming 4K",
            categoria: "tarjetas-graficas",
            marca: "nvidia",
            vram: "16gb",
            rango_precio: "600-1000",
            stock: true,
            imagen: "🎮"
        },
        {
            id: 19,
            nombre: "NVIDIA RTX 4060 Ti",
            precio: 399.99,
            descripcion: "RTX 4060 Ti 8GB, gaming 1440p",
            categoria: "tarjetas-graficas",
            marca: "nvidia",
            vram: "8gb",
            rango_precio: "300-600",
            stock: true,
            imagen: "🎮"
        },
        {
            id: 20,
            nombre: "AMD Radeon RX 7600",
            precio: 249.99,
            descripcion: "RX 7600 16GB, gaming 1080p",
            categoria: "tarjetas-graficas",
            marca: "amd",
            vram: "16gb",
            rango_precio: "0-300",
            stock: true,
            imagen: "🎮"
        }
    ],
    fuentes: [
        {
            id: 21,
            nombre: "Corsair RM1000e 1000W",
            precio: 199.99,
            descripcion: "80 Plus Gold, modular y ultrasecueta",
            categoria: "fuentes",
            certificacion: "80-plus-gold",
            potencia: "1000w",
            rango_precio: "200+",
            stock: true,
            imagen: "⚡"
        },
        {
            id: 22,
            nombre: "Seasonic Focus GX 850W",
            precio: 149.99,
            descripcion: "80 Plus Gold, 12 años de garantía",
            categoria: "fuentes",
            certificacion: "80-plus-gold",
            potencia: "850w",
            rango_precio: "120-200",
            stock: true,
            imagen: "⚡"
        },
        {
            id: 23,
            nombre: "Be Quiet! Straight Power 12 750W",
            precio: 129.99,
            descripcion: "80 Plus Gold, silenciosa y eficiente",
            categoria: "fuentes",
            certificacion: "80-plus-gold",
            potencia: "750w",
            rango_precio: "120-200",
            stock: true,
            imagen: "⚡"
        },
        {
            id: 24,
            nombre: "Corsair TX850M 850W",
            precio: 119.99,
            descripcion: "80 Plus Gold, modular semi-modular",
            categoria: "fuentes",
            certificacion: "80-plus-gold",
            potencia: "750w",
            rango_precio: "70-120",
            stock: true,
            imagen: "⚡"
        },
        {
            id: 25,
            nombre: "EVGA 650 GQ 650W",
            precio: 69.99,
            descripcion: "80 Plus Gold, económica y confiable",
            categoria: "fuentes",
            certificacion: "80-plus-gold",
            potencia: "600w",
            rango_precio: "0-70",
            stock: true,
            imagen: "⚡"
        }
    ]
};

// ============ CARRITO ============
let carrito = JSON.parse(localStorage.getItem('carrito')) || [];

// ============ FUNCIONES DE CARRITO ============
function actualizarCartCount() {
    const cartCount = document.getElementById('cart-count');
    if (cartCount) {
        cartCount.textContent = carrito.length;
    }
}

function agregarAlCarrito(id) {
    // Buscar el producto en la BD
    let producto = null;
    for (let categoria in productosBD) {
        const encontrado = productosBD[categoria].find(p => p.id === id);
        if (encontrado) {
            producto = encontrado;
            break;
        }
    }

    if (producto) {
        carrito.push({...producto});
        guardarCarrito();
        actualizarCartCount();
        mostrarNotificacion(`${producto.nombre} agregado al carrito`);
    }
}

function guardarCarrito() {
    localStorage.setItem('carrito', JSON.stringify(carrito));
}

function mostrarNotificacion(mensaje) {
    const notif = document.createElement('div');
    notif.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(90deg, #00ff88, #00d4ff);
        color: #000;
        padding: 15px 25px;
        border-radius: 5px;
        font-weight: bold;
        z-index: 3000;
        animation: slideIn 0.3s ease;
    `;
    notif.textContent = mensaje;
    document.body.appendChild(notif);
    
    setTimeout(() => {
        notif.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notif.remove(), 300);
    }, 2000);
}

function abrirCarrito() {
    document.getElementById('cart-modal').style.display = 'block';
    actualizarVistaCarrito();
}

function closeCart() {
    document.getElementById('cart-modal').style.display = 'none';
}

function actualizarVistaCarrito() {
    const cartItems = document.getElementById('cart-items');
    const totalPrice = document.getElementById('total-price');

    if (carrito.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; color: #00d4ff;">Tu carrito está vacío</p>';
        totalPrice.textContent = '$0.00';
        return;
    }

    cartItems.innerHTML = '';
    let total = 0;

    carrito.forEach((item, index) => {
        const itemElement = document.createElement('div');
        itemElement.className = 'cart-item';
        itemElement.innerHTML = `
            <div class="cart-item-info">
                <div class="cart-item-name">${item.nombre}</div>
                <div class="cart-item-price">$${item.precio.toFixed(2)}</div>
            </div>
            <button class="cart-item-remove" onclick="removerDelCarrito(${index})">Eliminar</button>
        `;
        cartItems.appendChild(itemElement);
        total += item.precio;
    });

    totalPrice.textContent = '$' + total.toFixed(2);
}

function removerDelCarrito(index) {
    carrito.splice(index, 1);
    guardarCarrito();
    actualizarCartCount();
    actualizarVistaCarrito();
    mostrarNotificacion('Producto eliminado del carrito');
}

function checkout() {
    if (carrito.length === 0) {
        mostrarNotificacion('Tu carrito está vacío');
        return;
    }

    const total = carrito.reduce((sum, item) => sum + item.precio, 0);
    alert(`¡Gracias por tu compra!\nTotal: $${total.toFixed(2)}\n\nEste es un sitio de demostración.`);
    carrito = [];
    guardarCarrito();
    actualizarCartCount();
    closeCart();
    mostrarNotificacion('¡Compra completada!');
}

// ============ FUNCIONES DE PRODUCTOS ============
function crearTarjetaProducto(producto) {
    return `
        <div class="producto-card">
            <div class="producto-imagen">${producto.imagen}</div>
            <div class="producto-contenido">
                <div class="producto-titulo">${producto.nombre}</div>
                <div class="producto-descripcion">${producto.descripcion}</div>
                <div class="producto-precio">$${producto.precio.toFixed(2)}</div>
                <div class="producto-stock">${producto.stock ? '✓ En Stock' : '✗ Agotado'}</div>
                <button class="btn-agregar" onclick="agregarAlCarrito(${producto.id})" ${!producto.stock ? 'disabled' : ''}>
                    ${producto.stock ? 'Agregar al Carrito' : 'No Disponible'}
                </button>
            </div>
        </div>
    `;
}

function cargarProductosPorCategoria(categoria, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const productos = productosBD[categoria] || [];
    container.innerHTML = productos.map(p => crearTarjetaProducto(p)).join('');
}

function cargarProductosDestacados() {
    const container = document.getElementById('productos-destacados');
    if (!container) return;

    const todos = Object.values(productosBD).flat();
    const destacados = todos.slice(0, 6);
    container.innerHTML = destacados.map(p => crearTarjetaProducto(p)).join('');
}

// ============ FUNCIONES DE FILTRADO ============
function aplicarFiltros() {
    // Obtener la categoría actual de la URL o del contenedor visible
    const gabinetes = document.getElementById('gabinetes-grid');
    const procesadores = document.getElementById('procesadores-grid');
    const memorias = document.getElementById('memorias-grid');
    const tarjetas = document.getElementById('tarjetas-graficas-grid');
    const fuentes = document.getElementById('fuentes-grid');

    if (gabinetes && gabinetes.offsetParent !== null) filtrarProductos('gabinetes', 'gabinetes-grid');
    if (procesadores && procesadores.offsetParent !== null) filtrarProductos('procesadores', 'procesadores-grid');
    if (memorias && memorias.offsetParent !== null) filtrarProductos('memorias', 'memorias-grid');
    if (tarjetas && tarjetas.offsetParent !== null) filtrarProductos('tarjetas-graficas', 'tarjetas-graficas-grid');
    if (fuentes && fuentes.offsetParent !== null) filtrarProductos('fuentes', 'fuentes-grid');
}

function filtrarProductos(categoria, containerId) {
    const productos = productosBD[categoria] || [];
    const container = document.getElementById(containerId);
    if (!container) return;

    // Obtener checkboxes seleccionados
    const checkboxes = document.querySelectorAll('input[type="checkbox"]:checked');
    const filtros = {};

    checkboxes.forEach(cb => {
        const name = cb.name;
        if (!filtros[name]) filtros[name] = [];
        filtros[name].push(cb.value);
    });

    // Filtrar productos
    const productosFiltrados = productos.filter(producto => {
        for (let filtro in filtros) {
            const valores = filtros[filtro];
            const valor = producto[filtro === 'precio' ? 'rango_precio' : filtro === 'generacion' ? 'generacion' : filtro === 'capacidad' ? 'capacidad' : filtro];
            
            if (!valores.includes(valor)) {
                return false;
            }
        }
        return true;
    });

    // Mostrar productos
    if (productosFiltrados.length === 0) {
        container.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #00d4ff;">No hay productos que coincidan con los filtros</p>';
    } else {
        container.innerHTML = productosFiltrados.map(p => crearTarjetaProducto(p)).join('');
    }
}

// ============ FUNCIONES DE NEWSLETTER ============
function handleNewsletter(event) {
    event.preventDefault();
    const email = event.target.querySelector('input[type="email"]').value;
    
    if (email) {
        mostrarNotificacion(`¡Gracias! Te hemos suscrito a ${email}`);
        event.target.reset();
    }
}

// ============ EVENT LISTENERS ============
document.addEventListener('DOMContentLoaded', () => {
    // Actualizar carrito al cargar
    actualizarCartCount();
    cargarProductosDestacados();

    // Agregar event listener al carrito
    const cartIcon = document.querySelector('.cart-icon');
    if (cartIcon) {
        cartIcon.addEventListener('click', abrirCarrito);
    }

    // Cerrar modal al hacer click afuera
    const modal = document.getElementById('cart-modal');
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeCart();
            }
        });
    }

    // Agregar estilos para slideIn y slideOut
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(400px); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOut {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(400px); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
});

// Manejar tecla Escape para cerrar modal
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeCart();
    }
});
