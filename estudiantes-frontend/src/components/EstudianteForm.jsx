import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import EstudianteService from '../services/EstudiantesService';

const carreras = [
    "Ingeniería en Sistemas",
    "Ingeniería Civil",
    "Ingeniería Industrial",
    "Medicina",
    "Derecho",
    "Administración de Empresas",
    "Contabilidad",
    "Psicología",
    "Arquitectura",
    "Comunicaciones",
    "Otra",
];

const EstudianteForm = () => {
    const [nombre, setNombre] = useState('');
    const [apellido, setApellido] = useState('');
    const [email, setEmail] = useState('');
    const [carrera, setCarrera] = useState('');
    const [loading, setLoading] = useState(false);
    const [loadingData, setLoadingData] = useState(false);
    const [errors, setErrors] = useState({});

    const navigate = useNavigate();
    const { id } = useParams();
    const isEditing = Boolean(id);

    useEffect(() => {
        if (id) {
            setLoadingData(true);
            EstudianteService.getEstudianteById(id)
                .then((response) => {
                    const e = response.data;
                    setNombre(e.nombre);
                    setApellido(e.apellido);
                    setEmail(e.email);
                    setCarrera(e.carrera);
                })
                .catch(error => console.error(error))
                .finally(() => setLoadingData(false));
        }
    }, [id]);

    const validate = () => {
        const newErrors = {};
        if (!nombre.trim()) newErrors.nombre = 'El nombre es obligatorio';
        if (!apellido.trim()) newErrors.apellido = 'El apellido es obligatorio';
        if (!email.trim()) {
            newErrors.email = 'El email es obligatorio';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            newErrors.email = 'Ingresa un email válido';
        }
        if (!carrera.trim()) newErrors.carrera = 'La carrera es obligatoria';
        return newErrors;
    };

    const guardarOActualizar = (e) => {
        e.preventDefault();
        const validationErrors = validate();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }
        setErrors({});
        setLoading(true);

        const estudiante = { nombre, apellido, email, carrera };
        const request = isEditing
            ? EstudianteService.updateEstudiante(id, estudiante)
            : EstudianteService.createEstudiante(estudiante);

        request
            .then(() => navigate('/'))
            .catch(error => {
                console.error(error);
                alert('Error al guardar. Verifica los datos e intenta de nuevo.');
            })
            .finally(() => setLoading(false));
    };

    if (loadingData) {
        return (
            <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '60vh' }}>
                <div className="text-center">
                    <div className="spinner-border text-primary mb-3" role="status"></div>
                    <p className="text-muted">Cargando datos...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="container py-5">
            <div className="row justify-content-center">
                <div className="col-12 col-md-8 col-lg-6">

                    {/* Breadcrumb */}
                    <nav aria-label="breadcrumb" className="mb-3">
                        <ol className="breadcrumb small">
                            <li className="breadcrumb-item">
                                <button className="btn btn-link p-0 text-decoration-none small" onClick={() => navigate('/')}>
                                    <i className="bi bi-house-fill me-1"></i>Inicio
                                </button>
                            </li>
                            <li className="breadcrumb-item active">
                                {isEditing ? 'Editar Estudiante' : 'Nuevo Estudiante'}
                            </li>
                        </ol>
                    </nav>

                    {/* Card */}
                    <div className="card border-0 shadow rounded-4 overflow-hidden">
                        {/* Header de la card */}
                        <div className="card-header bg-primary text-white py-4 px-4 border-0">
                            <div className="d-flex align-items-center gap-3">
                                <div className="bg-white bg-opacity-25 rounded-3 p-2">
                                    <i className={`bi ${isEditing ? 'bi-person-gear' : 'bi-person-plus-fill'} fs-4`}></i>
                                </div>
                                <div>
                                    <h4 className="mb-0 fw-bold">
                                        {isEditing ? 'Actualizar Estudiante' : 'Registrar Estudiante'}
                                    </h4>
                                    <p className="mb-0 opacity-75 small">
                                        {isEditing ? 'Modifica los datos del estudiante' : 'Completa el formulario para registrar'}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="card-body p-4">
                            <form onSubmit={guardarOActualizar} noValidate>
                                {/* Nombre y Apellido en fila */}
                                <div className="row g-3 mb-3">
                                    <div className="col-12 col-sm-6">
                                        <label className="form-label fw-semibold small text-secondary">
                                            Nombre <span className="text-danger">*</span>
                                        </label>
                                        <div className="input-group">
                                            <span className="input-group-text bg-light border-end-0">
                                                <i className="bi bi-person text-muted"></i>
                                            </span>
                                            <input
                                                type="text"
                                                className={`form-control border-start-0 ${errors.nombre ? 'is-invalid' : ''}`}
                                                placeholder="Ej: Juan"
                                                value={nombre}
                                                onChange={(e) => setNombre(e.target.value)}
                                            />
                                            {errors.nombre && (
                                                <div className="invalid-feedback">{errors.nombre}</div>
                                            )}
                                        </div>
                                    </div>
                                    <div className="col-12 col-sm-6">
                                        <label className="form-label fw-semibold small text-secondary">
                                            Apellido <span className="text-danger">*</span>
                                        </label>
                                        <div className="input-group">
                                            <span className="input-group-text bg-light border-end-0">
                                                <i className="bi bi-person text-muted"></i>
                                            </span>
                                            <input
                                                type="text"
                                                className={`form-control border-start-0 ${errors.apellido ? 'is-invalid' : ''}`}
                                                placeholder="Ej: García"
                                                value={apellido}
                                                onChange={(e) => setApellido(e.target.value)}
                                            />
                                            {errors.apellido && (
                                                <div className="invalid-feedback">{errors.apellido}</div>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                {/* Email */}
                                <div className="mb-3">
                                    <label className="form-label fw-semibold small text-secondary">
                                        Email <span className="text-danger">*</span>
                                    </label>
                                    <div className="input-group">
                                        <span className="input-group-text bg-light border-end-0">
                                            <i className="bi bi-envelope text-muted"></i>
                                        </span>
                                        <input
                                            type="email"
                                            className={`form-control border-start-0 ${errors.email ? 'is-invalid' : ''}`}
                                            placeholder="correo@ejemplo.com"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                        />
                                        {errors.email && (
                                            <div className="invalid-feedback">{errors.email}</div>
                                        )}
                                    </div>
                                </div>

                                {/* Carrera */}
                                <div className="mb-4">
                                    <label className="form-label fw-semibold small text-secondary">
                                        Carrera <span className="text-danger">*</span>
                                    </label>
                                    <div className="input-group">
                                        <span className="input-group-text bg-light border-end-0">
                                            <i className="bi bi-book text-muted"></i>
                                        </span>
                                        <select
                                            className={`form-select border-start-0 ${errors.carrera ? 'is-invalid' : ''}`}
                                            value={carrera}
                                            onChange={(e) => setCarrera(e.target.value)}
                                        >
                                            <option value="">— Selecciona una carrera —</option>
                                            {carreras.map(c => (
                                                <option key={c} value={c}>{c}</option>
                                            ))}
                                        </select>
                                        {errors.carrera && (
                                            <div className="invalid-feedback">{errors.carrera}</div>
                                        )}
                                    </div>
                                </div>

                                {/* Botones */}
                                <div className="d-flex gap-2 pt-2">
                                    <button
                                        type="submit"
                                        className="btn btn-primary flex-grow-1 d-flex align-items-center justify-content-center gap-2"
                                        disabled={loading}
                                    >
                                        {loading ? (
                                            <>
                                                <span className="spinner-border spinner-border-sm"></span>
                                                Guardando...
                                            </>
                                        ) : (
                                            <>
                                                <i className={`bi ${isEditing ? 'bi-check-circle-fill' : 'bi-save-fill'}`}></i>
                                                {isEditing ? 'Actualizar' : 'Registrar'}
                                            </>
                                        )}
                                    </button>
                                    <button
                                        type="button"
                                        className="btn btn-outline-secondary d-flex align-items-center gap-2"
                                        onClick={() => navigate('/')}
                                        disabled={loading}
                                    >
                                        <i className="bi bi-x-circle"></i>
                                        Cancelar
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default EstudianteForm;
