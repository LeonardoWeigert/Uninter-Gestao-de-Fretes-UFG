package br.com.ugf.model;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "caminhoes")
public class Caminhao {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_caminhao") private Long idCaminhao;
    private String placa;
    private String marca;
    private String modelo;
    private Integer ano;
    private String tipo;
    @Column(name = "capacidade_carga_kg") private BigDecimal capacidadeCargaKg;
    @Column(name = "km_atual") private BigDecimal kmAtual;
    private String renavam;
    @Column(name = "`SnAtivo`") private String snAtivo = "S";
    @Column(name = "data_cadastro", insertable = false, updatable = false) private LocalDateTime dataCadastro;

    public Long getIdCaminhao() { return idCaminhao; } public void setIdCaminhao(Long v) { this.idCaminhao = v; }
    public String getPlaca() { return placa; } public void setPlaca(String v) { this.placa = v; }
    public String getMarca() { return marca; } public void setMarca(String v) { this.marca = v; }
    public String getModelo() { return modelo; } public void setModelo(String v) { this.modelo = v; }
    public Integer getAno() { return ano; } public void setAno(Integer v) { this.ano = v; }
    public String getTipo() { return tipo; } public void setTipo(String v) { this.tipo = v; }
    public BigDecimal getCapacidadeCargaKg() { return capacidadeCargaKg; } public void setCapacidadeCargaKg(BigDecimal v) { this.capacidadeCargaKg = v; }
    public BigDecimal getKmAtual() { return kmAtual; } public void setKmAtual(BigDecimal v) { this.kmAtual = v; }
    public String getRenavam() { return renavam; } public void setRenavam(String v) { this.renavam = v; }
    public String getSnAtivo() { return snAtivo; } public void setSnAtivo(String v) { this.snAtivo = v; }
    public LocalDateTime getDataCadastro() { return dataCadastro; }
}
