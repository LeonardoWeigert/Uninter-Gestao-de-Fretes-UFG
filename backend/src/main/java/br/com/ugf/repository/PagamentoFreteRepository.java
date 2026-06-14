package br.com.ugf.repository;

import br.com.ugf.model.PagamentoFrete;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface PagamentoFreteRepository extends JpaRepository<PagamentoFrete, Long> {
    Optional<PagamentoFrete> findByIdViagem(Long idViagem);
}
