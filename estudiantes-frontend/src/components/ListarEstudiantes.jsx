import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import EstudianteService from '../services/EstudiantesService';

export default function ListarEstudiantes() {
    const [estudiantes, setEstudiantes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const navigate = useNavigate();

    useEffect(() => {
        obtenerEstudiantes(page);
    }, [page]);

    const obtenerEstudiantes = (p = 0) => {
        setLoading(true);
        EstudianteService.getEstudiantes(p, 10)
            .then((response) => {
                setEstudiantes(response.data.content);
                setTotalPages(response.data.totalPages);
            })
            .catch(error => console.error("Error al obtener la lista:", error))
            .finally(() => setLoading(false));
    };

    const eliminarEstudiante = (id) => {
        if (window.confirm("¿Deseas eliminar este registro?")) {
            EstudianteService.deleteEstudiante(id)
                .then(() => obtenerEstudiantes(page))
                .catch(error => console.error(error));
        }
    };

    return (
        <div className="container-fluid px-4 py-4">
            {/* Header */}
            <div className="d-flex align-items-center justify-content-between mb-4 flex-wrap gap-3">
                <div>
                    <h1 className="h3 fw-bold text-dark mb-0">
                        <i className="bi bi-mortarboard-fill text-primary me-2"></i>
                        Gestión de Estudiantes
                    </h1>
                    <p className="text-muted mb-0 small">Administra el registro de estudiantes</p>
                </div>
                <button
                    className="btn btn-primary d-flex align-items-center gap-2 shadow-sm"
                    onClick={() => navigate('/add-estudiante')}
                >
                    <i className="bi bi-person-plus-fill"></i>
                    Nuevo Estudiante
                </button>
            </div>

            {/* Card tabla */}
            <div className="card border-0 shadow-sm rounded-3 overflow-hidden">
                <div className="card-header bg-white py-3 border-bottom">
                    <div className="d-flex align-items-center gap-2">
                        <i className="bi bi-table text-muted"></i>
                        <span className="fw-semibold text-secondary">
                            {estudiantes.length} estudiante{estudiantes.length !== 1 ? 's' : ''} encontrado{estudiantes.length !== 1 ? 's' : ''}
                        </span>
                    </div>
                </div>

                {loading ? (
                    <div className="text-center py-5">
                        <div className="spinner-border text-primary" role="status">
                            <span className="visually-hidden">Cargando...</span>
                        </div>
                        <p className="mt-3 text-muted">Cargando estudiantes...</p>
                    </div>
                ) : (
                    <div className="table-responsive">
                        <table className="table table-hover align-middle mb-0">
                            <thead className="table-primary">
                                <tr>
                                    <th className="ps-4 py-3 fw-semibold">#</th>
                                    <th className="py-3 fw-semibold">Nombre</th>
                                    <th className="py-3 fw-semibold">Apellido</th>
                                    <th className="py-3 fw-semibold">Email</th>
                                    <th className="py-3 fw-semibold">Carrera</th>
                                    <th className="py-3 fw-semibold text-center">Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                {estudiantes.length > 0 ? (
                                    estudiantes.map((estudiante, index) => (
                                        <tr key={estudiante.id} className="border-bottom">
                                            <td className="ps-4 text-muted small">{page * 10 + index + 1}</td>
                                            <td className="fw-semibold">{estudiante.nombre}</td>
                                            <td>{estudiante.apellido}</td>
                                            <td>
                                                <span className="text-muted">
                                                    <i className="bi bi-envelope me-1"></i>
                                                    {estudiante.email}
                                                </span>
                                            </td>
                                            <td>
                                                <span className="badge bg-primary-subtle text-primary rounded-pill px-3 py-2">
                                                    {estudiante.carrera}
                                                </span>
                                            </td>
                                            <td className="text-center">
                                                <button
                                                    className="btn btn-sm btn-outline-primary me-2"
                                                    onClick={() => navigate(`/edit-estudiante/${estudiante.id}`)}
                                                    title="Editar"
                                                >
                                                    <i className="bi bi-pencil-fill"></i>
                                                </button>
                                                <button
                                                    className="btn btn-sm btn-outline-danger"
                                                    onClick={() => eliminarEstudiante(estudiante.id)}
                                                    title="Eliminar"
                                                >
                                                    <i className="bi bi-trash-fill"></i>
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="6" className="text-center py-5 text-muted">
                                            <i className="bi bi-inbox fs-1 d-block mb-2"></i>
                                            No hay estudiantes registrados.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                )}

                {/* Paginación */}
                {totalPages > 1 && (
                    <div className="card-footer bg-white border-top py-3">
                        <nav className="d-flex justify-content-center">
                            <ul className="pagination pagination-sm mb-0">
                                <li className={`page-item ${page === 0 ? 'disabled' : ''}`}>
                                    <button className="page-link" onClick={() => setPage(p => p - 1)}>
                                        <i className="bi bi-chevron-left"></i>
                                    </button>
                                </li>
                                {[...Array(totalPages)].map((_, i) => (
                                    <li key={i} className={`page-item ${page === i ? 'active' : ''}`}>
                                        <button className="page-link" onClick={() => setPage(i)}>{i + 1}</button>
                                    </li>
                                ))}
                                <li className={`page-item ${page === totalPages - 1 ? 'disabled' : ''}`}>
                                    <button className="page-link" onClick={() => setPage(p => p + 1)}>
                                        <i className="bi bi-chevron-right"></i>
                                    </button>
                                </li>
                            </ul>
                        </nav>
                    </div>
                )}
            </div>
        </div>
    );
}
