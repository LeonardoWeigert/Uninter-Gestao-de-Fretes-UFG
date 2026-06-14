package br.com.ugf.controller;

import br.com.ugf.model.Viagem;
import br.com.ugf.repository.ViagemRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/viagens")
public class ViagemController {
    private final ViagemRepository repo;
    public ViagemController(ViagemRepository repo) { this.repo = repo; }

    @GetMapping public List<Viagem> listar() { return repo.findAll(); }
    @GetMapping("/{id}") public ResponseEntity<Viagem> get(@PathVariable Long id) {
        return repo.findById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }
    @PostMapping public Viagem criar(@RequestBody Viagem v) { return repo.save(v); }
    @PutMapping("/{id}") public ResponseEntity<Viagem> atualizar(@PathVariable Long id, @RequestBody Viagem v) {
        return repo.findById(id).map(e -> { v.setIdViagem(id); return ResponseEntity.ok(repo.save(v)); })
                .orElse(ResponseEntity.notFound().build());
    }
    @DeleteMapping("/{id}") public ResponseEntity<Void> deletar(@PathVariable Long id) {
        if (!repo.existsById(id)) return ResponseEntity.notFound().build();
        repo.deleteById(id); return ResponseEntity.noContent().build();
    }
}
