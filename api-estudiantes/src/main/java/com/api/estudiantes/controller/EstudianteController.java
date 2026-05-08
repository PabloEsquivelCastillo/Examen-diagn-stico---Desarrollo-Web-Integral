package com.api.estudiantes.controller;



import com.api.estudiantes.model.Estudiante;
import com.api.estudiantes.repository.EstudianteRepository;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

import java.net.URI;
import java.util.Optional;

@RestController()
@RequestMapping("api/v1/estudiante")
@CrossOrigin(origins = "*")
public class EstudianteController {

    @Autowired
    private EstudianteRepository estudianteRepository;

    // Listar con paginación
    @GetMapping
    public ResponseEntity<Iterable<Estudiante>> listarEstudiantes(Pageable pageable) {
        Page<Estudiante> estudiantes = estudianteRepository.findAll(pageable);
        return new ResponseEntity<>(estudiantes, HttpStatus.OK);
    }

    // Obtener por ID
    @GetMapping("/{id}")
    public ResponseEntity<?> obtenerEstudiante(@PathVariable Long id) {
        Optional<Estudiante> estudiante = estudianteRepository.findById(id);
        if (estudiante.isEmpty()) {
            return ResponseEntity.notFound().build();
        }
        return new ResponseEntity<>(estudiante.get(), HttpStatus.OK);
    }

    // Crear Estudiante
    @PostMapping
    public ResponseEntity<?> crearEstudiante(@RequestBody Estudiante estudiante) {
        estudiante = estudianteRepository.save(estudiante);

        URI newUri = ServletUriComponentsBuilder
                .fromCurrentRequestUri()
                .path("/{id}")
                .buildAndExpand(estudiante.getId()).toUri();

        HttpHeaders httpHeaders = new HttpHeaders();
        httpHeaders.setLocation(newUri);

        return new ResponseEntity<>(estudiante, httpHeaders, HttpStatus.CREATED);
    }

    // Actualizar Estudiante
    @PutMapping("/{id}")
    public ResponseEntity<?> actualizarEstudiante(@PathVariable Long id, @RequestBody Estudiante dto) {
        Optional<Estudiante> estudianteExistente = estudianteRepository.findById(id);

        if (estudianteExistente.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        Estudiante estudiante = estudianteExistente.get();
        estudiante.setNombre(dto.getNombre());
        estudiante.setApellido(dto.getApellido());
        estudiante.setEmail(dto.getEmail());
        estudiante.setCarrera(dto.getCarrera());

        estudianteRepository.save(estudiante);
        return new ResponseEntity<>(estudiante, HttpStatus.OK);
    }

    // Eliminar Estudiante
    @DeleteMapping("/{id}")
    public ResponseEntity<?> eliminarEstudiante(@PathVariable Long id) {
        if (!estudianteRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        estudianteRepository.deleteById(id);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }
}