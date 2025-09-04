import {Component, computed, signal} from '@angular/core';
import {Banner} from "./components/banner/banner";
import {Extrato} from "./components/extrato/extrato";
import {FormNovaTransacao} from "./components/form-nova-transacao/form-nova-transacao";
import {TipoTransacaoEnum, TransacaoModel} from './models/transacao.model';

@Component({
  selector: 'app-root',
  imports: [Banner, FormNovaTransacao, Extrato],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {

  transacoes = signal<TransacaoModel[]>([]);

  saldo = computed(() => {
    return this.transacoes().reduce((acc, transacao) => {
      switch (transacao.tipo) {
        case TipoTransacaoEnum.DEPOSITO:
          return acc + transacao.valor;
        case TipoTransacaoEnum.SAQUE:
          return acc - transacao.valor;
        default:
          return acc;
      }
    }, 0);
  });

  processarTransacao(transacao: TransacaoModel) {
    console.log(transacao)

    if (transacao.tipo === TipoTransacaoEnum.SAQUE && transacao.valor > this.saldo()) {
      return alert('Saldo insuficiente!');
    }

    this.transacoes.update((listaAtual) => [transacao, ...listaAtual]);
  }
}
