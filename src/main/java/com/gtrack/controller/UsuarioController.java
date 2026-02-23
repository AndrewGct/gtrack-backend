package com.gtrack.controller;

import com.gtrack.dto.LoginRequest;
import com.gtrack.model.Usuario;
import com.gtrack.service.UsuarioService;
import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/usuarios")
@CrossOrigin(origins = "http://localhost:8081")
public class UsuarioController {

    private final UsuarioService usuarioService;

    public UsuarioController(UsuarioService usuarioService) {
        this.usuarioService = usuarioService;
    }

    // Cadastro
    @PostMapping
    public Usuario cadastrar(@RequestBody Usuario usuario) {
        return usuarioService.salvar(usuario);
    }

    // Login
    @PostMapping("/login")
public ResponseEntity<?> login(@RequestBody LoginRequest request) {

    var usuarioOpt = usuarioService.autenticar(
            request.getLogin(),
            request.getSenha()
    );

    if (usuarioOpt.isPresent()) {
        return ResponseEntity.ok(usuarioOpt.get());
    }

    return ResponseEntity
            .status(HttpStatus.UNAUTHORIZED)
            .body("Usuário ou senha inválidos");
}
}