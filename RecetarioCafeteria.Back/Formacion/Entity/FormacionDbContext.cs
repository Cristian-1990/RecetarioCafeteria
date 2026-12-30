using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Design;

namespace RecetarioCafeteria.Back.Formacion.Entity;

/// <summary>
/// Base de datos propia de la formación (formacion.db), aparte de la del recetario: así el módulo no
/// toca sus tablas y se puede llevar a otra app. Al contrario que la del recetario, usa migraciones.
/// </summary>
public class FormacionDbContext(DbContextOptions<FormacionDbContext> options)
    : IdentityUserContext<TrabajadorEntity>(options)
{
    public DbSet<CategoriaEntity> Categorias => Set<CategoriaEntity>();
    public DbSet<PreguntaEntity> Preguntas => Set<PreguntaEntity>();
    public DbSet<IntentoEntity> Intentos => Set<IntentoEntity>();
    public DbSet<RespuestaEntity> Respuestas => Set<RespuestaEntity>();
    public DbSet<ContadorPreguntaEntity> ContadoresPregunta => Set<ContadorPreguntaEntity>();
    public DbSet<PremioEntity> Premios => Set<PremioEntity>();
    public DbSet<FichaRecetaEntity> FichasReceta => Set<FichaRecetaEntity>();
    public DbSet<ElaboracionEntity> Elaboraciones => Set<ElaboracionEntity>();
    public DbSet<ContadorRecetaEntity> ContadoresReceta => Set<ContadorRecetaEntity>();
    public DbSet<IngredienteTostadaEntity> IngredientesTostada => Set<IngredienteTostadaEntity>();
    public DbSet<RecetaTostadaEntity> RecetasTostada => Set<RecetaTostadaEntity>();
    public DbSet<AjustesTostadasEntity> AjustesTostadas => Set<AjustesTostadasEntity>();
    public DbSet<PartidaTostadasEntity> PartidasTostadas => Set<PartidaTostadasEntity>();
    public DbSet<ContadorTostadasEntity> ContadoresTostadas => Set<ContadorTostadasEntity>();
    public DbSet<ContadorErrorTostadaEntity> ContadoresErrorTostada => Set<ContadorErrorTostadaEntity>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.Entity<TrabajadorEntity>(trabajador =>
        {
            trabajador.ToTable("Trabajadores");
            trabajador.Property(t => t.Turno).HasConversion<string>().HasMaxLength(20);
            trabajador.Property(t => t.Nivel).HasConversion<string>().HasMaxLength(20);
            trabajador.Property(t => t.Rol).HasConversion<string>().HasMaxLength(20);
        });

        modelBuilder.Entity<CategoriaEntity>(categoria =>
        {
            categoria.Property(c => c.Nombre).HasMaxLength(30);
            categoria.HasIndex(c => c.Nombre).IsUnique();
        });

        modelBuilder.Entity<PreguntaEntity>(pregunta =>
        {
            pregunta.Property(p => p.Texto).HasMaxLength(300);
            pregunta.Property(p => p.Explicacion).HasMaxLength(600);
            pregunta.HasOne(p => p.Categoria).WithMany().HasForeignKey(p => p.CategoriaId).OnDelete(DeleteBehavior.Restrict);
        });

        // Lo que es de un trabajador se borra con él
        modelBuilder.Entity<IntentoEntity>(intento =>
        {
            intento.Property(i => i.Modo).HasConversion<string>().HasMaxLength(20);
            intento.HasOne(i => i.Trabajador).WithMany().HasForeignKey(i => i.TrabajadorId).OnDelete(DeleteBehavior.Cascade);
            intento.HasMany(i => i.Respuestas).WithOne().HasForeignKey(r => r.IntentoId).OnDelete(DeleteBehavior.Cascade);
        });

        modelBuilder.Entity<RespuestaEntity>(respuesta =>
        {
            respuesta.HasIndex(r => new { r.IntentoId, r.PreguntaId }).IsUnique();
            respuesta.HasOne<PreguntaEntity>().WithMany().HasForeignKey(r => r.PreguntaId).OnDelete(DeleteBehavior.Restrict);
            respuesta.HasOne<CategoriaEntity>().WithMany().HasForeignKey(r => r.CategoriaId).OnDelete(DeleteBehavior.Restrict);
        });

        // Los contadores no tienen ninguna relación con el trabajador: sobreviven a su baja
        modelBuilder.Entity<ContadorPreguntaEntity>(contador =>
        {
            contador.HasKey(c => new { c.PreguntaId, c.Mes, c.Turno, c.Modo });
            contador.Property(c => c.Turno).HasConversion<string>().HasMaxLength(20);
            contador.Property(c => c.Modo).HasConversion<string>().HasMaxLength(20);
            contador.HasOne<PreguntaEntity>().WithMany().HasForeignKey(c => c.PreguntaId).OnDelete(DeleteBehavior.Restrict);
        });

        modelBuilder.Entity<PremioEntity>(premio =>
        {
            premio.Property(p => p.Titulo).HasMaxLength(40);
            premio.Property(p => p.Descripcion).HasMaxLength(120);
            premio.Property(p => p.Periodo).HasConversion<string>().HasMaxLength(20);
        });

        // RecetaId es el Id del recetario, que está en otra base: no puede haber una relación de verdad
        modelBuilder.Entity<FichaRecetaEntity>(ficha =>
        {
            ficha.HasKey(f => f.RecetaId);
            ficha.Property(f => f.RecetaId).ValueGeneratedNever();
            ficha.HasMany(f => f.Ingredientes).WithOne().HasForeignKey(e => e.RecetaId).OnDelete(DeleteBehavior.Cascade);
            ficha.HasMany(f => f.Pasos).WithOne().HasForeignKey(e => e.RecetaId).OnDelete(DeleteBehavior.Cascade);
            ficha.HasMany(f => f.Intrusos).WithOne().HasForeignKey(i => i.RecetaId).OnDelete(DeleteBehavior.Cascade);
        });

        modelBuilder.Entity<ExplicacionIngredienteEntity>(explicacion =>
        {
            explicacion.ToTable("ExplicacionesIngrediente");
            explicacion.HasKey(e => new { e.RecetaId, e.Clave });
            explicacion.Property(e => e.Texto).HasMaxLength(200);
        });

        modelBuilder.Entity<ExplicacionPasoEntity>(explicacion =>
        {
            explicacion.ToTable("ExplicacionesPaso");
            explicacion.HasKey(e => new { e.RecetaId, e.Clave });
            explicacion.Property(e => e.Texto).HasMaxLength(200);
        });

        modelBuilder.Entity<IntrusoEntity>(intruso =>
        {
            intruso.ToTable("Intrusos");
            intruso.Property(i => i.Nombre).HasMaxLength(40);
            intruso.Property(i => i.Motivo).HasMaxLength(200);
        });

        modelBuilder.Entity<ElaboracionEntity>(elaboracion =>
            elaboracion.HasOne<TrabajadorEntity>().WithMany().HasForeignKey(e => e.TrabajadorId).OnDelete(DeleteBehavior.Cascade));

        modelBuilder.Entity<ContadorRecetaEntity>(contador =>
        {
            contador.HasKey(c => new { c.RecetaId, c.Mes, c.Turno });
            contador.Property(c => c.Turno).HasConversion<string>().HasMaxLength(20);
        });

        modelBuilder.Entity<IngredienteTostadaEntity>(ingrediente =>
        {
            ingrediente.Property(i => i.Nombre).HasMaxLength(40);
            ingrediente.Property(i => i.Dibujo).HasMaxLength(40);
            ingrediente.HasIndex(i => i.Nombre).IsUnique();
        });

        // Un ingrediente que está en una receta no se puede borrar
        modelBuilder.Entity<RecetaTostadaEntity>(receta =>
        {
            receta.Property(r => r.Nombre).HasMaxLength(60);
            receta.HasIndex(r => r.Nombre).IsUnique();
            receta.HasOne(r => r.Pan).WithMany().HasForeignKey(r => r.PanId).OnDelete(DeleteBehavior.Restrict);
            receta.HasMany(r => r.Capas).WithOne().HasForeignKey(c => c.RecetaId).OnDelete(DeleteBehavior.Cascade);
        });

        modelBuilder.Entity<CapaTostadaEntity>(capa =>
        {
            capa.ToTable("CapasTostada");
            capa.HasKey(c => new { c.RecetaId, c.Orden });
            capa.HasIndex(c => new { c.RecetaId, c.IngredienteId }).IsUnique();
            capa.HasOne(c => c.Ingrediente).WithMany().HasForeignKey(c => c.IngredienteId).OnDelete(DeleteBehavior.Restrict);
        });

        modelBuilder.Entity<AjustesTostadasEntity>().Property(a => a.Id).ValueGeneratedNever();

        modelBuilder.Entity<PartidaTostadasEntity>(partida =>
        {
            partida.HasIndex(p => p.Dia);
            partida.HasOne(p => p.Trabajador).WithMany().HasForeignKey(p => p.TrabajadorId).OnDelete(DeleteBehavior.Cascade);
        });

        modelBuilder.Entity<ContadorTostadasEntity>(contador =>
        {
            contador.HasKey(c => new { c.Mes, c.Turno });
            contador.Property(c => c.Turno).HasConversion<string>().HasMaxLength(20);
        });

        modelBuilder.Entity<ContadorErrorTostadaEntity>(contador =>
        {
            contador.HasKey(c => new { c.RecetaId, c.IngredienteId, c.Mes, c.Turno });
            contador.Property(c => c.Turno).HasConversion<string>().HasMaxLength(20);
            contador.HasOne<RecetaTostadaEntity>().WithMany().HasForeignKey(c => c.RecetaId).OnDelete(DeleteBehavior.Restrict);
            contador.HasOne<IngredienteTostadaEntity>().WithMany().HasForeignKey(c => c.IngredienteId).OnDelete(DeleteBehavior.Restrict);
        });
    }

    /// <summary>Si no se indica otra, formacion.db va en la misma carpeta que la base del recetario.</summary>
    public static string ConexionJuntoA(string conexionRecetario)
    {
        var recetario = new SqliteConnectionStringBuilder(conexionRecetario).DataSource;
        var carpeta = Path.GetDirectoryName(Path.GetFullPath(recetario))!;
        return new SqliteConnectionStringBuilder { DataSource = Path.Combine(carpeta, "formacion.db") }.ToString();
    }
}

/// <summary>
/// La usa "dotnet ef" para crear migraciones sin arrancar la app, y por tanto sin tocar ninguna base real.
/// </summary>
public class FormacionDbContextFactory : IDesignTimeDbContextFactory<FormacionDbContext>
{
    public FormacionDbContext CreateDbContext(string[] args) =>
        new(new DbContextOptionsBuilder<FormacionDbContext>().UseSqlite("Data Source=:memory:").Options);
}
