using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace RecetarioCafeteria.Back.Formacion.Migrations
{
    /// <inheritdoc />
    public partial class RolDelTrabajador : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "Rol",
                table: "Trabajadores",
                type: "TEXT",
                maxLength: 20,
                nullable: false,
                defaultValue: "Trabajador");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Rol",
                table: "Trabajadores");
        }
    }
}
