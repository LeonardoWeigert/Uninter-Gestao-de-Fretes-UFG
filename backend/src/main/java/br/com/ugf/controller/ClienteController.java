package br.com.ugf.controller;

import br.com.ugf.model.Cliente;
import br.com.ugf.repository.ClienteRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/clientes")
public class ClienteController {
    private final ClienteRepository repo;
    public ClienteController(ClienteRepository repo) { this.repo = repo; }

    @GetMapping public List<Cliente> listar() { return repo.findAll(); }
    @GetMapping("/{id}") public ResponseEntity<Cliente> get(@PathVariable Long id) {
        return repo.findById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }
    @PostMapping public Cliente criar(@RequestBody Cliente c) { return repo.save(c); }
    @PutMapping("/{id}") public ResponseEntity<Cliente> atualizar(@PathVariable Long id, @RequestBody Cliente c) {
        return repo.findById(id).map(e -> { c.setIdCliente(id); return ResponseEntity.ok(repo.save(c)); })
                .orElse(ResponseEntity.notFound().build());
    }
    @DeleteMapping("/{id}") public ResponseEntity<Void> deletar(@PathVariable Long id) {
        if (!repo.existsById(id)) return ResponseEntity.notFound().build();
        repo.deleteById(id); return ResponseEntity.noContent().build();
    }
}
