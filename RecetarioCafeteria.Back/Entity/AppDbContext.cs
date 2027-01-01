using System.Text.Json;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.ChangeTracking;
using RecetarioCafeteria.Back.Models;
using RecetarioCafeteria.Back.Seed;

namespace RecetarioCafeteria.Back.Entity;

public class AppDbContext : DbContext
{
    private readonly string _connectionString; //Guarda la ruta al archivo SQLite

    public AppDbContext(string connectionString)
    {
        _connectionString = connectionString;
    }

    public DbSet<RecetaEntity> Recetas { get; set; } = null!;
    public DbSet<IngredienteEntity> Ingredientes { get; set; } = null!;
    public DbSet<PasoEntity> Pasos { get; set; } = null!;
    public DbSet<PresentacionEntity> Presentaciones { get; set; } = null!;
    public DbSet<PasoPresentacionEntity> PasosPresentacion { get; set; } = null!;

    protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
    {
        if (!optionsBuilder.IsConfigured)
            optionsBuilder.UseSqlite(_connectionString);
    }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<RecetaEntity>()
            .HasMany(r => r.Ingredientes)
            .WithOne(i => i.Receta)
            .HasForeignKey(i => i.RecetaId)
            .OnDelete(DeleteBehavior.Cascade);

        modelBuilder.Entity<RecetaEntity>()
            .HasMany(r => r.Pasos)
            .WithOne(p => p.Receta)
            .HasForeignKey(p => p.RecetaId)
            .OnDelete(DeleteBehavior.Cascade);

        foreach (var lista in new[] { nameof(RecetaEntity.Alergenos), nameof(RecetaEntity.Trazas) })
        {
            modelBuilder.Entity<RecetaEntity>()
                .Property<List<Alergeno>>(lista)
                .HasConversion(
                    v => string.Join(',', v.Select(a => a.ToString())),
                    v => v.Length == 0
                        ? new List<Alergeno>()
                        : v.Split(',', StringSplitOptions.RemoveEmptyEntries).Select(Enum.Parse<Alergeno>).ToList())
                .Metadata.SetValueComparer(new ValueComparer<List<Alergeno>>(
                    (a, b) => a!.SequenceEqual(b!),
                    a => a.Aggregate(0, (hash, v) => HashCode.Combine(hash, v)),
                    a => a.ToList()));
        }

        modelBuilder.Entity<RecetaEntity>()
            .Property(r => r.Utensilios)
            .HasConversion(
                v => JsonSerializer.Serialize(v, JsonSerializerOptions.Default),
                v => JsonSerializer.Deserialize<List<string>>(v, JsonSerializerOptions.Default) ?? new List<string>())
            .Metadata.SetValueComparer(new ValueComparer<List<string>>(
                (a, b) => a!.SequenceEqual(b!),
                a => a.Aggregate(0, (hash, v) => HashCode.Combine(hash, v)),
                a => a.ToList()));

        modelBuilder.Entity<RecetaEntity>()
            .Property(r => r.MiseEnPlace)
            .HasConversion(
                v => JsonSerializer.Serialize(v, JsonSerializerOptions.Default),
                v => JsonSerializer.Deserialize<List<string>>(v, JsonSerializerOptions.Default) ?? new List<string>())
            .Metadata.SetValueComparer(new ValueComparer<List<string>>(
                (a, b) => a!.SequenceEqual(b!),
                a => a.Aggregate(0, (hash, v) => HashCode.Combine(hash, v)),
                a => a.ToList()));

        modelBuilder.Entity<RecetaEntity>().Property(r => r.RacionesModificables).HasDefaultValue(false);
        modelBuilder.Entity<RecetaEntity>().Property(r => r.AlergenosRevisados).HasDefaultValue(false);
        modelBuilder.Entity<RecetaEntity>().Property(r => r.MinutosElaboracion).HasDefaultValue(0);
        modelBuilder.Entity<RecetaEntity>().Property(r => r.MinutosHorneado).HasDefaultValue(0);
        modelBuilder.Entity<RecetaEntity>().Property(r => r.MinutosEspera).HasDefaultValue(0);
        // Si la versión cambia entre la lectura y el guardado, EF rechaza el guardado
        modelBuilder.Entity<RecetaEntity>().Property(r => r.Version).IsConcurrencyToken().HasDefaultValue(0);
        modelBuilder.Entity<PresentacionEntity>().Property(p => p.Version).IsConcurrencyToken().HasDefaultValue(0);

        // Relación 1 a 1: cada receta tiene como máximo una presentación
        modelBuilder.Entity<PresentacionEntity>()
            .HasOne(p => p.Receta)
            .WithOne()
            .HasForeignKey<PresentacionEntity>(p => p.RecetaId)
            .OnDelete(DeleteBehavior.Cascade);

        modelBuilder.Entity<PresentacionEntity>()
            .HasIndex(p => p.RecetaId)
            .IsUnique();

        modelBuilder.Entity<PresentacionEntity>()
            .HasMany(p => p.Pasos)
            .WithOne(p => p.Presentacion)
            .HasForeignKey(p => p.PresentacionId)
            .OnDelete(DeleteBehavior.Cascade);
    }

    /// <summary>
    /// Crea un archivo .db y las tablas si no existen, si ya existen no hace nada
    /// </summary>
    public async Task EnsureCreatedAsync()
    {
        await Database.EnsureCreatedAsync();

        // EnsureCreatedAsync solo genera el esquema completo cuando el archivo .db es nuevo:
        // si ya existía (como en cualquier instalación previa a la Presentación), lo deja
        // intacto y las tablas añadidas después nunca se crean. Como el proyecto no usa
        // migraciones de EF, se crean aquí a mano y de forma idempotente para que las bases
        // de datos ya existentes se pongan al día sin perder los datos que ya tenían.
        await EnsureTablaPresentacionesAsync();
        await EnsureColumnaConsejoEnPasosPresentacionAsync();
        await EnsureColumnasVersionAsync();
        // Los pasos que ya había se quedan sin animación, es decir, como estaban
        await AñadirColumnaSiFaltaAsync("""ALTER TABLE "Pasos" ADD COLUMN "Animacion" TEXT NULL;""");
        await AñadirColumnaSiFaltaAsync("""ALTER TABLE "Recetas" ADD COLUMN "RacionesModificables" INTEGER NOT NULL DEFAULT 0;""");
        await AñadirColumnaSiFaltaAsync("""ALTER TABLE "Recetas" ADD COLUMN "Trazas" TEXT NOT NULL DEFAULT '';""");
        await AñadirColumnaSiFaltaAsync("""ALTER TABLE "Recetas" ADD COLUMN "AlergenosRevisados" INTEGER NOT NULL DEFAULT 0;""");
        await EnsureColumnasTiemposAsync();
        await RenombrarSiropesAsync();
        await BananaBreadVeganoAsync();
        await GlutenDelColacaoAsync();
        await TrazasYRevisadosAsync();
    }

    /// <summary>
    /// Los siropes de dar sabor se llaman "saborizante"; el de decorar vasos, "sirope". Pone al día las bases que
    /// ya tenían recetas, con cualquiera de los dos nombres de antes. Lo que ya está cambiado no se vuelve a tocar.
    /// </summary>
    private async Task RenombrarSiropesAsync() => await Database.ExecuteSqlRawAsync("""
        UPDATE "Ingredientes"
        SET "Nombre" = 'Saborizante' || substr("Nombre", 7)
        WHERE "Nombre" IN ('Sirope de vainilla', 'Sirope de chai', 'Sirope de matcha', 'Sirope de galleta', 'Sirope salted caramel')
           OR ("Nombre" = 'Sirope de chocolate'
               AND "RecetaId" IN (SELECT "RecetaId" FROM "Pasos" WHERE "Animacion" = 'ice-capuchino/batir'));
        UPDATE "Ingredientes"
        SET "Nombre" = replace("Nombre", 'Sirope saborizante ', 'Saborizante ')
        WHERE "Nombre" LIKE 'Sirope saborizante %';
        UPDATE "Pasos"
        SET "Consejo" = replace(replace("Consejo", 'sirope saborizante ', 'saborizante '), 'sirope ', 'saborizante ')
        WHERE "Animacion" IN ('milkshake/helado', 'ice-capuchino/batir', 'chai-latte-frio/batir', 'matchashake/batir',
                              'ice-caramel-latte/mezclar', 'cinnamon-roll/rellenar', 'cinnamon-roll/crema')
          AND "Consejo" LIKE '%sirope %';
        UPDATE "Pasos"
        SET "Descripcion" = 'Echa el helado y el saborizante'
        WHERE "Animacion" = 'milkshake/helado' AND "Descripcion" = 'Echa el helado y el sirope';
        """);

    /// <summary>
    /// El molde del banana bread se unta con aceite y no con mantequilla: así es vegano. Pone al día las bases que
    /// ya tenían la receta, solo si ese paso sigue como venía. El paso cambia el último, así que pasa una única vez.
    /// </summary>
    private async Task BananaBreadVeganoAsync()
    {
        const string deAntes = """
            (SELECT "RecetaId" FROM "Pasos"
             WHERE "Animacion" = 'banana-bread/engrasar'
               AND "Consejo" = 'Horno a 180 °C. Unta el molde rectangular con mantequilla y espolvorea harina.')
            """;
        // El paso va al final: si se corta a medias, el próximo arranque lo completa
        await Database.ExecuteSqlRawAsync($$"""
            UPDATE "Recetas" SET "Alergenos" = 'Gluten,FrutosDeCascara'
            WHERE "Alergenos" = 'Gluten,FrutosDeCascara,Lacteos' AND "Id" IN {{deAntes}};
            UPDATE "Recetas" SET "NotaFinal" = 'Es vegano. Salen 8 raciones.'
            WHERE "NotaFinal" = 'Salen 8 raciones.' AND "Id" IN {{deAntes}};
            UPDATE "Ingredientes" SET "Nombre" = 'Aceite para el molde', "Unidad" = {0}
            WHERE "Nombre" = 'Mantequilla para el molde' AND "RecetaId" IN {{deAntes}};
            UPDATE "Pasos" SET "Consejo" = 'Horno a 180 °C. Unta el molde rectangular con aceite y espolvorea harina.'
            WHERE "Animacion" = 'banana-bread/engrasar' AND "RecetaId" IN {{deAntes}};
            """, (int)UnidadMedida.Mililitros);
    }

    /// <summary>
    /// El cacao del milkshake, el ice capuchino y el shakerato es ColaCao, que lleva gluten. Lo añade en las bases que
    /// ya tenían las recetas, sin quitar los demás alérgenos. Pasa una única vez, y lo recuerda en user_version: así,
    /// si se cambia de marca y se quita el gluten a mano, no vuelve a aparecer.
    /// </summary>
    private async Task GlutenDelColacaoAsync()
    {
        if (await VersionDeDatosAsync() >= 1)
            return;

        await Database.ExecuteSqlRawAsync("""
            UPDATE "Recetas"
            SET "Alergenos" = CASE WHEN "Alergenos" = '' THEN 'Gluten' ELSE 'Gluten,' || "Alergenos" END
            WHERE "Alergenos" NOT LIKE '%Gluten%'
              AND "Id" IN (SELECT "RecetaId" FROM "Pasos"
                           WHERE "Animacion" IN ('milkshake/nata', 'ice-capuchino/servir', 'shakerato/servir'))
              AND "Id" IN (SELECT "RecetaId" FROM "Ingredientes" WHERE "Nombre" = 'Cacao en polvo');
            PRAGMA user_version = 1;
            """);
    }

    /// <summary>
    /// Apunta en las bases que ya tenían las recetas las trazas del ColaCao y del helado, y que el smoothie y el espresso
    /// tonic están revisados y no llevan nada. Pasa una única vez: después manda lo que se edite en la app.
    /// </summary>
    private async Task TrazasYRevisadosAsync()
    {
        if (await VersionDeDatosAsync() >= 2)
            return;

        // Todo o nada: si se corta a medias, el próximo arranque vuelve a empezar
        await using var transaccion = await Database.BeginTransactionAsync();
        foreach (var receta in RecetasAnimadas.Todas().Where(r => r.Trazas.Count > 0))
        {
            await Database.ExecuteSqlAsync($"""
                UPDATE "Recetas" SET "Trazas" = {string.Join(',', receta.Trazas)}
                WHERE "Trazas" = '' AND "Id" IN (SELECT "RecetaId" FROM "Pasos" WHERE "Animacion" = {receta.Pasos[0].Animacion})
                """);
        }

        // "No lleva ninguno" solo vale para los ingredientes que se miraron: si se ha añadido o cambiado alguno, no se marca
        foreach (var receta in RecetasAnimadas.Todas().Where(r => r.AlergenosRevisados))
        {
            var mirados = JsonSerializer.Serialize(receta.Ingredientes.Select(i => i.Nombre));
            await Database.ExecuteSqlAsync($"""
                UPDATE "Recetas" SET "AlergenosRevisados" = 1
                WHERE "Alergenos" = ''
                  AND "Id" IN (SELECT "RecetaId" FROM "Pasos" WHERE "Animacion" = {receta.Pasos[0].Animacion})
                  AND "Id" NOT IN (SELECT "RecetaId" FROM "Ingredientes" WHERE "Nombre" NOT IN (SELECT value FROM json_each({mirados})))
                """);
        }

        await Database.ExecuteSqlRawAsync("PRAGMA user_version = 2;");
        await transaccion.CommitAsync();
    }

    /// <summary>Cuántas puestas al día de una sola vez ha pasado ya esta base.</summary>
    private Task<int> VersionDeDatosAsync() =>
        Database.SqlQueryRaw<int>("""SELECT user_version AS "Value" FROM pragma_user_version""").SingleAsync();

    /// <summary>
    /// Separa el tiempo en elaboración, horneado y espera en las bases que solo tenían el total.
    /// Pasa una única vez, al crear las columnas: después manda lo que se edite en la app.
    /// </summary>
    private async Task EnsureColumnasTiemposAsync()
    {
        const string existe = """SELECT COUNT(*) AS "Value" FROM pragma_table_info('Recetas') WHERE name = 'MinutosEspera'""";
        if (await Database.SqlQueryRaw<int>(existe).SingleAsync() > 0)
            return;

        // Todo o nada: si se corta a medias, el próximo arranque vuelve a empezar
        await using var transaccion = await Database.BeginTransactionAsync();
        if (await Database.SqlQueryRaw<int>(existe).SingleAsync() > 0)
            return;

        await Database.ExecuteSqlRawAsync("""
            ALTER TABLE "Recetas" ADD COLUMN "MinutosElaboracion" INTEGER NOT NULL DEFAULT 0;
            ALTER TABLE "Recetas" ADD COLUMN "MinutosHorneado" INTEGER NOT NULL DEFAULT 0;
            ALTER TABLE "Recetas" ADD COLUMN "MinutosEspera" INTEGER NOT NULL DEFAULT 0;
            UPDATE "Recetas" SET "MinutosElaboracion" = "TiempoMinutos";
            """);

        // Las recetas animadas se reconocen por la animación de su primer paso, no por el título
        foreach (var receta in RecetasAnimadas.Todas())
        {
            await Database.ExecuteSqlAsync($"""
                UPDATE "Recetas"
                SET "MinutosElaboracion" = {receta.MinutosElaboracion}, "MinutosHorneado" = {receta.MinutosHorneado}, "MinutosEspera" = {receta.MinutosEspera}
                WHERE "Id" IN (SELECT "RecetaId" FROM "Pasos" WHERE "Animacion" = {receta.Pasos[0].Animacion})
                """);
        }

        // El horneado del cinnamon roll pasa de 17 a 15 minutos. Si alguien ya cambió el texto, se respeta
        await Database.ExecuteSqlRawAsync("""
            UPDATE "Pasos"
            SET "Descripcion" = 'Al horno 15 minutos',
                "Consejo" = 'Saca solo 1 o 2 al día, según se pidan. Descongélalos media hora antes y al horno, a 180 °C.'
            WHERE "Animacion" = 'cinnamon-roll/hornear'
              AND "Descripcion" = 'Al horno 17 minutos'
              AND "Consejo" = 'Saca solo 1 o 2 al día, según se pidan. Descongélalos unos minutos y al horno, a 180 °C.';
            """);

        await transaccion.CommitAsync();
    }

    /// <summary>
    /// Añade la columna Version a las bases de datos creadas antes de que existiera. Las
    /// recetas que ya había empiezan en la versión 0 y no se toca ningún otro dato.
    /// </summary>
    private async Task EnsureColumnasVersionAsync()
    {
        await AñadirColumnaSiFaltaAsync("""ALTER TABLE "Recetas" ADD COLUMN "Version" INTEGER NOT NULL DEFAULT 0;""");
        await AñadirColumnaSiFaltaAsync("""ALTER TABLE "Presentaciones" ADD COLUMN "Version" INTEGER NOT NULL DEFAULT 0;""");
    }

    private async Task AñadirColumnaSiFaltaAsync(string alterTable)
    {
        try
        {
            await Database.ExecuteSqlRawAsync(alterTable);
        }
        catch (Microsoft.Data.Sqlite.SqliteException ex)
            when (ex.SqliteErrorCode == 1 && ex.Message.Contains("duplicate column name"))
        {
        }
    }

    private async Task EnsureTablaPresentacionesAsync()
    {
        await Database.ExecuteSqlRawAsync("""
            CREATE TABLE IF NOT EXISTS "Presentaciones" (
                "Id" INTEGER NOT NULL CONSTRAINT "PK_Presentaciones" PRIMARY KEY AUTOINCREMENT,
                "FotoUrl" TEXT NOT NULL,
                "RecetaId" INTEGER NOT NULL,
                CONSTRAINT "FK_Presentaciones_Recetas_RecetaId" FOREIGN KEY ("RecetaId") REFERENCES "Recetas" ("Id") ON DELETE CASCADE
            );
            """);
        await Database.ExecuteSqlRawAsync(
            """CREATE UNIQUE INDEX IF NOT EXISTS "IX_Presentaciones_RecetaId" ON "Presentaciones" ("RecetaId");""");

        await Database.ExecuteSqlRawAsync("""
            CREATE TABLE IF NOT EXISTS "PasosPresentacion" (
                "Id" INTEGER NOT NULL CONSTRAINT "PK_PasosPresentacion" PRIMARY KEY AUTOINCREMENT,
                "Orden" INTEGER NOT NULL,
                "Descripcion" TEXT NOT NULL,
                "Consejo" TEXT NULL,
                "PresentacionId" INTEGER NOT NULL,
                CONSTRAINT "FK_PasosPresentacion_Presentaciones_PresentacionId" FOREIGN KEY ("PresentacionId") REFERENCES "Presentaciones" ("Id") ON DELETE CASCADE
            );
            """);
        await Database.ExecuteSqlRawAsync(
            """CREATE INDEX IF NOT EXISTS "IX_PasosPresentacion_PresentacionId" ON "PasosPresentacion" ("PresentacionId");""");
    }

    /// <summary>
    /// La columna Consejo se añadió después de que la tabla PasosPresentacion ya existiera en
    /// bases de datos previas (el CREATE TABLE IF NOT EXISTS de arriba no la añade si la tabla
    /// ya está creada). SQLite no soporta "ADD COLUMN IF NOT EXISTS", así que se intenta el
    /// ALTER y se ignora el error si la columna ya existe (bases de datos nuevas, donde el
    /// CREATE TABLE de arriba ya la incluye desde el principio).
    /// </summary>
    private async Task EnsureColumnaConsejoEnPasosPresentacionAsync()
    {
        try
        {
            await Database.ExecuteSqlRawAsync("""ALTER TABLE "PasosPresentacion" ADD COLUMN "Consejo" TEXT NULL;""");
        }
        catch (Microsoft.Data.Sqlite.SqliteException ex) when (ex.SqliteErrorCode == 1)
        {
        }
    }
}
