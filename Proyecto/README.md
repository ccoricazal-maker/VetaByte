# VetaByte - versión Java

Sistema de gestión para clínicas veterinarias migrado a Java 17, Swing y SQLite. La interfaz de escritorio conserva la identidad visual de la versión web original: paleta verde y celeste, fondos claros, tarjetas pastel, navegación superior y la ilustración PNG original del perrito.

## Requisitos
- JDK 17 o superior.
- IntelliJ IDEA.
- Maven (IntelliJ puede importar el `pom.xml`).
- Conexión a Internet la primera vez para descargar SQLite JDBC y los plugins Maven.

## Abrir en IntelliJ IDEA
1. Descomprime el ZIP.
2. Abre IntelliJ IDEA y selecciona **Open**.
3. Selecciona la carpeta `VetaByte-Java` (la que contiene `pom.xml`).
4. Acepta la importación como proyecto Maven.
5. Espera a que Maven descargue las dependencias.
6. Ejecuta `src/main/java/com/vetabyte/Main.java`.

La base de datos `vetabyte.db` se crea automáticamente en el directorio de trabajo al iniciar la aplicación.

## Usuarios iniciales
| Rol | Usuario | Contraseña |
|---|---|---|
| Administrador | `admin` | `admin123` |
| Recepción | `recepcion` | `recep123` |
| Veterinario | `vet` | `vet123` |

Las contraseñas nuevas se almacenan mediante PBKDF2-HMAC-SHA256 con salt aleatorio. Las cuentas antiguas en texto plano se convierten a hash después de un inicio de sesión correcto. Estas credenciales son solo de demostración; cámbialas antes de cualquier uso real. El registro permite crear cuentas según los roles disponibles en el formulario.

## Módulos
Panel principal, clientes, pacientes, veterinarios, citas, historial clínico, tratamientos, inventario y facturación. Los módulos disponibles dependen del rol.

Los formularios permiten registrar, editar y eliminar registros. Los datos se almacenan en SQLite y permanecen después de cerrar la aplicación.

## Interfaz visual
- Pantalla de acceso dividida en dos paneles, con el perrito original en el lado izquierdo y formulario de inicio de sesión/registro a la derecha.
- Navegación superior blanca con marca VetaByte y accesos a los módulos según el rol.
- Barra de contexto, panel de bienvenida celeste, tarjetas de indicadores en tonos pastel y accesos rápidos.
- Formularios, tablas y botones con la paleta verde de la web original.

## Estructura
- `model`: clases del dominio con atributos encapsulados.
- `dao`: acceso a datos y autenticación.
- `db`: conexión y creación del esquema SQLite.
- `ui`: ventanas Swing, panel principal y paneles CRUD.
- `resources`: recursos del proyecto.

## Notas de alcance y revisión
- Se verificó la compilación de todos los archivos fuente con `javac --release 17`. La ejecución completa requiere que Maven descargue SQLite JDBC al importar el proyecto en IntelliJ IDEA.
- Esta entrega es una base funcional de escritorio que sustituye la interfaz web y el almacenamiento del navegador.
- Los campos de relaciones se introducen como identificadores numéricos (por ejemplo, ID de cliente o paciente); el usuario puede consultar esos IDs en sus respectivos módulos.
- Se añadieron validaciones de campos obligatorios, fechas ISO (AAAA-MM-DD), números no negativos y montos/precios válidos.
- Las contraseñas se protegen con PBKDF2-HMAC-SHA256; las cuentas heredadas se actualizan al autenticarse.
- Se añadió la relación de tratamientos con medicamentos y validación compatible con bases antiguas.
- El descuento automático de inventario, listas desplegables para relaciones, comprobantes imprimibles y pruebas automatizadas siguen siendo mejoras pendientes.
- El esquema SQL actualizado está en `src/main/resources/schema.sql`. SQLite aplica las claves foráneas en cada conexión; algunos vínculos usan `ON DELETE SET NULL` para conservar registros históricos.
- La aplicación está preparada como proyecto Maven para IntelliJ IDEA; no se incluye un ejecutable empaquetado porque la biblioteca JDBC se descarga mediante Maven.

## Origen
La migración toma como base la propuesta, módulos y datos de ejemplo de la versión web original de VetaByte. El documento PDF del ZIP original estaba vacío (1 byte), por lo que no se utilizó como especificación.


## Correcciones incluidas en esta versión

- Validación de correo electrónico, formato de hora, fechas y rangos numéricos en formularios.
- Restricción del registro público a los roles Recepción y Veterinario. El rol Administrador queda reservado a la cuenta inicial de administración.
- Descuento transaccional de una unidad de medicamento al crear un tratamiento; al cambiar o eliminar el tratamiento se restaura la unidad correspondiente. Si no hay stock, la operación se revierte.
- Relaciones de base de datos declaradas mediante claves foráneas y validación de referencias.
- Plan de pruebas manual en `docs/PLAN_DE_PRUEBAS.md`. Debe ejecutarse y completarse por el equipo; no se afirma que todas las pruebas hayan sido ejecutadas.

### Nota sobre inventario
El consumo actual es de una unidad por tratamiento asociado a un medicamento. Para registrar dosis/cantidades variables, se recomienda incorporar un campo de cantidad utilizada y adaptar la regla de inventario.
