
let contador = 0;
const botonAdd = document.querySelectorAll('.btn-add');
const backHomeBtn = document.getElementById('back-home');

const itemsCarrito = document.getElementById('items-carrito');
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');
const destacados = document.querySelectorAll('.destacado');

const seccionInicio = document.getElementById('inicio-supermercado');
const productoDestacado = document.getElementById('producto-destacado');

const breadcrumNombre = document.getElementById('breadcrumb-nombre');
const breadCategoria = document.getElementById('breadcrumb-categoria');
const detallePrecio = document.getElementById('detalle-precio');
const detalleNombre = document.getElementById('detalle-nombre-titulo');
const detalleValoraciones = document.getElementById('detalle-valoraciones');
const detalleDescripcion = document.getElementById('detalle-descripcion');
const detalleImg = document.getElementById('detalle-img');
const stockContainer = document.getElementById('stock-container');
const detalleStock = document.getElementById('detalle-stock');


botonAdd.forEach(btn => {
    btn.addEventListener('click', (event) => {
        event.stopPropagation();
        contador++;
        itemsCarrito.textContent = contador;

        itemsCarrito.classList.remove('animate');
        void itemsCarrito.offsetWidth; // Con esto reiniciamos la animación
        itemsCarrito.classList.add('animate');

        btn.textContent = '¡Añadido!';
        btn.style.backgroundColor = '#9be59b';
        setTimeout(() => {
            btn.textContent = 'Agregar';
            btn.style.backgroundColor = '';
        }, 1500);
    });
});

backHomeBtn.addEventListener('click', () => {
    productoDestacado.classList.remove('active');
    seccionInicio.classList.add('active');
});


menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        navMenu.classList.remove('active');
    }
});

destacados.forEach(producto => {
    producto.addEventListener('click', () => {
        const id = producto.dataset.id;
        const descripcion = producto.dataset.descripcion;
        const stock = parseInt(producto.dataset.stock);
        const categoria = producto.dataset.categoria;
        const valoraciones = producto.dataset.valoraciones;
        const nombre = producto.querySelector('.nombre')?.textContent;
        const precio = producto.querySelector('.precio-grande')?.textContent;
        const imgSrc = producto.querySelector('img')?.src;

        breadcrumNombre.textContent = nombre;
        breadCategoria.textContent = categoria;
        detallePrecio.textContent = precio;
        detalleNombre.textContent = nombre;
        detalleValoraciones.textContent = valoraciones;
        detalleDescripcion.textContent = descripcion;
        detalleImg.src = imgSrc;

        stockContainer.style.display = 'flex';
        stockContainer.classList.remove('en-stock', 'sin-stock');
        
        if(stock > 0) {
            stockContainer.classList.add('en-stock');
            detalleStock.textContent = 'En stock';
        } else {
            stockContainer.classList.add('sin-stock');
            detalleStock.textContent = 'Próximamente en stock';
        }

        //Quitamos la pantalla inicial
        seccionInicio.classList.remove('active');
        //Mostramos la del producto destacado
        productoDestacado.classList.add('active');

    });
});

