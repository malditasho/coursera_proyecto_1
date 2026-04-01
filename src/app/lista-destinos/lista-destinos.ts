import { Component } from '@angular/core';
import { DestinoViaje } from "../destino-viaje/destino-viaje";
import { DestinoViajeNuevo } from '../models/destino-viaje.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-lista-destinos',
  standalone: true,
  imports: [DestinoViaje, CommonModule],
  templateUrl: './lista-destinos.html',
  styleUrl: './lista-destinos.css',
})

export class ListaDestinos {

 destinos: DestinoViajeNuevo[];

  constructor() {
    this.destinos = [];
  }

  guardar(nombre: string, url: string): boolean {
    //console.log(`Guardando el nombre: ${nombre} y la url: ${url}`);

    //console.log( new DestinoViajeNuevo(nombre, url) );
    this.destinos.push( new DestinoViajeNuevo(nombre, url) );
    console.log(this.destinos);
    return false;
  }


}
