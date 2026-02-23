package com.gtrack.service;

import com.gtrack.model.Usuario;
import com.gtrack.repository.UsuarioRepository;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class UsuarioService {

    private final UsuarioRepository usuarioRepository;

    public UsuarioService(UsuarioRepository usuarioRepository) {
        this.usuarioRepository = usuarioRepository;
    }

    public Usuario salvar(Usuario usuario) {
        return usuarioRepository.save(usuario);
    }

    public Optional<Usuario> autenticar(String login, String senha) {

        // Remove espaços antes/depois do login
        String loginLimpo = login.trim();

        // Primeiro tenta buscar pelo email (ignorando maiúsculo/minúsculo)
        Optional<Usuario> usuarioOpt =
                usuarioRepository.findByEmailIgnoreCase(loginLimpo);

        // Se não encontrou pelo email, tenta buscar pelo nome (ignorando maiúsculo/minúsculo)
        if (usuarioOpt.isEmpty()) {
            usuarioOpt =
                usuarioRepository.findByNomeIgnoreCase(loginLimpo);
        }

        // Se encontrou o usuário, valida a senha
        if (usuarioOpt.isPresent() &&
            usuarioOpt.get().getSenha().equals(senha)) {

            return usuarioOpt;
        }

        // Se não encontrou ou senha incorreta, retorna vazio
        return Optional.empty();
    }
}