package com.gtrack.service;

import com.gtrack.model.Tarefa;
import com.gtrack.repository.TarefaRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class TarefaService {

    private final TarefaRepository tarefaRepository;

    public TarefaService(TarefaRepository tarefaRepository) {
        this.tarefaRepository = tarefaRepository;
    }

    public Tarefa salvar(Tarefa tarefa) {
        return tarefaRepository.save(tarefa);
    }

    public List<Tarefa> listarPorUsuario(Long usuarioId) {
        return tarefaRepository.findByUsuarioId(usuarioId);
    }
    
    public Tarefa buscarPorId(Long id) {
    return tarefaRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Tarefa não encontrada"));
}

public void excluir(Long id) {
    tarefaRepository.deleteById(id);
}
public boolean existeNoHorario(Long usuarioId, String data, String horarioInicio) {
    return tarefaRepository
            .existsByUsuarioIdAndDataAndHorarioInicio(usuarioId, data, horarioInicio);
}
    
}