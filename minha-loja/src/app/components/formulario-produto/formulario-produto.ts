import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CurrencyPipe } from '@angular/common';

interface ProdutoCadastrado {
  nome: string;
  preco: number;
}

@Component({
  selector: 'app-formulario-produto',
  imports: [FormsModule, CurrencyPipe],
  templateUrl: './formulario-produto.html',
  styleUrl: './formulario-produto.css'
})
export class FormularioProduto {
  nome: string = '';
  preco: number = 0;

  produtos: ProdutoCadastrado[] = [];

  salvar() {
    if (this.nome.trim()) {
      this.produtos.push({ nome: this.nome, preco: this.preco });
      this.nome = '';
      this.preco = 0;
    }
  }
}
