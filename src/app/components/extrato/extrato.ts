import { Component, input } from '@angular/core';
import { TransacaoModel } from '../../models/transacao.model';
import { Transacao } from "./transacao/transacao";

@Component({
  selector: 'app-extrato',
  imports: [Transacao],
  templateUrl: './extrato.html',
  styleUrl: './extrato.scss'
})
export class Extrato {
  extratoTransacoes = input.required<TransacaoModel[]>();
}
