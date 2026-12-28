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
    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.Entity<TrabajadorEntity>(trabajador =>
        {
            trabajador.ToTable("Trabajadores");
            trabajador.Property(t => t.Turno).HasConversion<string>().HasMaxLength(20);
            trabajador.Property(t => t.Nivel).HasConversion<string>().HasMaxLength(20);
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
