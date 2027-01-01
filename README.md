# Recetario Digital Cafetería

Aplicación web local para consultar recetas de una cafetería (café, infusiones y otras elaboraciones) desde tablets en la barra, sustituyendo el cuaderno físico de recetas.

## Contexto

El personal de la cafetería necesita consultar recetas de forma rápida durante el servicio, sin depender de un cuaderno en papel que se puede perder, mojar o quedar desactualizado. La aplicación está pensada para ejecutarse en tablets colocadas en la barra: el personal solo **consulta** recetas (listado, filtro por categoría, detalle paso a paso). La gestión de recetas (alta y edición) está protegida con un PIN — ver la nota de seguridad más abajo.

## Stack técnico

- **.NET 10**
- **Blazor Server** (interactividad global vía `InteractiveServer`)
- **Entity Framework Core + SQLite**
- **MudBlazor** (componentes UI, tema café)
- **CSharpFunctionalExtensions** (`Result<T, TError>` para manejo de errores sin excepciones)
- **NUnit + Moq + FluentAssertions** (tests)

## Arquitectura

### Estructura de carpetas

```
RecetarioCafeteria.Back/       Dominio, persistencia y lógica de negocio
├── Models/                    Modelos de dominio (Receta, Ingrediente, Paso, enums)
├── Entity/                    Entidades EF Core + AppDbContext
├── Mappers/                   Conversión Modelo ↔ Entidad
├── Repositories/               Acceso a datos (interfaz + implementación EF Core)
├── Services/                  Lógica de negocio y orquestación
├── Validators/                Validación de reglas de negocio
├── Errors/                    Errores de dominio tipados (DomainError)
└── Seed/                      Siembra de datos de ejemplo

RecetarioCafeteria.Blazor/     Frontend (UI)
├── Components/Pages/          Páginas (listado, detalle, formulario)
├── Components/Layout/         Layout, menú de navegación
└── Infrastructure/            Configuración de inyección de dependencias

RecetarioCafeteria.Test/       Pruebas unitarias (NUnit)
├── Repositories/
├── Services/
└── Validators/
```

### Patrón de capas

El flujo de una operación sigue capas bien separadas:

```
Página Blazor → Servicio → Repositorio → EF Core → SQLite
                    ↓
                Validador
```

- **Repositorio** (`IRecetaRepository` / `RecetaEfRepository`): abstrae el acceso a datos vía EF Core.
- **Validador** (`RecetaValidador`): valida las reglas de negocio antes de persistir (título obligatorio, al menos un ingrediente, pasos con fase válida, etc.).
- **Servicio** (`RecetaService`): orquesta validación + repositorio, y expone la API que consume la UI.

### Result pattern

En vez de lanzar excepciones para errores esperables (receta no encontrada, validación fallida), el dominio usa `Result<T, DomainError>` de **CSharpFunctionalExtensions**. `DomainError` es una jerarquía de registros (`record`) que modela errores de dominio tipados (por ejemplo `RecetaError`), de forma que el llamador puede inspeccionar el error sin `try/catch` y la UI puede mostrar mensajes específicos según el tipo de fallo.

## Modelo de dominio

- **Receta**: título, categoría (`Cafeteria`, `Infusiones`, `Otras`), tiempo en minutos separado en elaboración, horneado y espera, foto y listas de ingredientes y pasos.
- **Ingrediente**: nombre, cantidad y unidad de medida (`Gramos`, `Mililitros`).
- **Paso**: descripción, orden (relativo a su fase, no global) y fase a la que pertenece.

### Las dos fases: Preparación / Elaboración

El concepto central del dominio es que los pasos de una receta se dividen en dos fases:

- **Preparación**: tareas previas al servicio (moler café, cortar ingredientes, precalentar agua...).
- **Elaboración**: pasos que se ejecutan en el momento de servir al cliente.

Esta separación existe porque, durante el servicio, el personal normalmente ya tiene la preparación hecha y necesita ir **directo a la Elaboración** sin tener que pasar por los pasos de preparación cada vez. La UI de detalle refleja esto con un stepper por fases y un salto directo a Elaboración.

## Funcionalidades

- **Listado de recetas** con filtro por categoría.
- **Detalle de receta** con stepper de pasos organizado por fase (Preparación / Elaboración) y salto directo a Elaboración.
- **Alta y edición de recetas** (`/recetas/nueva`, `/recetas/{id}/editar`) con listas dinámicas de ingredientes y pasos.
- **Siembra automática** de recetas de ejemplo en el primer arranque si la base de datos está vacía (`RecetaSeeder`).

## Cómo ejecutar en local

### Requisitos

- [.NET SDK 10](https://dotnet.microsoft.com/download)

### Configuración

La cadena de conexión a la base de datos vive en `RecetarioCafeteria.Blazor/appsettings.json`, bajo `ConnectionStrings:RecetarioDb`, en vez de estar hardcodeada en el código. Esto permite cambiar la ruta de la base de datos en el despliegue de producción (por ejemplo, en la Raspberry Pi) sin necesidad de recompilar la aplicación.

### Arrancar la aplicación

```bash
dotnet run --project RecetarioCafeteria.Blazor
```

La app se sirve por defecto en `http://localhost:5063` (perfil `http` de `launchSettings.json`). La base de datos SQLite se crea automáticamente en el primer arranque (`%LOCALAPPDATA%\recetario.db`) y se siembra con recetas de ejemplo si está vacía.

## Recetas animadas

Un paso puede llevar una animación, que se elige en el formulario de la receta. Si al menos un paso la tiene, la receta se enseña con dibujos: ingredientes, utensilios y pasos. Si no, se ve solo con texto.

- Los dibujos están en `RecetarioCafeteria.Blazor/wwwroot/js/animaciones`: `comun.js` (piezas comunes), `reproductor.js` (el bucle) y un archivo por receta.
- La lista de animaciones está en `RecetarioCafeteria.Back/Animaciones/CatalogoAnimaciones.cs`. Para añadir una, se dibuja en el `.js` y se apunta ahí.
- Los ingredientes y utensilios cogen su dibujo por el nombre. Si no encaja ninguno, salen sin dibujo.

En una base vacía se cargan solas. Para meterlas en una base que ya tiene recetas, arranca la app **una vez** con la variable de entorno `Siembra__RecetasAnimadas=true`. Solo añade las que faltan: no cambia ni borra ninguna.

## Recetas para CafeStock

`GET /api/recetas` devuelve todas las recetas en JSON, para que CafeStock calcule cuánto cuesta cada una:

```json
[{ "id": 7, "titulo": "Ice matcha", "categoria": "Bebidas", "subgrupo": "Bebidas sin café", "raciones": 1,
   "minutosElaboracion": 3, "minutosHorneado": 0, "minutosEspera": 0,
   "ingredientes": [{ "nombre": "Leche", "cantidad": 240, "unidad": "Mililitros" }] }]
```

`GET /api/recetas/7/foto` lleva a la foto de esa receta, o da 404 si no tiene.

Es de solo lectura y no pide PIN, igual que consultar recetas en la web. CafeStock enlaza los ingredientes por su nombre: si cambias uno, allí habrá que enlazarlo otra vez.

Los tiempos son de la receta entera. El total es elaboración más horneado; la espera va aparte. Para la mano de obra cuenta solo `minutosElaboracion`: en el horno y en la espera (enfriar, reposar) nadie está trabajando.

## Formación

El juego de formación de los trabajadores está en las carpetas `Formacion` de cada proyecto. De momento tiene la entrada, la gestión de trabajadores, el test, el banco de preguntas, el ranking, el perfil, los premios, «El intruso» y «Servicio de tostadas».

- **Trabajadores:** entran en `/formacion` con su nombre y su contraseña. Tras 5 fallos seguidos, la cuenta se bloquea 15 minutos.
- **Roles:** cada usuario es Trabajador, Encargado o Admin (ver [Usuarios y roles](#usuarios-y-roles)). El Admin los gestiona en `/formacion/trabajadores`: añade usuarios, cambia su rol y su contraseña, los desactiva y los da de baja.
- **Baja:** borra para siempre el perfil del trabajador, sus tests, sus respuestas, sus recetas completadas y sus partidas de tostadas. Los contadores sin nombre se conservan. En las copias de seguridad anteriores sigue estando hasta que se renuevan: si recuperas una, vuelve a darlo de baja.
- **Test con puntos:** 10 preguntas al azar, 20 segundos cada una. Las reglas de los puntos están en `Formacion/Puntos/ReglasPuntos.cs`. El **repaso libre** no tiene tiempo ni puntos.
- **Preguntas:** el encargado las cambia en `/formacion/preguntas`, y también sus categorías. Al arrancar se cargan una sola vez 83: 23 de ejemplo y 60 contrastadas, con sus fuentes en `docs/fuentes-formacion.md`. Una pregunta no se borra: se desmarca «Sale en los tests».
- **Ranking y perfil:** el ranking cuenta el mejor test del mes de cada uno. Cada trabajador ve a los tres primeros y su propio puesto. Las insignias no se guardan: se calculan con lo jugado (`Formacion/Puntos/Insignias.cs`).
- **Premios:** el encargado los escribe en `/formacion/premios/editar`: quién lo gana, qué se lleva y si es de cada mes o de cada trimestre. Los trabajadores los ven en `/formacion/premios`. La app no los reparte: los entrega el encargado.
- **El intruso:** en `/formacion/intruso` el trabajador elige una categoría, o Experto para mezclarlas todas, y hace las recetas que pueda en 100 segundos (`PartidaIntruso`, con los valores de `ReglasIntruso`). Se tocan las cartas una a una, en cualquier orden, y con la última la receta está hecha. Una carta errónea resta puntos, quita 5 segundos y se da la vuelta; la partida sigue mientras quede tiempo. Al acertar se ve cómo se sirve, con el reloj parado. El cliente es el león de la cafetería (`ClienteLeon`), con sus posturas en `images/clientes`; la cafetería de fondo (`Local`, con los objetos en `images/local`) es la misma en todos los juegos; cada alimento es una carta, y con cada receta acertada sube el nivel y sale una carta errónea más (de 3 a 8). No suma para el ranking.
- **Repasar una receta:** `/formacion/recetas/{id}` es la misma receta sin tiempo, y además se ordenan los pasos. Se llega desde el final de El intruso, con las que se han fallado.
- **Recetas del juego:** el encargado escribe en `/formacion/recetas/editar` para qué sirve cada ingrediente, por qué va cada paso donde va, si el orden importa y qué intrusos salen. Hasta que guarda una receta, valen los textos de `Formacion/Recetas/ExplicacionesIniciales.cs` y 4 intrusos al azar de otras recetas. En El intruso salen primero los del encargado y, si el nivel pide más, otros al azar. El recetario solo se lee, siempre a través de `ILectorRecetas`.
- **Servicio de tostadas:** en `/formacion/tostadas` llega una comanda, se tuesta el pan y se montan los ingredientes en orden. Un error resta 25 puntos y no acaba la partida: solo se acaba si el pan se quema o al cerrarla desde la pausa. La partida la lleva el servidor (`Formacion/Tostadas/PartidaTostadas.cs`) y se guardan las partidas terminadas. Cada tostada servida da 5 puntos, 20 al día como mucho, que se suman al mejor test del mes de quien haya hecho alguno (`Formacion/Puntos/ReglasTostadas.cs`).
- **Tostadas del juego:** el encargado las cambia en `/formacion/tostadas/editar`, donde también ve cómo se está jugando, sin nombres. Al arrancar se cargan una sola vez las cinco de la carta (`Formacion/Seed/TostadasIniciales.cs`). Los tiempos están en la tabla de ajustes de `formacion.db`, todavía sin pantalla.
- **Qué se guarda:** cada test, cada respuesta, cada receta completada y cada partida de tostadas terminada del trabajador, y aparte unos contadores por pregunta, receta o tostada y mes que no dicen quién fue.
- **Permisos separados:** la entrada con usuario y la del PIN tienen cada una su cookie. Un Trabajador no puede editar recetas.
- **Contraseñas:** las guarda ASP.NET Core Identity como una huella (hash) que no se puede deshacer. Como con el PIN, sirve la aplicación por HTTPS para que no viajen sin cifrar.

Tiene su propia base de datos, `formacion.db`, junto a la del recetario. Se puede cambiar de sitio con `ConnectionStrings__FormacionDb`. Usa migraciones, que se aplican solas al arrancar. Para crear una:

```bash
dotnet ef migrations add NombreDelCambio --project RecetarioCafeteria.Back --context FormacionDbContext --output-dir Formacion/Migrations
```

## Copias de seguridad

La app guarda una copia de cada base de datos **al arrancar y una vez al día**, y conserva las 14 últimas. Se llaman `recetario-2026-12-22.db` y `formacion-2026-12-22.db`, y están en la carpeta `copias-recetario`, junto a la base de datos (en Windows, `%LOCALAPPDATA%\copias-recetario`).

**Para que sirvan si se rompe el equipo, tienen que estar en otro disco**, por ejemplo un USB. La carpeta se cambia con la variable de entorno `Copias__Carpeta`, por ejemplo `Copias__Carpeta=/mnt/usb/recetario`.

Para recuperar una copia:

1. Cierra la app.
2. Guarda aparte la base actual, por si acaso, junto con `recetario.db-wal` y `recetario.db-shm` si existen. Ninguno de los tres debe quedar en la carpeta.
3. Copia el archivo del día que quieras y ponle de nombre `recetario.db`.
4. Arranca la app.

Las fotos no van en la copia: están en `wwwroot/images`, dentro del repositorio.

## Fotos ligeras

Las fotos originales pesan entre 1,5 y 3 MB. En `wwwroot/images/ligeras` hay una copia pequeña de cada una, con el mismo nombre y terminada en `.webp`, y la app usa esa. En la receta se sigue escribiendo la ruta de siempre (`/images/carrotcake.png`).

Una foto nueva funciona sin versión ligera, solo que tarda más. Si cambias una foto por otra con el mismo nombre, cambia o borra también su versión ligera, o se seguirá viendo la antigua.

## Cómo ejecutar los tests

```bash
dotnet test
```

Cobertura actual: **22 tests** distribuidos entre repositorio, validador y servicio de recetas.

## Usuarios y roles

Consultar recetas, presentaciones y alérgenos está abierto a cualquiera que llegue a la aplicación. Para lo demás hay que entrar con un usuario, y lo que puede hacer depende de su rol. Son los mismos nombres que en CafeStock:

| Rol | Puede |
|---|---|
| Trabajador | Jugar en la formación |
| Encargado | Además, cambiar recetas, presentaciones y el contenido de la formación |
| Admin | Además, gestionar los usuarios |

Los permisos de cada página están en `Seguridad/Politicas.cs`. La app no deja quitar al último Admin, y al cambiar el rol de alguien se cierra su sesión.

**PIN de emergencia.** En `/acceso`. Solo abre la gestión de usuarios: sirve para nombrar al primer Admin o para cambiar una contraseña olvidada.

- El PIN tiene que tener **6 caracteres o más**. Si no se configura, esa entrada queda cerrada.
- Se puede fallar 5 veces por minuto desde cada dispositivo.
- Se cierra solo a las 2 horas, o al pulsar **Cerrar PIN** en la barra superior.

El PIN no se guarda en el repositorio. En el ordenador de desarrollo se configura con:

```bash
dotnet user-secrets set "Edicion:Pin" "TU-PIN" --project RecetarioCafeteria.Blazor
```

En la Raspberry Pi se configura con la variable de entorno `Edicion__Pin`. Por HTTP, el PIN viaja sin cifrar por la wifi: sirve la aplicación por HTTPS.

### Servir por HTTPS

Además de cifrar el PIN, hace falta para que la pantalla de la tablet no se apague dentro de una receta: los navegadores solo lo permiten con HTTPS.

1. En la Raspberry Pi, crea un certificado. Cambia `192.168.1.50` por la IP fija de la Raspberry:

   ```bash
   openssl req -x509 -newkey rsa:2048 -nodes -days 825 -keyout recetario.key -out recetario.crt -subj "/CN=Recetario" -addext "subjectAltName=IP:192.168.1.50"
   ```

2. Arranca la aplicación con estas variables de entorno:

   ```bash
   ASPNETCORE_URLS="https://0.0.0.0:5443;http://0.0.0.0:5063"
   Kestrel__Certificates__Default__Path="/ruta/recetario.crt"
   Kestrel__Certificates__Default__KeyPath="/ruta/recetario.key"
   ```

3. Instala `recetario.crt` como certificado de confianza en cada tablet y entra en `https://192.168.1.50:5443`. Quien entre por la dirección antigua pasa solo a la segura.

El archivo `recetario.key` es secreto: no lo copies a las tablets ni lo subas al repositorio.

## Roadmap futuro / v2

- Despliegue en Raspberry Pi para uso en producción en la cafetería.
- Imágenes por paso de la receta (no solo una foto general).
- Mejoras visuales de interfaz.
- Ocultar la lista de ingredientes al pulsar "Ya tengo todo listo", para dar más espacio visual a la Elaboración.
