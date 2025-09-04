import { KeyValuePipe, TitleCasePipe } from '@angular/common';
import { Component, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TipoTransacaoEnum, TransacaoModel } from '../../models/transacao.model';

@Component({
  selector: 'app-form-nova-transacao',
  imports: [FormsModule, KeyValuePipe, TitleCasePipe],
  templateUrl: './form-nova-transacao.html',
  styleUrl: './form-nova-transacao.scss',
  standalone: true
})
export class FormNovaTransacao {

  valorTransacao = "";
  tipoTransacao = "";

  // manda pra cima/fora
  transacaoCriada = output<TransacaoModel>();
  tipoTransacaoEnum = TipoTransacaoEnum;

  onSubmit() {

    const transacao = new TransacaoModel(
      this.tipoTransacao as TipoTransacaoEnum,
      Number(this.valorTransacao)
    );

    this.transacaoCriada.emit(transacao);

    console.log(this.tipoTransacao);
    console.log(this.valorTransacao);

    this.resetForm();
  }

  private resetForm() {
    this.tipoTransacao = "";
    this.valorTransacao = "";
  }
}
