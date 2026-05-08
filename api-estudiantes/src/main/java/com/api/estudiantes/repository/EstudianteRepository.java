package com.api.estudiantes.repository;


import com.api.estudiantes.model.Estudiante;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface EstudianteRepository extends JpaRepository<Estudiante, Long> {
    // Aquí podrías agregar métodos personalizados si fuera necesario
}