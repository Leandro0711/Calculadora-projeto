import { Component } from '@angular/core';

@Component({
  selector: 'app-calculadora',
  standalone: true,
  templateUrl: './calculadora.component.html',
  styleUrls: ['./calculadora.component.css']
})
export class CalculadoraComponent {

  display: string = '';

  add(valor: string) {
    this.display += valor;
  }

  limpar() {
    this.display = '';
  }

  calc() {
    try {
      this.display = eval(this.display).toString();
    } catch {
      this.display = 'Erro';
    }
  }
}