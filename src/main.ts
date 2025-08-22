import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { bootstrapApplication } from '@angular/platform-browser';
import { Gasto } from './Gasto';
@Component({
  selector: 'app-root-mi-aplicacion',
  imports: [FormsModule],
  template: `
   <div class="contenedor-principal">
  <div class="form presupuesto">
    <label for="presupuesto">Ingresa tu sueldo:</label>
    <input id="presupuesto" type="number" [(ngModel)]="presupuesto" 
    />
    <button> Listo </button>
  </div>

  <div class="form gasto">
  @if(saldoInicialIngresado()) {
<div class="form gasto">...</div>
}

    <h3>Agrega tus gastos aquí</h3>
    <div>
      <label for="nombre-gasto">Nombre:</label>
      <input
        id="nombre-gasto"
        type="text"
        [(ngModel)]="nombreGasto"
        (keyup.enter)="agregarGasto()"
      />
    </div>
    <div>
      <label for="cantidad-gasto">Cantidad:</label>
      <input
        id="cantidad-gasto"
        type="number"
        [(ngModel)]="cantidadGasto"
        (keyup.enter)="agregarGasto()"
      />
    </div>
    <button (click)="agregarGasto()">Listo</button>
  </div>

  <div class="contenedor-lista">
  @if(saldoInicialIngresado()) {
<div class="form gasto">...</div>
}

    <div class="restante">
      <p>Saldo disponible</p>
      <p>{{saldo_disponible()}} Bs</p>
    </div>

    <div class="restante">
      <p>Gasto realizado</p>
      <p>{{saldo()}} Bs</p>
    </div>

    <div class="caja-lista">
      <ul>
        @for (gasto of gastos(); track $index) {
        <li>
          <p>{{gasto.nombre}}</p>
          <div>
            <span>{{gasto.cantidad}} Bs</span>
            <button (click)="eliminarGasto($index, gasto.cantidad)">
      <img
        src="https://raw.githubusercontent.com/angular-bolivia/ng-she-workshop/develop/src/assets/trash-icon.svg"
        alt="Eliminar gasto"
      />
    </button>
  </div>
</li>
}
      
      </ul>
    </div>
  </div>
</div>
  `,
})
export class App {
  nombreGasto = signal('valor inicial');
  cantidadGasto = signal<number>(1000);
  gastos = signal<Gasto[]>([]);
  presupuesto = signal(0);
  saldo = signal(0);
  saldo_disponible = signal(0);
  saldoInicialIngresado = signal(false);

  agregarGasto(): void {
    const gasto = new Gasto(this.nombreGasto(), this.cantidadGasto());
    this.gastos.update((values) => [...values, gasto]);
    this.saldo.set(this.saldo() - gasto.cantidad);
    this.saldo_disponible.set(this.presupuesto() - gasto.cantidad);
    this.nombreGasto.set('');
    this.cantidadGasto.set(0);
  }
  ingresarSaldoInicial(): void {
    this.saldo.set(this.presupuesto());
  }
  eliminarGasto(indiceGasto: number, cantidadGasto: number): void {
    this.gastos.update((values) =>
      values.filter((_, index) => index !== indiceGasto)
    );
    this.saldo.set(this.saldo() + cantidadGasto);
  }
}

bootstrapApplication(App);
