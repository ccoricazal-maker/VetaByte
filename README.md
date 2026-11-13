# VetaByte

**Sistema integral de gestión para clínicas veterinarias.**

VetaByte centraliza en una sola plataforma todo lo que una clínica veterinaria necesita para operar: el registro de pacientes clasificados por raza, especie y necesidad médica, el seguimiento del historial clínico, la programación de citas por especialidad, el control del inventario de medicamentos, la aplicación de tratamientos y el cálculo automático de la facturación por los servicios brindados.

---

## Tabla de contenidos

- [Descripción general](#descripción-general)
- [Funcionalidades principales](#funcionalidades-principales)
- [Módulos del sistema](#módulos-del-sistema)
- [Requisitos](#requisitos)
- [Instalación](#instalación)
- [Uso](#uso)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Equipo](#equipo)

---

## Descripción general

Las clínicas veterinarias suelen trabajar con información dispersa: fichas en papel, hojas de cálculo para el inventario y agendas separadas para cada especialista. VetaByte reúne esos procesos en un único sistema, de modo que el personal puede consultar la historia completa de un paciente, saber qué medicamentos hay disponibles y emitir la factura de una consulta sin cambiar de herramienta.

## Funcionalidades principales

- **Registro de pacientes** clasificados por raza, especie y necesidad médica.
- **Historial clínico** con seguimiento cronológico de cada atención.
- **Agendamiento de citas** organizado por especialidad.
- **Gestión de inventario** de medicamentos y suministros.
- **Control de tratamientos** aplicados a cada paciente.
- **Facturación automática** de los servicios brindados.

## Módulos del sistema

| Módulo | Responsabilidad |
| --- | --- |
| Pacientes | Registro y clasificación de animales por raza, especie y necesidad médica |
| Historial clínico | Seguimiento de consultas, diagnósticos y evolución |
| Citas | Agenda por especialidad y asignación de veterinarios |
| Inventario | Control de stock de medicamentos y suministros |
| Tratamientos | Registro y seguimiento de la aplicación de tratamientos |
| Facturación | Cálculo automático de los servicios brindados |

## Requisitos
- (AUN EN DESARROLLO)
- Node.js 18 o superior
- PostgreSQL 14 o superior
- npm

## Instalación
- (AUN EN DESARROLLO, ESTO ES UNA PLANTILLA)
```bash
# 1. Clonar el repositorio
git clone https://github.com/tu-usuario/vetabyte.git
cd vetabyte

# 2. Instalar dependencias
npm install

# 3. Configurar las variables de entorno
cp .env.example .env
# Editar .env con los datos de conexión a PostgreSQL

# 4. Crear la base de datos y ejecutar las migraciones
npm run db:migrate

# 5. Iniciar el servidor
npm run dev
```
- La aplicación quedará disponible en http://localhost:3000.

## Uso
- Inicia sesión con las credenciales del personal de la clínica.
- Registra un paciente desde el módulo Pacientes, indicando especie, raza y necesidad médica.
- Agenda una cita asignándola a la especialidad correspondiente.
- Durante la consulta, registra el diagnóstico y el tratamiento indicado.
- Al finalizar, el sistema calcula automáticamente el monto a facturar.


## Estructura del proyecto
```bash
├── backend
│   ├── .env
│   ├── .gitignore
│   ├── README.md
│   ├── db.js
│   ├── package-lock.json
│   ├── package.json
│   ├── priv
│   ├── server.js
│   └── README.md
├── bd
│   ├── bd.sql
│   └── README.md
├── entregables
│   └── entregable1.pdf
├── img
|   └── diagrama.png
├── public
│   └── index.html
└── README.md
```
## Equipo
| Integrantes | Lider |
| --- | --- |
| Coricaza López César Asaf Josué | Lider |
| Chacondori Mayta André Nicolás | - |
| Arosquipa Lauri Piero Alejandro | - |
