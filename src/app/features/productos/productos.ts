import {Component} from '@angular/core';
import {NgClass} from "@angular/common";

type categorias = "Pizzas" | "Perrito" | "Hamburguesas" | "Ensaladas";


@Component({
    selector: 'app-productos',
    imports: [
        NgClass
    ],
    templateUrl: './productos.html',
    styleUrl: './productos.scss',
})
export class Productos {

    categoriasUsadas : string[] = [];

    constructor() {
        /*
        * Python Version > 3.9
        * for producto in productos:
        *   if producto.category not in categoriasUsadas:
        *       categoriasUsadas.append(producto.category)
        *
        * */
        for (let i = 0; i < this.productos.length; i++) {
            if (!this.categoriasUsadas.includes(this.productos[i].category)) {
                this.categoriasUsadas.push(this.productos[i].category)
            }
        }

    }


    productos: { id: number, image: string, title: string, text: string, price: number, category: categorias }[] = [
        {
            id: 1,
            image: "https://www.sortirambnens.com/wp-content/uploads/2019/02/pizza-de-peperoni.jpg",
            title: "Pizza",
            text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ab aspernatur consectetur.",
            price: 12.5,
            category: "Pizzas"
        },
        {
            id: 2,
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFQTBttP_iBe2Z7pG3fDRj3EGP0Q9cICmRiA&s",
            title: "Hamburguesa",
            text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ab aspernatur consectetur.",
            price: 9,
            category: "Hamburguesas"
        },
        {
            id: 3,
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJrciWk89zIsYeLZnR73vq43QcPIwKGrNcQQ&s",
            title: "Pizza napolitana",
            text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ab aspernatur consectetur.",
            price: 14,
            category: "Pizzas"
        },
        {
            id: 4,
            image: "https://imagenes.cadena100.es/files/content_image/uploads/2024/09/20/66ed51b76cb69.jpeg",
            title: "Perrito caliente",
            text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ab aspernatur consectetur.",
            price: 7.50,
            category: "Perrito"
        }
    ];
    carrito: { id: number, image: string, title: string, text: string, price: number, category: categorias }[] = []
    precioTotal: number = 0;

    categoriaSeleccionada: categorias | null = null;

    filtrarPorCategoria(nombreCategoria: string) {
        if ((nombreCategoria as categorias) === this.categoriaSeleccionada) {
            this.categoriaSeleccionada = null;
        }
        else {
            this.categoriaSeleccionada = nombreCategoria as categorias;
        }
    }

    addCarrito(producto: { id: number, image: string, title: string, text: string, price: number, category: categorias }) {
        this.carrito.push(producto);

        this.precioTotal = this.carrito.reduce((cont, p) => cont + p.price, 0)
    }


}
