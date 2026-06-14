package br.com.ugf.controller;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import org.springframework.web.bind.annotation.*;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/relatorios")
public class RelatorioController {

    @PersistenceContext private EntityManager em;

    @GetMapping("/resumo-financeiro")
    @SuppressWarnings("unchecked")
    public List<Map<String, Object>> resumoFinanceiro() {
        List<Object[]> rows = em.createNativeQuery(
            "SELECT id_viagem, codigo_viagem, cliente, placa_caminhao, origem, destino, " +
            "data_saida, data_chegada, valor_frete, valor_combinado, valor_recebido, " +
            "valor_em_aberto, percentual_recebido, status_pagamento, status_viagem, " +
            "data_prevista_pagamento, data_pagamento, forma_pagamento " +
            "FROM vw_resumo_financeiro_viagem ORDER BY data_saida DESC"
        ).getResultList();

        String[] cols = {"id_viagem","codigo_viagem","cliente","placa_caminhao","origem","destino",
            "data_saida","data_chegada","valor_frete","valor_combinado","valor_recebido",
            "valor_em_aberto","percentual_recebido","status_pagamento","status_viagem",
            "data_prevista_pagamento","data_pagamento","forma_pagamento"};

        return rows.stream().map(r -> {
            Map<String, Object> m = new HashMap<>();
            for (int i = 0; i < cols.length; i++) m.put(cols[i], r[i]);
            return m;
        }).toList();
    }

    @GetMapping("/dashboard")
    public Map<String, Object> dashboard() {
        Object[] r = (Object[]) em.createNativeQuery(
            "SELECT " +
            " COALESCE(SUM(valor_combinado),0), " +
            " COALESCE(SUM(valor_recebido),0), " +
            " COALESCE(SUM(valor_em_aberto),0), " +
            " COUNT(*), " +
            " SUM(CASE WHEN status_viagem='CONCLUIDA' THEN 1 ELSE 0 END), " +
            " SUM(CASE WHEN status_viagem='EM_ANDAMENTO' THEN 1 ELSE 0 END), " +
            " SUM(CASE WHEN status_viagem='PLANEJADA' THEN 1 ELSE 0 END), " +
            " SUM(CASE WHEN status_pagamento='PENDENTE' THEN 1 ELSE 0 END), " +
            " SUM(CASE WHEN status_pagamento='PARCIAL' THEN 1 ELSE 0 END), " +
            " SUM(CASE WHEN status_pagamento='PAGO' THEN 1 ELSE 0 END) " +
            "FROM vw_resumo_financeiro_viagem"
        ).getSingleResult();

        Map<String, Object> m = new HashMap<>();
        m.put("totalCombinado", r[0]);
        m.put("totalRecebido", r[1]);
        m.put("totalEmAberto", r[2]);
        m.put("totalViagens", r[3]);
        m.put("viagensConcluidas", r[4]);
        m.put("viagensEmAndamento", r[5]);
        m.put("viagensPlanejadas", r[6]);
        m.put("pagamentosPendentes", r[7]);
        m.put("pagamentosParciais", r[8]);
        m.put("pagamentosPagos", r[9]);
        return m;
    }
}
