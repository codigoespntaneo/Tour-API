# 🏔️ API: “Montañas del Mundo”

Una Plataforma desarrollada para una API REST completa utilizando FastAPI y una aplicación web desarrollada con HTML, CSS y JavaScript que permita documentar, visualizar y consumir la información gestionada por la API. Con la finalidad aplicar conocimientos de desarrollo backend y frontend, así como comprender el funcionamiento de las arquitecturas cliente-servidor mediante la implementación de operaciones CRUD completas.

"Una API donde registras montañas reales reimaginadas con leyendas, magia o fenómenos sobrenaturales."

---

## Estructura de carpetas
```
proyecto/
│
 API-FAST-CLASS-MOUNTAINS/
  ├── .git/                          # Control de versiones
  ├── .pytest_cache/                 # Caché de pytest
  ├── __pycache__/                   # Caché de Python
  ├── venv/                          # Entorno virtual
  │
  ├── .gitignore                     # Archivos ignorados por git
  ├── conftest.py                    # Configuración de pytest
  ├── main.py                        # Punto de entrada de la aplicación
  ├── mountains.db                   # Base de datos SQLite
  ├── requirements.txt               # Dependencias del proyecto
  │
  └── src/                           # Código fuente
      ├── __init__.py
      │
      ├── shared/                    # Módulo compartido (código común)
      │   ├── application/           # Servicios/casos de uso compartidos
      │   │   └── __init__.py
      │   ├── domain/                # Entidades y reglas de dominio compartidas
      │   │   └── __init__.py
      │   ├── infraestructure/       # Implementaciones técnicas compartidas
      │   │   ├── __init__.py
      │   │   └── api.py
      │   └── test/                  # Tests del módulo shared
      │       └── infraestructure/
      │           └── test_help.py
      │
      └── mountains/                 # Módulo de montañas (dominio principal)
          ├── __init__.py
          │
          ├── application/           # Casos de uso (lógica de aplicación)
          │   ├── __init__.py
          │   ├── create_mountain.py
          │   ├── delete_mountain.py
          │   ├── get_all_mountain.py
          │   ├── get_mountain_by_id.py
          │   └── update_mountain.py
          │
          ├── domain/                # Capa de dominio
          │   ├── __init__.py
          │   ├── exception.py       # Excepciones del dominio
          │   ├── models.py          # Modelos de dominio
          │   ├── repository.py      # Interfaces de repositorio
          │   └── valid_object.py    # Objetos de valor / validaciones
          │
          ├── infraestructure/       # Capa de infraestructura
          │   ├── __init__.py
          │   ├── api.py             # Endpoints/rutas HTTP
          │   └── repository.py      # Implementación del repositorio
          │
          ├── shared/                # Sub-módulo compartido específico de mountains
          │   ├── application/
          │   │   └── __init__.py
          │   ├── domain/
          │   │   └── __init__.py
          │   ├── infraestructure/
          │   │   ├── __init__.py
          │   │   └── api.py
          │   └── test/
          │       └── infraestructure/
          │           └── test_help.py
          │
          └── test/                  # Tests del módulo mountains
              ├── application/
              │   ├── test_create_mountain.py
              │   ├── test_delete_mountain.py
              │   ├── test_get_all_mountain.py
              │   └── test_update_mountain.py
              └── infraestructure/
                  ├── api/
                  │   ├── __init__.py
                  │   ├── test_create_mountain.py
                  │   └── test_mountain_endpoints.py
                  └── repository/
                      └── test_sql_model_mountain_repository.py
|
|
├── Mountains-API/
│   ├── index.html
│   ├── styles.css
│   └── app.js
│
└── README.md
```
---

## Tecnologías utilizadas
🔙 Backend (FastAPI):
Responsable de:

- Exponer la API REST
- Gestionar datos
- Implementar CRUD
- Documentación automática

🌐 Frontend (HTML + CSS + JS):
Responsable de:

- Interfaz de usuario
- Consumo de la API
- Mostrar y manipular datos
- Interacción con formularios y botones

## Instalación en local

## Configuración del entorno

## Ejemplos de uso

## Capturas de pantalla

## Documentación de endpoints
