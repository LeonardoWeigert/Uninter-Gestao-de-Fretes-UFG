const API_BASE = "http://localhost:8080/api";

async function api(path, options = {}) {
  const res = await fetch(API_BASE + path, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (res.status === 204) return null;
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Erro ${res.status}: ${text || res.statusText}`);
  }
  return res.json();
}

const API = {
  caminhoes: {
    list: () => api("/caminhoes"),
    get: (id) => api(`/caminhoes/${id}`),
    create: (d) => api("/caminhoes", { method: "POST", body: JSON.stringify(d) }),
    update: (id, d) => api(`/caminhoes/${id}`, { method: "PUT", body: JSON.stringify(d) }),
    remove: (id) => api(`/caminhoes/${id}`, { method: "DELETE" }),
  },
  clientes: {
    list: () => api("/clientes"),
    get: (id) => api(`/clientes/${id}`),
    create: (d) => api("/clientes", { method: "POST", body: JSON.stringify(d) }),
    update: (id, d) => api(`/clientes/${id}`, { method: "PUT", body: JSON.stringify(d) }),
    remove: (id) => api(`/clientes/${id}`, { method: "DELETE" }),
  },
  viagens: {
    list: () => api("/viagens"),
    get: (id) => api(`/viagens/${id}`),
    create: (d) => api("/viagens", { method: "POST", body: JSON.stringify(d) }),
    update: (id, d) => api(`/viagens/${id}`, { method: "PUT", body: JSON.stringify(d) }),
    remove: (id) => api(`/viagens/${id}`, { method: "DELETE" }),
  },
  pagamentos: {
    list: () => api("/pagamentos"),
    create: (d) => api("/pagamentos", { method: "POST", body: JSON.stringify(d) }),
    update: (id, d) => api(`/pagamentos/${id}`, { method: "PUT", body: JSON.stringify(d) }),
    remove: (id) => api(`/pagamentos/${id}`, { method: "DELETE" }),
  },
  relatorios: {
    dashboard: () => api("/relatorios/dashboard"),
    resumo: () => api("/relatorios/resumo-financeiro"),
  },
};

const fmtBRL = (v) => (v == null ? "-" : Number(v).toLocaleString("pt-BR", { style: "currency", currency: "BRL" }));
const fmtDate = (d) => (!d ? "-" : new Date(d + "T00:00:00").toLocaleDateString("pt-BR"));
const statusBadge = (s) => {
  const map = {
    PAGO: "success", CONCLUIDA: "success",
    PENDENTE: "warning", PLANEJADA: "info",
    PARCIAL: "warning", EM_ANDAMENTO: "info",
    CANCELADA: "danger",
  };
  return `<span class="badge badge-${map[s] || "default"}">${s || "-"}</span>`;
};
