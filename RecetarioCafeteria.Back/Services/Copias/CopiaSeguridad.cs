using System.Globalization;
using Microsoft.Data.Sqlite;

namespace RecetarioCafeteria.Back.Services.Copias;

/// <summary>
/// Guarda una copia de la base de datos por día y conserva las más recientes.
/// </summary>
public class CopiaSeguridad(string connectionString, string? carpeta = null)
{
    public const int CopiasGuardadas = 14;

    private const string Prefijo = "recetario-";
    private const string FormatoFecha = "yyyy-MM-dd";

    private readonly string _origen = Path.GetFullPath(new SqliteConnectionStringBuilder(connectionString).DataSource);

    /// <summary>Si no se indica otra, es la carpeta "copias-recetario" junto a la base de datos.</summary>
    public string Carpeta => string.IsNullOrWhiteSpace(carpeta)
        ? Path.Combine(Path.GetDirectoryName(_origen)!, "copias-recetario")
        : Path.GetFullPath(Environment.ExpandEnvironmentVariables(carpeta));

    /// <summary>
    /// Hace la copia de ese día si todavía no existe. Devuelve su ruta, o null si ya estaba hecha.
    /// </summary>
    public async Task<string?> CopiarSiFaltaAsync(DateOnly dia, CancellationToken cancelacion = default)
    {
        var destino = Path.Combine(Carpeta, $"{Prefijo}{dia.ToString(FormatoFecha, CultureInfo.InvariantCulture)}.db");
        if (File.Exists(destino))
            return null;

        Directory.CreateDirectory(Carpeta);

        // Se escribe con otro nombre y se renombra al final: así, si se va la luz a medias,
        // nunca queda una copia incompleta que parezca buena.
        var temporal = destino + ".tmp";
        File.Delete(temporal);
        try
        {
            // VACUUM INTO hace una copia coherente aunque alguien esté guardando en ese momento.
            // Copiar el archivo a mano podría dejar fuera los últimos cambios.
            await EjecutarAsync(_origen, "VACUUM INTO $destino", cancelacion, temporal);

            var revision = await EjecutarAsync(temporal, "PRAGMA integrity_check", cancelacion);
            if (revision is not "ok")
                throw new InvalidDataException($"La copia no ha pasado la revisión: {revision}");

            File.Move(temporal, destino);
        }
        finally
        {
            File.Delete(temporal);
        }

        BorrarAntiguas();
        return destino;
    }

    private static async Task<string?> EjecutarAsync(
        string archivo, string sql, CancellationToken cancelacion, string? destino = null)
    {
        // ReadWrite (y no ReadWriteCreate): si la base no existe, falla en vez de crear una vacía
        var conexion = new SqliteConnectionStringBuilder
        {
            DataSource = archivo, Mode = SqliteOpenMode.ReadWrite, Pooling = false
        };

        await using var connection = new SqliteConnection(conexion.ToString());
        await connection.OpenAsync(cancelacion);
        await using var command = connection.CreateCommand();
        command.CommandText = sql;
        if (destino is not null)
            command.Parameters.AddWithValue("$destino", destino);
        return await command.ExecuteScalarAsync(cancelacion) as string;
    }

    /// <summary>Solo toca archivos con el nombre exacto de una copia; cualquier otro se respeta.</summary>
    private void BorrarAntiguas()
    {
        var antiguas = Directory.GetFiles(Carpeta, $"{Prefijo}*.db")
            .Where(EsCopia)
            .OrderByDescending(Path.GetFileName, StringComparer.Ordinal)
            .Skip(CopiasGuardadas)
            .ToList();

        foreach (var copia in antiguas)
            File.Delete(copia);
    }

    private static bool EsCopia(string ruta) => DateOnly.TryParseExact(
        Path.GetFileNameWithoutExtension(ruta)[Prefijo.Length..], FormatoFecha,
        CultureInfo.InvariantCulture, DateTimeStyles.None, out _);
}
