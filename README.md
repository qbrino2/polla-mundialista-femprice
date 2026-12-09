# 🏆 Polla Mundialista 2026 — FEMPRICE

Plataforma web de pronósticos del **Mundial FIFA 2026** para los afiliados del **Fondo de Empleados FEMPRICE**.
Los participantes pronostican el marcador de cada partido, suman puntos y compiten en una tabla general por premios en efectivo.

## ✨ Lo particular de FEMPRICE

- **Acceso con correo personal:** los afiliados se registran e ingresan con su correo personal (previamente autorizado por el fondo).
- **Registro rápido:** solo se pide el correo y la contraseña; el sistema asigna automáticamente un **número interno de participante** y envía un **correo de bienvenida** con ese número.
- **Seis premios en efectivo**, incluyendo premios de consolación para los últimos puestos.
- Identidad visual en negro y dorado con acentos en **rosa/rojo**.

## 🎁 Premios

| Puesto | Premio |
|---|---|
| 🥇 Primer lugar | $2.000.000 |
| 🥈 Segundo lugar | $1.500.000 |
| 🥉 Tercer lugar | $1.000.000 |
| 4️⃣ Cuarto lugar | $800.000 |
| ⏮️ Penúltimo puesto | $400.000 |
| 🔚 Último puesto | $300.000 |

*Sujetos a cambios según las condiciones definidas por el fondo.*

## ⚽ Reglas de juego (resumen)

| Pronóstico por partido | Puntos |
|---|---|
| Marcador exacto | **3** |
| Ganador o empate correcto | **1** |
| Pronóstico incorrecto / sin apuesta | 0 |

| Podio del Mundial | Puntos |
|---|---|
| Campeón correcto | 30 |
| Subcampeón correcto | 20 |
| Tercer puesto correcto | 10 |
| Bonus por acertar los 3 | +20 |

- Las apuestas cierran **1 hora antes** de cada partido.
- El podio se puede apostar hasta el **11 de junio de 2026, 6:00 a.m. (hora Colombia)**.
- Cuenta el resultado de los 90 minutos (más adición); tiempos extra y penales no suman.
- Desempate: más marcadores exactos → más aciertos de ganador/empate → criterio administrativo.

## 🧩 Funcionalidades

**Participantes**
- Registro con verificación por código enviado al correo y recuperación de contraseña.
- Pronósticos de fase de grupos y de eliminatorias (dieciseisavos → final, incluido tercer puesto).
- Apuesta del podio (campeón, subcampeón, tercero).
- "Mis apuestas", consulta de partidos, grupos y llaves, ranking y tabla general.

**Administrador**
- Panel con estadísticas generales.
- Gestión de trabajadores habilitados y de usuarios registrados.
- Registro de resultados de grupos y eliminatorias, creación/edición de llaves.
- Registro del podio real y reemplazo de equipos clasificados.

## 🛠️ Tecnologías

- **Backend:** Python + Flask (Blueprint `routes`), `bcrypt` para contraseñas
- **Base de datos:** MySQL (`mysql-connector-python`, pool de conexiones)
- **Correo:** SMTP con SSL (`smtplib`)
- **Frontend:** plantillas Jinja2, HTML, CSS y JavaScript (fetch / AJAX)

## 📁 Estructura

```
├── index.py           # Punto de entrada de la app Flask
├── config.py          # Lee la configuración desde .env
├── routes.py          # Rutas y API
├── db.py              # Acceso a MySQL
├── email_service.py   # Plantillas y envío de correos
├── templates/         # Vistas HTML
├── static/            # CSS, JS e imágenes
├── requirements.txt
└── .env.example       # Plantilla de variables de entorno
```

## 🚀 Instalación local

```bash
# 1. Entorno virtual
python -m venv venv
venv\Scripts\activate          # Windows
# source venv/bin/activate     # Linux / macOS

# 2. Dependencias
pip install -r requirements.txt

# 3. Variables de entorno
copy .env.example .env         # Windows  (cp en Linux/macOS)
# completa SECRET_KEY, datos SMTP y datos de MySQL

# 4. Ejecutar
python index.py
```

La aplicación queda disponible en `http://localhost:5000`.

> La base de datos MySQL debe existir previamente con sus tablas (`trabajador`, `usuarios_registrados`, partidos, apuestas, etc.). El script de la base de datos no está incluido en este repositorio.

## 🔒 Seguridad

- El archivo `.env` **no se sube** al repositorio (está en `.gitignore`).
- Nunca publiques contraseñas de la base de datos ni del correo.
- En producción desactiva `debug=True` en `index.py` y usa un servidor como `gunicorn`.

---
Proyecto privado — uso exclusivo del Fondo de Empleados FEMPRICE.
