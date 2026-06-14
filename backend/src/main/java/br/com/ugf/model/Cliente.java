package br.com.ugf.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "clientes")
public class Cliente {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_cliente") private Long idCliente;
    @Column(name = "nome_razao_social") private String nomeRazaoSocial;
    @Column(name = "cpf_cnpj") private String cpfCnpj;
    @Column(name = "tipo_cliente") private String tipoCliente;
    private String telefone;
    private String email;
    private String endereco;
    private String cidade;
    private String estado;
    private String cep;
    private String observacoes;
    @Column(name = "`SnAtivo`") private String snAtivo = "S";
    @Column(name = "data_cadastro", insertable = false, updatable = false) private LocalDateTime dataCadastro;

    public Long getIdCliente() { return idCliente; } public void setIdCliente(Long v) { this.idCliente = v; }
    public String getNomeRazaoSocial() { return nomeRazaoSocial; } public void setNomeRazaoSocial(String v) { this.nomeRazaoSocial = v; }
    public String getCpfCnpj() { return cpfCnpj; } public void setCpfCnpj(String v) { this.cpfCnpj = v; }
    public String getTipoCliente() { return tipoCliente; } public void setTipoCliente(String v) { this.tipoCliente = v; }
    public String getTelefone() { return telefone; } public void setTelefone(String v) { this.telefone = v; }
    public String getEmail() { return email; } public void setEmail(String v) { this.email = v; }
    public String getEndereco() { return endereco; } public void setEndereco(String v) { this.endereco = v; }
    public String getCidade() { return cidade; } public void setCidade(String v) { this.cidade = v; }
    public String getEstado() { return estado; } public void setEstado(String v) { this.estado = v; }
    public String getCep() { return cep; } public void setCep(String v) { this.cep = v; }
    public String getObservacoes() { return observacoes; } public void setObservacoes(String v) { this.observacoes = v; }
    public String getSnAtivo() { return snAtivo; } public void setSnAtivo(String v) { this.snAtivo = v; }
    public LocalDateTime getDataCadastro() { return dataCadastro; }
}
