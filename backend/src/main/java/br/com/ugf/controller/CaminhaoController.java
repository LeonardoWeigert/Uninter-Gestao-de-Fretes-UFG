package br.com.ugf.controller;

import br.com.ugf.model.Caminhao;
import br.com.ugf.repository.CaminhaoRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/caminhoes")
public class CaminhaoController {
    private final CaminhaoRepository repo;
    public CaminhaoController(CaminhaoRepository repo) { this.repo = repo; }

    @GetMapping public List<Caminhao> listar() { return repo.findAll(); }
    @GetMapping("/{id}") public ResponseEntity<Caminhao> get(@PathVariable Long id) {
        return repo.findById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }
    @PostMapping public Caminhao criar(@RequestBody Caminhao c) { return repo.save(c); }
    @PutMapping("/{id}") public ResponseEntity<Caminhao> atualizar(@PathVariable Long id, @RequestBody Caminhao c) {
        return repo.findById(id).map(e -> { c.setIdCaminhao(id); return ResponseEntity.ok(repo.save(c)); })
                .orElse(ResponseEntity.notFound().build());
    }
    @DeleteMapping("/{id}") public ResponseEntity<Void> deletar(@PathVariable Long id) {
        if (!repo.existsById(id)) return ResponseEntity.notFound().build();
        repo.deleteById(id); return ResponseEntity.noContent().build();
    }
}
