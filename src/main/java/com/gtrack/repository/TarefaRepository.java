package com.gtrack.repository;

import com.gtrack.model.Tarefa;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface TarefaRepository extends JpaRepository<Tarefa, Long> {

    List<Tarefa> findByUsuarioId(Long usuarioId);

    boolean existsByUsuarioIdAndDataAndHorarioInicio(
            Long usuarioId,
            String data,
            String horarioInicio
    );
}