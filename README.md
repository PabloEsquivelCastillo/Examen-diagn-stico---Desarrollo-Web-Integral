# Sistema CRUD de Estudiantes
Aplicación web Full Stack para la gestión de estudiantes universitarios, desarrollada con React + Spring Boot + MySQL.

## Descripción

UniRegistro es un sistema de administración que permite registrar, consultar, editar y eliminar estudiantes de una base de datos universitaria. Cuenta con una API REST desarrollada en Spring Boot y una interfaz moderna y responsiva construida con React y Bootstrap 5.

---

## Tecnologías utilizadas

### Frontend
| Tecnología | Versión |
|---|---|
| React | 18 |
| Vite | 5 |
| Bootstrap | 5.3 |
| Bootstrap Icons | 1.11 |
| Axios | 1.x |
| React Router DOM | 6 |

### Backend
| Tecnología | Versión |
|---|---|
| Java | 21 |
| Spring Boot | 3.x |
| Spring Data JPA | — |
| Hibernate | — |
| Lombok | — |
| Maven | — |

### Base de datos
| Tecnología | Versión |
|---|---|
| MySQL | 8 |

---

##  Funcionalidades

- 📝 **Registrar** nuevos estudiantes con validación de campos en frontend y backend
- 📋 **Consultar** lista paginada de estudiantes
- ✏️ **Editar** información de un estudiante existente
- 🗑️ **Eliminar** estudiantes con confirmación
- 🔍 Paginación automática (10 registros por página)
- ✅ Validación de formulario
- 📱 Diseño **responsivo**

### Campos por registro
| Campo | Tipo | Validación |
|---|---|---|
| `nombre` | String | Obligatorio |
| `apellido` | String | Obligatorio |
| `email` | String | Obligatorio, formato email, único |
| `carrera` | String | Obligatorio |

---

## Estructura del proyecto

```
app_estudiantes/
│
├── api-estudiantes/                  # Backend Spring Boot
│   └── src/main/java/com/api/estudiantes/
│       ├── controller/
│       │   └── EstudianteController.java   # Endpoints REST
│       ├── model/
│       │   └── Estudiante.java             # Entidad JPA
│       ├── repository/
│       │   └── EstudianteRepository.java   # Acceso a datos
│       └── ApiEstudiantesApplication.java  # Main
│
└── estudiantes-frontend/             # Frontend React + Vite
    └── src/
        ├── components/
        │   ├── ListarEstudiantes.jsx       # Tabla con paginación
        │   └── EstudianteForm.jsx          # Formulario crear/editar
        ├── services/
        │   └── EstudianteService.js        # Llamadas a la API
        ├── App.jsx                         # Rutas y navbar
        └── main.jsx                        # Entry point
```

---

## Estructura del repositorio

```
app_estudiantes/          ← raíz del repo
├── .gitignore            ← gitignore combinado (front + back)
├── README.md
├── api-estudiantes/      ← Backend Spring Boot
└── estudiantes-frontend/ ← Frontend React + Vite
```

> **Nota sobre `application.properties`:** El archivo de configuración del backend (`api-estudiantes/src/main/resources/application.properties`) está incluido en el repositorio de forma intencional. Al ser un proyecto académico con credenciales locales de desarrollo (`root/root`), no representa un riesgo de seguridad. En un proyecto de producción, este archivo debería agregarse al `.gitignore` y manejar las credenciales mediante variables de entorno.

---

## ⚙️ Instrucciones para ejecutar el proyecto

### Prerrequisitos

- Java 17+
- Node.js 18+
- MySQL 8 corriendo localmente
- Maven

---

### 1. Base de datos

Crea la base de datos en MySQL:

```sql
CREATE DATABASE universidad_db;
```

> Las tablas se crean automáticamente al arrancar el backend gracias a `spring.jpa.hibernate.ddl-auto=update`.

---

### 2. Backend (Spring Boot)

```bash
# Entrar a la carpeta del backend
cd api-estudiantes

# Verificar la configuración en:
# src/main/resources/application.properties
# Ajusta usuario y contraseña de MySQL si es necesario:
#   spring.datasource.username=root
#   spring.datasource.password=root

# Compilar y ejecutar
./mvnw spring-boot:run
```

La API quedará disponible en: `http://localhost:8080`

#### Endpoints disponibles

| Método | Endpoint | Descripción |
|---|---|---|
| `GET` | `/api/v1/estudiante?page=0&size=10` | Listar con paginación |
| `GET` | `/api/v1/estudiante/{id}` | Obtener por ID |
| `POST` | `/api/v1/estudiante` | Crear estudiante |
| `PUT` | `/api/v1/estudiante/{id}` | Actualizar estudiante |
| `DELETE` | `/api/v1/estudiante/{id}` | Eliminar estudiante |

---

### 3. Frontend (React + Vite)

```bash
# Entrar a la carpeta del frontend
cd estudiantes-frontend

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
```

La app quedará disponible en: `http://localhost:5173`

---

## 📸 Capturas de pantalla

> _Agrega aquí capturas del sistema funcionando. Puedes arrastrar imágenes directamente al editor de GitHub._

### Lista de estudiantes
<!-- ![Lista de estudiantes](screenshots/lista.png) -->

### Formulario de registro
<!-- ![Formulario](screenshots/formulario.png) -->

### Formulario de edición
<!-- ![Editar](screenshots/editar.png) -->

---
## Capturas del proyecto
<img width="1397" height="546" alt="image" src="https://github.com/user-attachments/assets/6e20abfa-69e4-44f4-ac85-0caebf9c1c8d" />
<img width="741" height="770" alt="image" src="https://github.com/user-attachments/assets/851ea962-4e5f-47e9-9940-154d20f0a8a0" />


## Uso de Inteligencia Artificial

Este proyecto fue desarrollado con apoyo de **Claude (Anthropic)** como herramienta de asistencia. La IA se utilizó para:

- **Mejora de la interfaz**: rediseño de los componentes `ListarEstudiantes.jsx` y `EstudianteForm.jsx` con Bootstrap 5, íconos, estados de carga y paginación.
- **Validación de frontend**: implementación de validaciones en el formulario con mensajes de error contextuales.
- **Generación de este README**.

> Todos los conceptos del código fueron revisados y comprendidos por el autor. La lógica de negocio, arquitectura REST, configuración de Spring Boot y estructura de componentes React fueron desarrolladas de forma propia con apoyo de la documentación oficial.

