package br.com.ugf.model;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "viagens")
public class Viagem {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_viagem") private Long idViagem;
    @Column(name = "id_cliente") private Long idCliente;
    @Column(name = "id_caminhao") private Long idCaminhao;
    @Column(name = "codigo_viagem") private String codigoViagem;
    @Column(name = "origem_cidade") private String origemCidade;
    @Column(name = "origem_estado") private String origemEstado;
    @Column(name = "destino_cidade") private String destinoCidade;
    @Column(name = "destino_estado") private String destinoEstado;
    @Column(name = "data_saida") private LocalDate dataSaida;
    @Column(name = "data_chegada") private LocalDate dataChegada;
    @Column(name = "tipo_carga") private String tipoCarga;
    @Column(name = "peso_carga_kg") private BigDecimal pesoCargaKg;
    @Column(name = "valor_frete") private BigDecimal valorFrete;
    @Column(name = "km_inicial") private BigDecimal kmInicial;
    @Column(name = "km_final") private BigDecimal kmFinal;
    @Column(name = "distancia_km") private BigDecimal distanciaKm;
    @Column(name = "status_viagem") private String statusViagem = "PLANEJADA";
    private String observacoes;
    @Column(name = "data_cadastro", insertable = false, updatable = false) private LocalDateTime dataCadastro;

    public Long getIdViagem() { return idViagem; } public void setIdViagem(Long v) { this.idViagem = v; }
    public Long getIdCliente() { return idCliente; } public void setIdCliente(Long v) { this.idCliente = v; }
    public Long getIdCaminhao() { return idCaminhao; } public void setIdCaminhao(Long v) { this.idCaminhao = v; }
    public String getCodigoViagem() { return codigoViagem; } public void setCodigoViagem(String v) { this.codigoViagem = v; }
    public String getOrigemCidade() { return origemCidade; } public void setOrigemCidade(String v) { this.origemCidade = v; }
    public String getOrigemEstado() { return origemEstado; } public void setOrigemEstado(String v) { this.origemEstado = v; }
    public String getDestinoCidade() { return destinoCidade; } public void setDestinoCidade(String v) { this.destinoCidade = v; }
    public String getDestinoEstado() { return destinoEstado; } public void setDestinoEstado(String v) { this.destinoEstado = v; }
    public LocalDate getDataSaida() { return dataSaida; } public void setDataSaida(LocalDate v) { this.dataSaida = v; }
    public LocalDate getDataChegada() { return dataChegada; } public void setDataChegada(LocalDate v) { this.dataChegada = v; }
    public String getTipoCarga() { return tipoCarga; } public void setTipoCarga(String v) { this.tipoCarga = v; }
    public BigDecimal getPesoCargaKg() { return pesoCargaKg; } public void setPesoCargaKg(BigDecimal v) { this.pesoCargaKg = v; }
    public BigDecimal getValorFrete() { return valorFrete; } public void setValorFrete(BigDecimal v) { this.valorFrete = v; }
    public BigDecimal getKmInicial() { return kmInicial; } public void setKmInicial(BigDecimal v) { this.kmInicial = v; }
    public BigDecimal getKmFinal() { return kmFinal; } public void setKmFinal(BigDecimal v) { this.kmFinal = v; }
    public BigDecimal getDistanciaKm() { return distanciaKm; } public void setDistanciaKm(BigDecimal v) { this.distanciaKm = v; }
    public String getStatusViagem() { return statusViagem; } public void setStatusViagem(String v) { this.statusViagem = v; }
    public String getObservacoes() { return observacoes; } public void setObservacoes(String v) { this.observacoes = v; }
    public LocalDateTime getDataCadastro() { return dataCadastro; }
}
