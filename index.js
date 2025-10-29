// Simulador de e-Commerce Agroecologico

// --- Variables --- //
let productos = [
    { id: 1, nombre: "Tomate", precio_x_kg: 1000, estoque: 50 },
    { id: 2, nombre: "Lechuga", precio_x_kg: 1200, estoque: 55 },
    { id: 3, nombre: "Cebolla", precio_x_kg: 800, estoque: 80 },
    { id: 4, nombre: "Papa", precio_x_kg: 900, estoque: 120 },
    { id: 5, nombre: "Zanahoria", precio_x_kg: 1100, estoque: 60 }
];

let carrito = [];
let pass_admin = "admin123";

// --- Funciones Cliente --- //
const listar_productos = (productos) => {
    console.clear();
    console.log("--- Productos Disponibles ---");

    for (let i = 0; i < productos.length; i++) {
        console.log(`id: ${productos[i].id} --- ${productos[i].nombre} --- Precio: ${productos[i].precio_x_kg} --- Stock: ${productos[i].estoque} ---`);
    }

    console.log('----------------');

};

const agregar_al_carrito = () => {
    listar_productos(productos);
    let id = parseInt(prompt('Ingrese el ID del producto que desea comprar'));
    let producto = productos.find(p => p.id === id);

    if (!producto) {
        alert('El producto no existe');
        return
    };

    if (producto.estoque < 0) {
        alert('Producto no disponible');
        return
    };

    let cantidad = Number(prompt(`Ingrese la cantidad de ${producto.nombre} desea comprar`));

    if (isNaN(cantidad) || cantidad <= 0) {
        alert('Cantidad invalida: Por favor, ingrese una cantidad valida.');
        return
    };

    if (cantidad > producto.estoque) {
        alert('No hay suficiente stock');
        return
    };

    let total = producto.precio_x_kg * cantidad;

    producto.estoque -= cantidad;

    let item = carrito.find(item => item.id === id);

    if (item) {
        item.cantidad += cantidad;
        item.total += total;
    } else {
        carrito.push({
            id: id,
            nombre: producto.nombre,
            precio_x_kg: producto.precio_x_kg,
            cantidad: cantidad,
            total: total
        });
    }

    console.log(`${cantidad} Kg -- de ${producto.nombre} agregado al carrito con un total de $${total}`);
};

const remover_del_carrito = () => {
    ver_carrito();
    let id = parseInt(prompt('Ingrese el ID del producto que desea remover'));
    let item = carrito.find(p => p.id === id);
    let producto = productos.find(p => p.id === id);

    if (!item) {
        alert('El producto no existe en el carrito');
        return
    };

    let cantidad = Number(prompt(`Ingrese la cantidad de ${item.nombre} que desea remover`));

    if (isNaN(cantidad) || cantidad <= 0) {
        alert('Cantidad invalida: Por favor, ingrese una cantidad valida.');
        return
    };

    if (cantidad >= item.cantidad) {
        carrito = carrito.filter(p => p.id !== id);
        producto.estoque += item.cantidad;
        alert(`El producto ${item.nombre} fue removido del carrito`);
    } else {
        item.cantidad -= cantidad;
        item.total -= item.precio_x_kg * cantidad;
        producto.estoque += item.cantidad;
        alert(`Se removieron ${cantidad} de ${item.nombre} del carrito`);
    }
    ver_carrito();

};

const ver_carrito = () => {
    console.clear();
    console.log('--- Carrito ---');

    for (i = 0; i < carrito.length; i++) {
        console.log(`id: ${carrito[i].id} --- ${carrito[i].nombre} --- Precio: ${carrito[i].precio_x_kg} --- Cantidad: ${carrito[i].cantidad} --- Total: ${carrito[i].total} ---`);
    }

    let total_carrito = carrito.reduce((total, item) => total + item.total, 0);
    console.log('----------------')
    console.log(`Total a pagar: $ ${total_carrito}`);
};

const finalizar_compra = () => {
    if (carrito.length === 0) {
        alert('El carrito está vacio');
        return
    };

    ver_carrito();
    let total_carrito = carrito.reduce((total, item) => total + item.total, 0);
    let confirmar = confirm(`Total a pagar: $ ${total_carrito} ¿Desea finalizar la compra?`);
    if (confirmar) {
        carrito = [];
        alert('Compra finalizada');
        console.clear();
        console.log("------------ Compra Finalizada ------------")
    }



};

function menuPrincipal() {
    let opcion;
    do {
        opcion = prompt(
            "🌾 Bienvenido al Mercado Agroecológico 🌾\n\n1. Ver produtos\n2. Comprar produto\n3. Remover producto del carrito\n4. Ver carrito\n5. Finalizar compra\n6. Salir"
        );

        switch (opcion) {
            case "1":
                listar_productos(productos);
                break;
            case "2":
                agregar_al_carrito();
                break;
            case "3":
                remover_del_carrito();
                break;
            case "4":
                ver_carrito();
                break;
            case "5":
                finalizar_compra();
                break;
            case "6":
                alert("Gracias por visitarnos... Nos vemos pronto! 🌻");
                break;
            default:
                alert("Opção inválida!");
        }
    } while (opcion !== "6");
}

// Iniciar simulador
menuPrincipal();