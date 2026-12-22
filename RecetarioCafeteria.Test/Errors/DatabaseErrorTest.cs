using FluentAssertions;
using RecetarioCafeteria.Back.Errors.Presentaciones;
using RecetarioCafeteria.Back.Errors.Recetas;

namespace RecetarioCafeteria.Test.Errors;

[TestFixture]
public class DatabaseErrorTest
{
    [Test]
    public void Mensaje_NoEnseñaElDetalleTecnico()
    {
        const string tecnico = "SQLite Error 5: 'database is locked'";

        RecetaErrors.DatabaseError(tecnico).Message.Should().NotContain("SQLite");
        PresentacionErrors.DatabaseError(tecnico).Message.Should().NotContain("SQLite");
    }
}
