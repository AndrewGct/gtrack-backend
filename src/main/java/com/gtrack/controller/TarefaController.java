package com.gtrack.controller;

import com.gtrack.model.Tarefa;
import com.gtrack.model.Usuario;
import com.gtrack.repository.UsuarioRepository;
import com.gtrack.service.TarefaService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/usuarios/{usuarioId}/tarefas")
@CrossOrigin
public class TarefaController {

    private final TarefaService tarefaService;
    private final UsuarioRepository usuarioRepository;

    public TarefaController(TarefaService tarefaService,
                            UsuarioRepository usuarioRepository) {
        this.tarefaService = tarefaService;
        this.usuarioRepository = usuarioRepository;
    }

    @PostMapping
    public Tarefa criar(@PathVariable Long usuarioId,
                        @RequestBody Tarefa tarefa) {

        Usuario usuario = usuarioRepository.findById(usuarioId)
                .orElseThrow(() -> new RuntimeException("Usuário não encontrado"));

        // Validação para impedir duas tarefas no mesmo horário
        if (tarefaService.existeNoHorario(usuarioId,
                tarefa.getData(),
                tarefa.getHorarioInicio())) {

            throw new RuntimeException("Já existe tarefa nesse horário");
        }

        tarefa.setUsuario(usuario);

        return tarefaService.salvar(tarefa);
    }

    @GetMapping
    public List<Tarefa> listar(@PathVariable Long usuarioId) {
        return tarefaService.listarPorUsuario(usuarioId);
    }

    @PutMapping("/{tarefaId}/concluir")
public Tarefa concluir(@PathVariable Long usuarioId,
                       @PathVariable Long tarefaId) {

    Tarefa tarefa = tarefaService.buscarPorId(tarefaId);
    tarefa.setConcluida(true);

    return tarefaService.salvar(tarefa);
}

    @DeleteMapping("/{tarefaId}")
public void excluir(@PathVariable Long usuarioId,
                    @PathVariable Long tarefaId) {

    tarefaService.excluir(tarefaId);
}
}