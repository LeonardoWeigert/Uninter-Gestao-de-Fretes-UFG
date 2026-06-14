package br.com.ugf.model;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "pagamentos_frete")
public class PagamentoFrete {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_pagamento") private Long idPagamento;
    @Column(name = "id_viagem") private Long idViagem;
    @Column(name = "valor_combinado") private BigDecimal valorCombinado;
    @Column(name = "valor_recebido") private BigDecimal valorRecebido = BigDecimal.ZERO;
    @Column(name = "data_prevista_pagamento") private LocalDate dataPrevistaPagamento;
    @Column(name = "data_pagamento") private LocalDate dataPagamento;
    @Column(name = "forma_pagamento") private String formaPagamento;
    @Column(name = "status_pagamento") private String statusPagamento = "PENDENTE";
    @Column(name = "comprovante_url") private String comprovanteUrl;
    private String observacoes;
    @Column(name = "data_cadastro", insertable = false, updatable = false) private LocalDateTime dataCadastro;

    public Long getIdPagamento() { return idPagamento; } public void setIdPagamento(Long v) { this.idPagamento = v; }
    public Long getIdViagem() { return idViagem; } public void setIdViagem(Long v) { this.idViagem = v; }
    public BigDecimal getValorCombinado() { return valorCombinado; } public void setValorCombinado(BigDecimal v) { this.valorCombinado = v; }
    public BigDecimal getValorRecebido() { return valorRecebido; } public void setValorRecebido(BigDecimal v) { this.valorRecebido = v; }
    public LocalDate getDataPrevistaPagamento() { return dataPrevistaPagamento; } public void setDataPrevistaPagamento(LocalDate v) { this.dataPrevistaPagamento = v; }
    public LocalDate getDataPagamento() { return dataPagamento; } public void setDataPagamento(LocalDate v) { this.dataPagamento = v; }
    public String getFormaPagamento() { return formaPagamento; } public void setFormaPagamento(String v) { this.formaPagamento = v; }
    public String getStatusPagamento() { return statusPagamento; } public void setStatusPagamento(String v) { this.statusPagamento = v; }
    public String getComprovanteUrl() { return comprovanteUrl; } public void setComprovanteUrl(String v) { this.comprovanteUrl = v; }
    public String getObservacoes() { return observacoes; } public void setObservacoes(String v) { this.observacoes = v; }
    public LocalDateTime getDataCadastro() { return dataCadastro; }
}
