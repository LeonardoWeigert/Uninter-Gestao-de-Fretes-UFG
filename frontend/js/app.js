const view = document.getElementById("view");
const pageTitle = document.getElementById("page-title");
const modalBg = document.getElementById("modal-bg");
const modalTitle = document.getElementById("modal-title");
const modalBody = document.getElementById("modal-body");

const routes = {
  dashboard: { title: "Dashboard", render: renderDashboard },
  viagens: { title: "Viagens", render: renderViagens },
  lucro: { title: "Lucro da Viagem", render: renderLucro },
  caminhoes: { title: "Caminhões", render: renderCaminhoes },
  agenda: { title: "Agenda de Viagens", render: renderAgenda },
  relatorios: { title: "Relatórios Financeiros", render: renderRelatorios },
  clientes: { title: "Clientes / Contratantes", render: renderClientes },
  pagamentos: { title: "Controle de Pagamentos", render: renderPagamentos },
};

function navigate() {
  const hash = (location.hash || "#dashboard").slice(1);
  const route = routes[hash] || routes.dashboard;
  document.querySelectorAll("#nav a").forEach(a => {
    a.classList.toggle("active", a.getAttribute("href") === "#" + hash);
  });
  pageTitle.textContent = route.title;
  view.innerHTML = '<div class="empty">Carregando...</div>';
  route.render().catch(err => {
    view.innerHTML = `<div class="panel"><div class="panel-body" style="color:#dc2626">
      <strong>Erro ao carregar:</strong> ${err.message}<br>
      <small>Verifique se o Spring Boot está rodando e se o MySQL/XAMPP está ativo.</small>
    </div></div>`;
  });
}
window.addEventListener("hashchange", navigate);
window.addEventListener("load", navigate);

function openModal(title, html) {
  modalTitle.textContent = title;
  modalBody.innerHTML = html;
  modalBg.classList.add("open");
}
function closeModal() { modalBg.classList.remove("open"); }
modalBg.addEventListener("click", (e) => { if (e.target === modalBg) closeModal(); });

async function renderDashboard() {
  const [d, resumo] = await Promise.all([API.relatorios.dashboard(), API.relatorios.resumo()]);
  const proximas = resumo.filter(r => r.status_viagem !== "CONCLUIDA").slice(0, 5);
  const recebidos = resumo.filter(r => Number(r.valor_recebido) > 0).slice(0, 5);

  view.innerHTML = `
    <div class="cards">
      <div class="card green"><div class="label">Total Recebido</div><div class="value">${fmtBRL(d.totalRecebido)}</div></div>
      <div class="card red"><div class="label">A Receber</div><div class="value">${fmtBRL(d.totalEmAberto)}</div></div>
      <div class="card blue"><div class="label">Total Combinado</div><div class="value">${fmtBRL(d.totalCombinado)}</div></div>
      <div class="card"><div class="label">Total de Viagens</div><div class="value">${d.totalViagens}</div></div>
      <div class="card amber"><div class="label">Em Andamento</div><div class="value">${d.viagensEmAndamento || 0}</div></div>
      <div class="card"><div class="label">Planejadas</div><div class="value">${d.viagensPlanejadas || 0}</div></div>
    </div>

    <div class="panel">
      <div class="panel-header"><h3>Próximas viagens / Viagens em andamento</h3></div>
      <div class="panel-body" style="padding:0">
        <table>
          <thead><tr><th>Código</th><th>Cliente</th><th>Rota</th><th>Saída</th><th>Status</th><th class="text-right">Valor</th></tr></thead>
          <tbody>
            ${proximas.length ? proximas.map(r => `
              <tr>
                <td>${r.codigo_viagem || "-"}</td>
                <td>${r.cliente}</td>
                <td>${r.origem} → ${r.destino}</td>
                <td>${fmtDate(r.data_saida)}</td>
                <td>${statusBadge(r.status_viagem)}</td>
                <td class="text-right">${fmtBRL(r.valor_frete)}</td>
              </tr>`).join("") : `<tr><td colspan="6" class="empty">Nenhuma viagem pendente</td></tr>`}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

async function renderCaminhoes() {
  const list = await API.caminhoes.list();
  view.innerHTML = `
    <div class="toolbar">
      <div></div>
      <button class="btn" onclick="formCaminhao()">+ Novo Caminhão</button>
    </div>
    <div class="panel"><div class="panel-body" style="padding:0">
      <table>
        <thead><tr><th>Placa</th><th>Marca/Modelo</th><th>Ano</th><th>Tipo</th><th>Capacidade</th><th>KM atual</th><th>Ações</th></tr></thead>
        <tbody>${list.length ? list.map(c => `
          <tr>
            <td><strong>${c.placa}</strong></td>
            <td>${c.marca} ${c.modelo}</td>
            <td>${c.ano}</td>
            <td>${c.tipo || "-"}</td>
            <td>${c.capacidadeCargaKg ? Number(c.capacidadeCargaKg).toLocaleString("pt-BR") + " kg" : "-"}</td>
            <td>${c.kmAtual ? Number(c.kmAtual).toLocaleString("pt-BR") + " km" : "-"}</td>
            <td>
              <button class="btn btn-sm" onclick='formCaminhao(${JSON.stringify(c)})'>Editar</button>
              <button class="btn btn-sm btn-danger" onclick="delCaminhao(${c.idCaminhao})">Excluir</button>
            </td>
          </tr>`).join("") : `<tr><td colspan="7" class="empty">Nenhum caminhão cadastrado</td></tr>`}</tbody>
      </table>
    </div></div>
  `;
}
function formCaminhao(c = {}) {
  openModal(c.idCaminhao ? "Editar Caminhão" : "Novo Caminhão", `
    <form onsubmit="saveCaminhao(event, ${c.idCaminhao || "null"})">
      <div class="form-grid">
        <div class="field"><label>Placa *</label><input name="placa" required value="${c.placa || ""}"></div>
        <div class="field"><label>Renavam</label><input name="renavam" value="${c.renavam || ""}"></div>
        <div class="field"><label>Marca *</label><input name="marca" required value="${c.marca || ""}"></div>
        <div class="field"><label>Modelo *</label><input name="modelo" required value="${c.modelo || ""}"></div>
        <div class="field"><label>Ano *</label><input type="number" name="ano" required value="${c.ano || ""}"></div>
        <div class="field"><label>Tipo</label><input name="tipo" value="${c.tipo || ""}"></div>
        <div class="field"><label>Capacidade (kg)</label><input type="number" step="0.01" name="capacidadeCargaKg" value="${c.capacidadeCargaKg || ""}"></div>
        <div class="field"><label>KM atual</label><input type="number" step="0.01" name="kmAtual" value="${c.kmAtual || ""}"></div>
      </div>
      <div class="form-actions">
        <button type="button" class="btn btn-secondary" onclick="closeModal()">Cancelar</button>
        <button type="submit" class="btn">Salvar</button>
      </div>
    </form>`);
}
async function saveCaminhao(e, id) {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.target));
  ["ano","capacidadeCargaKg","kmAtual"].forEach(k => { if (data[k] === "") delete data[k]; });
  try {
    if (id) await API.caminhoes.update(id, data); else await API.caminhoes.create(data);
    closeModal(); navigate();
  } catch (err) { alert(err.message); }
}
async function delCaminhao(id) {
  if (!confirm("Excluir caminhão?")) return;
  try { await API.caminhoes.remove(id); navigate(); } catch (e) { alert(e.message); }
}

async function renderClientes() {
  const list = await API.clientes.list();
  view.innerHTML = `
    <div class="toolbar"><div></div><button class="btn" onclick="formCliente()">+ Novo Cliente</button></div>
    <div class="panel"><div class="panel-body" style="padding:0">
      <table>
        <thead><tr><th>Nome / Razão Social</th><th>CPF/CNPJ</th><th>Tipo</th><th>Cidade/UF</th><th>Telefone</th><th>Ações</th></tr></thead>
        <tbody>${list.length ? list.map(c => `
          <tr>
            <td><strong>${c.nomeRazaoSocial}</strong></td>
            <td>${c.cpfCnpj || "-"}</td>
            <td>${c.tipoCliente}</td>
            <td>${c.cidade || "-"}/${c.estado || "-"}</td>
            <td>${c.telefone || "-"}</td>
            <td>
              <button class="btn btn-sm" onclick='formCliente(${JSON.stringify(c)})'>Editar</button>
              <button class="btn btn-sm btn-danger" onclick="delCliente(${c.idCliente})">Excluir</button>
            </td>
          </tr>`).join("") : `<tr><td colspan="6" class="empty">Nenhum cliente cadastrado</td></tr>`}</tbody>
      </table>
    </div></div>`;
}
function formCliente(c = {}) {
  openModal(c.idCliente ? "Editar Cliente" : "Novo Cliente", `
    <form onsubmit="saveCliente(event, ${c.idCliente || "null"})">
      <div class="form-grid">
        <div class="field full"><label>Nome / Razão Social *</label><input name="nomeRazaoSocial" required value="${c.nomeRazaoSocial || ""}"></div>
        <div class="field"><label>CPF/CNPJ</label><input name="cpfCnpj" value="${c.cpfCnpj || ""}"></div>
        <div class="field"><label>Tipo *</label>
          <select name="tipoCliente" required>
            <option value="FISICA" ${c.tipoCliente==="FISICA"?"selected":""}>Física</option>
            <option value="JURIDICA" ${c.tipoCliente==="JURIDICA"?"selected":""}>Jurídica</option>
          </select></div>
        <div class="field"><label>Telefone</label><input name="telefone" value="${c.telefone || ""}"></div>
        <div class="field"><label>E-mail</label><input type="email" name="email" value="${c.email || ""}"></div>
        <div class="field full"><label>Endereço</label><input name="endereco" value="${c.endereco || ""}"></div>
        <div class="field"><label>Cidade</label><input name="cidade" value="${c.cidade || ""}"></div>
        <div class="field"><label>UF</label><input name="estado" maxlength="2" value="${c.estado || ""}"></div>
        <div class="field"><label>CEP</label><input name="cep" value="${c.cep || ""}"></div>
        <div class="field full"><label>Observações</label><textarea name="observacoes" rows="2">${c.observacoes || ""}</textarea></div>
      </div>
      <div class="form-actions">
        <button type="button" class="btn btn-secondary" onclick="closeModal()">Cancelar</button>
        <button type="submit" class="btn">Salvar</button>
      </div>
    </form>`);
}
async function saveCliente(e, id) {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.target));
  try {
    if (id) await API.clientes.update(id, data); else await API.clientes.create(data);
    closeModal(); navigate();
  } catch (err) { alert(err.message); }
}
async function delCliente(id) {
  if (!confirm("Excluir cliente?")) return;
  try { await API.clientes.remove(id); navigate(); } catch (e) { alert(e.message); }
}

async function renderViagens() {
  const [viagens, clientes, caminhoes] = await Promise.all([API.viagens.list(), API.clientes.list(), API.caminhoes.list()]);
  const cliMap = Object.fromEntries(clientes.map(c => [c.idCliente, c.nomeRazaoSocial]));
  const camMap = Object.fromEntries(caminhoes.map(c => [c.idCaminhao, c.placa]));
  window.__clientes = clientes; window.__caminhoes = caminhoes;

  view.innerHTML = `
    <div class="toolbar"><div></div><button class="btn" onclick="formViagem()">+ Nova Viagem</button></div>
    <div class="panel"><div class="panel-body" style="padding:0">
      <table>
        <thead><tr><th>Código</th><th>Cliente</th><th>Caminhão</th><th>Rota</th><th>Saída</th><th class="text-right">Valor</th><th>Status</th><th>Ações</th></tr></thead>
        <tbody>${viagens.length ? viagens.map(v => `
          <tr>
            <td>${v.codigoViagem || "-"}</td>
            <td>${cliMap[v.idCliente] || "-"}</td>
            <td>${camMap[v.idCaminhao] || "-"}</td>
            <td>${v.origemCidade}/${v.origemEstado} → ${v.destinoCidade}/${v.destinoEstado}</td>
            <td>${fmtDate(v.dataSaida)}</td>
            <td class="text-right">${fmtBRL(v.valorFrete)}</td>
            <td>${statusBadge(v.statusViagem)}</td>
            <td>
              <button class="btn btn-sm" onclick='formViagem(${JSON.stringify(v)})'>Editar</button>
              <button class="btn btn-sm btn-danger" onclick="delViagem(${v.idViagem})">Excluir</button>
            </td>
          </tr>`).join("") : `<tr><td colspan="8" class="empty">Nenhuma viagem cadastrada</td></tr>`}</tbody>
      </table>
    </div></div>`;
}
function formViagem(v = {}) {
  const cliOpts = window.__clientes.map(c => `<option value="${c.idCliente}" ${v.idCliente==c.idCliente?"selected":""}>${c.nomeRazaoSocial}</option>`).join("");
  const camOpts = window.__caminhoes.map(c => `<option value="${c.idCaminhao}" ${v.idCaminhao==c.idCaminhao?"selected":""}>${c.placa} - ${c.modelo}</option>`).join("");
  openModal(v.idViagem ? "Editar Viagem" : "Nova Viagem", `
    <form onsubmit="saveViagem(event, ${v.idViagem || "null"})">
      <div class="form-grid">
        <div class="field"><label>Código</label><input name="codigoViagem" value="${v.codigoViagem || ""}"></div>
        <div class="field"><label>Status</label>
          <select name="statusViagem">
            ${["PLANEJADA","EM_ANDAMENTO","CONCLUIDA","CANCELADA"].map(s => `<option ${v.statusViagem===s?"selected":""}>${s}</option>`).join("")}
          </select></div>
        <div class="field"><label>Cliente *</label><select name="idCliente" required><option value="">Selecione</option>${cliOpts}</select></div>
        <div class="field"><label>Caminhão *</label><select name="idCaminhao" required><option value="">Selecione</option>${camOpts}</select></div>
        <div class="field"><label>Origem cidade *</label><input name="origemCidade" required value="${v.origemCidade || ""}"></div>
        <div class="field"><label>Origem UF *</label><input name="origemEstado" maxlength="2" required value="${v.origemEstado || ""}"></div>
        <div class="field"><label>Destino cidade *</label><input name="destinoCidade" required value="${v.destinoCidade || ""}"></div>
        <div class="field"><label>Destino UF *</label><input name="destinoEstado" maxlength="2" required value="${v.destinoEstado || ""}"></div>
        <div class="field"><label>Data saída *</label><input type="date" name="dataSaida" required value="${v.dataSaida || ""}"></div>
        <div class="field"><label>Data chegada</label><input type="date" name="dataChegada" value="${v.dataChegada || ""}"></div>
        <div class="field"><label>Tipo carga</label><input name="tipoCarga" value="${v.tipoCarga || ""}"></div>
        <div class="field"><label>Peso (kg)</label><input type="number" step="0.01" name="pesoCargaKg" value="${v.pesoCargaKg || ""}"></div>
        <div class="field"><label>Valor frete *</label><input type="number" step="0.01" name="valorFrete" required value="${v.valorFrete || ""}"></div>
        <div class="field"><label>Distância (km)</label><input type="number" step="0.01" name="distanciaKm" value="${v.distanciaKm || ""}"></div>
        <div class="field"><label>KM inicial</label><input type="number" step="0.01" name="kmInicial" value="${v.kmInicial || ""}"></div>
        <div class="field"><label>KM final</label><input type="number" step="0.01" name="kmFinal" value="${v.kmFinal || ""}"></div>
        <div class="field full"><label>Observações</label><textarea name="observacoes" rows="2">${v.observacoes || ""}</textarea></div>
      </div>
      <div class="form-actions">
        <button type="button" class="btn btn-secondary" onclick="closeModal()">Cancelar</button>
        <button type="submit" class="btn">Salvar</button>
      </div>
    </form>`);
}
async function saveViagem(e, id) {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.target));
  ["idCliente","idCaminhao"].forEach(k => data[k] = Number(data[k]));
  ["pesoCargaKg","distanciaKm","kmInicial","kmFinal","valorFrete"].forEach(k => { if (data[k] === "") delete data[k]; });
  ["dataChegada"].forEach(k => { if (!data[k]) delete data[k]; });
  try {
    if (id) await API.viagens.update(id, data); else await API.viagens.create(data);
    closeModal(); navigate();
  } catch (err) { alert(err.message); }
}
async function delViagem(id) {
  if (!confirm("Excluir viagem? (também excluirá o pagamento associado)")) return;
  try { await API.viagens.remove(id); navigate(); } catch (e) { alert(e.message); }
}

async function renderPagamentos() {
  const [pagamentos, viagens] = await Promise.all([API.pagamentos.list(), API.viagens.list()]);
  const viaMap = Object.fromEntries(viagens.map(v => [v.idViagem, v.codigoViagem || `#${v.idViagem}`]));
  window.__viagens = viagens;

  view.innerHTML = `
    <div class="toolbar"><div></div><button class="btn" onclick="formPagamento()">+ Novo Pagamento</button></div>
    <div class="panel"><div class="panel-body" style="padding:0">
      <table>
        <thead><tr><th>Viagem</th><th class="text-right">Combinado</th><th class="text-right">Recebido</th><th class="text-right">Em aberto</th><th>Previsão</th><th>Forma</th><th>Status</th><th>Ações</th></tr></thead>
        <tbody>${pagamentos.length ? pagamentos.map(p => {
          const aberto = Number(p.valorCombinado || 0) - Number(p.valorRecebido || 0);
          return `<tr>
            <td>${viaMap[p.idViagem] || "-"}</td>
            <td class="text-right">${fmtBRL(p.valorCombinado)}</td>
            <td class="text-right text-green">${fmtBRL(p.valorRecebido)}</td>
            <td class="text-right ${aberto > 0 ? "text-red" : ""}">${fmtBRL(aberto)}</td>
            <td>${fmtDate(p.dataPrevistaPagamento)}</td>
            <td>${p.formaPagamento || "-"}</td>
            <td>${statusBadge(p.statusPagamento)}</td>
            <td>
              <button class="btn btn-sm" onclick='formPagamento(${JSON.stringify(p)})'>Editar</button>
              <button class="btn btn-sm btn-danger" onclick="delPagamento(${p.idPagamento})">Excluir</button>
            </td>
          </tr>`;
        }).join("") : `<tr><td colspan="8" class="empty">Nenhum pagamento cadastrado</td></tr>`}</tbody>
      </table>
    </div></div>`;
}
function formPagamento(p = {}) {
  const viaOpts = window.__viagens.map(v => `<option value="${v.idViagem}" ${p.idViagem==v.idViagem?"selected":""}>${v.codigoViagem || "#"+v.idViagem} - ${fmtBRL(v.valorFrete)}</option>`).join("");
  openModal(p.idPagamento ? "Editar Pagamento" : "Novo Pagamento", `
    <form onsubmit="savePagamento(event, ${p.idPagamento || "null"})">
      <div class="form-grid">
        <div class="field full"><label>Viagem *</label><select name="idViagem" required><option value="">Selecione</option>${viaOpts}</select></div>
        <div class="field"><label>Valor combinado *</label><input type="number" step="0.01" name="valorCombinado" required value="${p.valorCombinado || ""}"></div>
        <div class="field"><label>Valor recebido</label><input type="number" step="0.01" name="valorRecebido" value="${p.valorRecebido || 0}"></div>
        <div class="field"><label>Data prevista</label><input type="date" name="dataPrevistaPagamento" value="${p.dataPrevistaPagamento || ""}"></div>
        <div class="field"><label>Data pagamento</label><input type="date" name="dataPagamento" value="${p.dataPagamento || ""}"></div>
        <div class="field"><label>Forma pagamento</label>
          <select name="formaPagamento">
            <option value="">--</option>
            ${["PIX","Dinheiro","Transferência","Boleto","Cheque"].map(f => `<option ${p.formaPagamento===f?"selected":""}>${f}</option>`).join("")}
          </select></div>
        <div class="field"><label>Status *</label>
          <select name="statusPagamento" required>
            ${["PENDENTE","PARCIAL","PAGO","CANCELADO"].map(s => `<option ${p.statusPagamento===s?"selected":""}>${s}</option>`).join("")}
          </select></div>
        <div class="field full"><label>Observações</label><textarea name="observacoes" rows="2">${p.observacoes || ""}</textarea></div>
      </div>
      <div class="form-actions">
        <button type="button" class="btn btn-secondary" onclick="closeModal()">Cancelar</button>
        <button type="submit" class="btn">Salvar</button>
      </div>
    </form>`);
}
async function savePagamento(e, id) {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.target));
  data.idViagem = Number(data.idViagem);
  ["dataPrevistaPagamento","dataPagamento","formaPagamento","observacoes"].forEach(k => { if (!data[k]) delete data[k]; });
  try {
    if (id) await API.pagamentos.update(id, data); else await API.pagamentos.create(data);
    closeModal(); navigate();
  } catch (err) { alert(err.message); }
}
async function delPagamento(id) {
  if (!confirm("Excluir pagamento?")) return;
  try { await API.pagamentos.remove(id); navigate(); } catch (e) { alert(e.message); }
}

async function renderLucro() {
  const resumo = await API.relatorios.resumo();
  view.innerHTML = `
    <div class="panel">
      <div class="panel-header"><h3>Cálculo financeiro por viagem</h3></div>
      <div class="panel-body" style="padding:0">
        <table>
          <thead><tr><th>Viagem</th><th>Cliente</th><th>Rota</th><th class="text-right">Valor Frete</th><th class="text-right">Combinado</th><th class="text-right">Recebido</th><th class="text-right">Em Aberto</th><th>% Recebido</th></tr></thead>
          <tbody>${resumo.length ? resumo.map(r => `
            <tr>
              <td>${r.codigo_viagem || "-"}</td>
              <td>${r.cliente}</td>
              <td>${r.origem} → ${r.destino}</td>
              <td class="text-right">${fmtBRL(r.valor_frete)}</td>
              <td class="text-right">${fmtBRL(r.valor_combinado)}</td>
              <td class="text-right text-green">${fmtBRL(r.valor_recebido)}</td>
              <td class="text-right ${Number(r.valor_em_aberto) > 0 ? "text-red" : ""}">${fmtBRL(r.valor_em_aberto)}</td>
              <td>${r.percentual_recebido != null ? Number(r.percentual_recebido).toFixed(2) + "%" : "-"}</td>
            </tr>`).join("") : `<tr><td colspan="8" class="empty">Sem dados</td></tr>`}</tbody>
        </table>
      </div>
    </div>`;
}

async function renderAgenda() {
  const viagens = await API.viagens.list();
  const futuras = viagens.filter(v => v.statusViagem !== "CONCLUIDA" && v.statusViagem !== "CANCELADA")
    .sort((a,b) => a.dataSaida.localeCompare(b.dataSaida));
  view.innerHTML = `
    <div class="panel">
      <div class="panel-header"><h3>Próximas viagens agendadas</h3></div>
      <div class="panel-body" style="padding:0">
        <table>
          <thead><tr><th>Data Saída</th><th>Código</th><th>Rota</th><th>Status</th><th class="text-right">Valor</th></tr></thead>
          <tbody>${futuras.length ? futuras.map(v => `
            <tr>
              <td><strong>${fmtDate(v.dataSaida)}</strong></td>
              <td>${v.codigoViagem || "-"}</td>
              <td>${v.origemCidade}/${v.origemEstado} → ${v.destinoCidade}/${v.destinoEstado}</td>
              <td>${statusBadge(v.statusViagem)}</td>
              <td class="text-right">${fmtBRL(v.valorFrete)}</td>
            </tr>`).join("") : `<tr><td colspan="5" class="empty">Sem viagens agendadas</td></tr>`}</tbody>
        </table>
      </div>
    </div>`;
}

async function renderRelatorios() {
  const [d, resumo] = await Promise.all([API.relatorios.dashboard(), API.relatorios.resumo()]);
  view.innerHTML = `
    <div class="cards">
      <div class="card green"><div class="label">Recebido</div><div class="value">${fmtBRL(d.totalRecebido)}</div></div>
      <div class="card red"><div class="label">A Receber</div><div class="value">${fmtBRL(d.totalEmAberto)}</div></div>
      <div class="card blue"><div class="label">Total Combinado</div><div class="value">${fmtBRL(d.totalCombinado)}</div></div>
    </div>
    <div class="panel">
      <div class="panel-header"><h3>Resumo Financeiro Completo</h3></div>
      <div class="panel-body" style="padding:0">
        <table>
          <thead><tr>
            <th>Código</th><th>Cliente</th><th>Placa</th><th>Rota</th><th>Saída</th><th class="text-right">Combinado</th><th class="text-right">Recebido</th><th class="text-right">Em Aberto</th><th>Pagto</th><th>Viagem</th></tr></thead>
          <tbody>${resumo.map(r => `
            <tr>
              <td>${r.codigo_viagem || "-"}</td>
              <td>${r.cliente}</td>
              <td>${r.placa_caminhao}</td>
              <td>${r.origem} → ${r.destino}</td>
              <td>${fmtDate(r.data_saida)}</td>
              <td class="text-right">${fmtBRL(r.valor_combinado)}</td>
              <td class="text-right text-green">${fmtBRL(r.valor_recebido)}</td>
              <td class="text-right ${Number(r.valor_em_aberto) > 0 ? "text-red" : ""}">${fmtBRL(r.valor_em_aberto)}</td>
              <td>${statusBadge(r.status_pagamento)}</td>
              <td>${statusBadge(r.status_viagem)}</td>
            </tr>`).join("")}</tbody>
        </table>
      </div>
    </div>`;
}
