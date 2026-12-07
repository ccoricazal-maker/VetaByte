# Plan de pruebas – VetaByte

Este documento contiene casos de prueba manuales para ejecutar en IntelliJ IDEA con Java 17 y SQLite. Marcar el resultado después de ejecutar cada caso; no se debe considerar aprobado sin ejecutarlo.

| ID | Módulo | Prueba | Resultado esperado |
|---|---|---|---|
| AUTH-01 | Acceso | Iniciar sesión con admin / admin123 | Acceso como administrador |
| AUTH-02 | Acceso | Iniciar sesión con contraseña incorrecta | Mensaje de credenciales incorrectas; no ingresa |
| AUTH-03 | Registro | Registrar usuario con nombre, usuario de 4+ caracteres y contraseña de 8+ | Cuenta creada y puede iniciar sesión |
| AUTH-04 | Registro | Intentar registrar rol administrador | No se ofrece ni acepta ese rol |
| AUTH-05 | Registro | Repetir un nombre de usuario existente | SQLite rechaza duplicado y se muestra aviso |
| VAL-01 | Clientes | Ingresar correo con formato inválido | Se rechaza el dato |
| VAL-02 | Citas | Ingresar hora fuera de 00:00–23:59 | Se rechaza el dato |
| VAL-03 | Tratamientos | Fecha final anterior a fecha inicial | Se rechaza el dato |
| DB-01 | Relaciones | Ingresar ID inexistente en una relación | La base de datos rechaza la operación |
| INV-01 | Inventario | Crear tratamiento con medicamento y stock mayor que cero | El stock disminuye una unidad |
| INV-02 | Inventario | Crear tratamiento con medicamento sin stock | No se registra el tratamiento |
| INV-03 | Inventario | Cambiar medicamento asociado a un tratamiento | Se restaura una unidad del anterior y se descuenta una del nuevo |
| INV-04 | Inventario | Eliminar tratamiento asociado a medicamento | Se restaura una unidad al stock |
| CRUD-01 | Módulos | Crear, editar, consultar y eliminar registros | Operaciones correctas y datos persistentes |
| ROLE-01 | Roles | Ingresar como recepción y revisar módulos | Solo aparecen módulos autorizados |
| ROLE-02 | Roles | Ingresar como veterinario y revisar módulos | Solo aparecen módulos autorizados |

## Regla de inventario

En esta versión, cada tratamiento que tiene un `medicamento_id` consume **una unidad** del inventario al crearse. Al cambiar el medicamento o eliminar el tratamiento, se restaura la unidad correspondiente. Esta regla es una simplificación académica: si se requiere controlar cantidades reales por dosis o presentación, se debe agregar un campo de cantidad utilizada y adaptar el descuento.

## Registro de ejecución

| Fecha | Responsable | Casos ejecutados | Observaciones |
|---|---|---|---|
| [Completar] | [Completar] | [Completar] | [Completar] |
