package br.com.ugf.controller;

import br.com.ugf.model.PagamentoFrete;
import br.com.ugf.repository.PagamentoFreteRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/pagamentos")
public class PagamentoFreteController {
    private final PagamentoFreteRepository repo;
    public PagamentoFreteController(PagamentoFreteRepository repo) { this.repo = repo; }

    @GetMapping public List<PagamentoFrete> listar() { return repo.findAll(); }
    @GetMapping("/{id}") public ResponseEntity<PagamentoFrete> get(@PathVariable Long id) {
        return repo.findById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }
    @GetMapping("/viagem/{idViagem}") public ResponseEntity<PagamentoFrete> porViagem(@PathVariable Long idViagem) {
        return repo.findByIdViagem(idViagem).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }
    @PostMapping public PagamentoFrete criar(@RequestBody PagamentoFrete p) { return repo.save(p); }
    @PutMapping("/{id}") public ResponseEntity<PagamentoFrete> atualizar(@PathVariable Long id, @RequestBody PagamentoFrete p) {
        return repo.findById(id).map(e -> { p.setIdPagamento(id); return ResponseEntity.ok(repo.save(p)); })
                .orElse(ResponseEntity.notFound().build());
    }
    @DeleteMapping("/{id}") public ResponseEntity<Void> deletar(@PathVariable Long id) {
        if (!repo.existsById(id)) return ResponseEntity.notFound().build();
        repo.deleteById(id); return ResponseEntity.noContent().build();
    }
}
