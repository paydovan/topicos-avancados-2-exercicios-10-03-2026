import { Component, signal } from '@angular/core';
import { Header } from './header/header';
import { Home } from './home/home';
import { Footer } from './footer/footer';
import { CardProduto } from './components/card-produto/card-produto';
import { FormularioProduto } from './components/formulario-produto/formulario-produto';

@Component({
  selector: 'app-root',
  imports: [
    Header,
    Home,
    Footer,
    CardProduto,
    FormularioProduto
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('minha-loja');

  onComprarProduto(nomeProduto: string) {
    alert(`Produto comprado: ${nomeProduto}`);
    console.log(`Produto comprado: ${nomeProduto}`);
  }
}

