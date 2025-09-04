import {CurrencyPipe, DatePipe} from '@angular/common';
import {Component, computed, input} from '@angular/core';
import {TipoTransacaoEnum, TransacaoModel} from '../../../models/transacao.model';

@Component({
  selector: 'app-transacao',
  imports: [DatePipe, CurrencyPipe],
  templateUrl: './transacao.html',
  styleUrl: './transacao.scss'
})
export class Transacao {
  transacaoTransacao = input.required<TransacaoModel>();

  valor = computed(() => {
    if (this.transacaoTransacao().tipo == TipoTransacaoEnum.SAQUE) {
      return -this.transacaoTransacao().valor;
    }
    return this.transacaoTransacao().valor;
  })
}
