import {Component} from '@angular/core';

@Component({
    selector: 'app-panel-control',
    imports: [],
    templateUrl: './panel-control.html',
    styleUrl: './panel-control.scss',
})
export class PanelControl {

    productos: { title: string, text: string, price: number, stock: number }[] | [] = [
        {
            title: "Producto 1",
            text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aliquam at dicta dolorem dolorum eaque fugiat",
            price: 12, stock: 10
        },
        {
            title: "Producto 2",
            text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aliquam at dicta dolorem dolorum eaque fugiat",
            price: 5, stock: 2
        },
        {
            title: "Producto 3",
            text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aliquam at dicta dolorem dolorum eaque fugiat",
            price: 2, stock: 0
        },
    ]

    productoSeleccionado: { title: string, text: string, price: number, stock: number } | null = null;


    botonPresionado(producto: { title: string, text: string, price: number, stock: number }) {
        this.productoSeleccionado = producto;
    }

    cerrarPopup() {
        this.productoSeleccionado = null;
    }

}
