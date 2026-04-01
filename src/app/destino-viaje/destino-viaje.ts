import { Component, HostBinding, Input } from '@angular/core';
import { DestinoViajeNuevo } from '../models/destino-viaje.model';

@Component({
  selector: 'app-destino-viaje',
  standalone: true,
  imports: [],
  templateUrl: './destino-viaje.html',
  styleUrl: './destino-viaje.css',
})
export class DestinoViaje {
  @Input() destino: DestinoViajeNuevo;
  @HostBinding('attr.class') cssClass = 'col-md-4';

  constructor() {
   this.destino = new DestinoViajeNuevo('Nomnbre por defecto', 'https://example.com/imagen.jpg');
  }

  
}
