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
- Solo un navegador moderno (Chrome, Edge, Firefox o Safari). No necesita instalar nada.

## Instalación
- (AUN EN DESARROLLO, ESTO ES UNA PLANTILLA)
```bash
# Con Python
python -m http.server 3000

# O con Node.js
npx serve .
```
- La aplicación quedará disponible en http://localhost:3000.

## Uso
1. Abre `index.html` en tu navegador, o sirve la carpeta con cualquier servidor estático.
2. Navega entre los módulos desde el menú lateral.
3. Registra un paciente indicando especie, raza y necesidad médica.
4. Agenda una cita asignándola a la especialidad correspondiente.
5. Registra el diagnóstico y el tratamiento durante la consulta.
6. El sistema calcula automáticamente el monto a facturar.


## Estructura del proyecto
```bash
vetabyte/
├── diagrama
│   └── diagrama.png
├── entregables/
│   └── entregable1.pdf
├── index.html
├── css/
│   └── styles.css
└── js/
│   ├── storage.js    # guardar/leer datos en localStorage
│   ├── app.js        # navegación entre módulos y renderizado
│   └── data.js       # datos de ejemplo iniciales
└── README.md
```
## Equipo
| Integrantes | Lider |
| --- | --- |
| Coricaza López César Asaf Josué | Lider |
| Chacondori Mayta André Nicolás | - |
| Arosquipa Lauri Piero Alejandro | - |
