using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace RecetarioCafeteria.Back.Formacion.Migrations
{
    /// <inheritdoc />
    public partial class Tostadas : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "AjustesTostadas",
                columns: table => new
                {
                    Id = table.Column<int>(type: "INTEGER", nullable: false),
                    DoradoDesde = table.Column<double>(type: "REAL", nullable: false),
                    DoradoHasta = table.Column<double>(type: "REAL", nullable: false),
                    Quemado = table.Column<double>(type: "REAL", nullable: false),
                    Paciencia = table.Column<double>(type: "REAL", nullable: false),
                    ComandasSimultaneas = table.Column<int>(type: "INTEGER", nullable: false),
                    Tostadoras = table.Column<int>(type: "INTEGER", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_AjustesTostadas", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "IngredientesTostada",
                columns: table => new
                {
                    Id = table.Column<int>(type: "INTEGER", nullable: false)
                        .Annotation("Sqlite:Autoincrement", true),
                    Nombre = table.Column<string>(type: "TEXT", maxLength: 40, nullable: false),
                    Dibujo = table.Column<string>(type: "TEXT", maxLength: 40, nullable: true),
                    EsPan = table.Column<bool>(type: "INTEGER", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_IngredientesTostada", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "RecetasTostada",
                columns: table => new
                {
                    Id = table.Column<int>(type: "INTEGER", nullable: false)
                        .Annotation("Sqlite:Autoincrement", true),
                    Nombre = table.Column<string>(type: "TEXT", maxLength: 60, nullable: false),
                    Activa = table.Column<bool>(type: "INTEGER", nullable: false),
                    PanId = table.Column<int>(type: "INTEGER", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_RecetasTostada", x => x.Id);
                    table.ForeignKey(
                        name: "FK_RecetasTostada_IngredientesTostada_PanId",
                        column: x => x.PanId,
                        principalTable: "IngredientesTostada",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateTable(
                name: "CapasTostada",
                columns: table => new
                {
                    RecetaId = table.Column<int>(type: "INTEGER", nullable: false),
                    Orden = table.Column<int>(type: "INTEGER", nullable: false),
                    IngredienteId = table.Column<int>(type: "INTEGER", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_CapasTostada", x => new { x.RecetaId, x.Orden });
                    table.ForeignKey(
                        name: "FK_CapasTostada_IngredientesTostada_IngredienteId",
                        column: x => x.IngredienteId,
                        principalTable: "IngredientesTostada",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_CapasTostada_RecetasTostada_RecetaId",
                        column: x => x.RecetaId,
                        principalTable: "RecetasTostada",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_CapasTostada_IngredienteId",
                table: "CapasTostada",
                column: "IngredienteId");

            migrationBuilder.CreateIndex(
                name: "IX_CapasTostada_RecetaId_IngredienteId",
                table: "CapasTostada",
                columns: new[] { "RecetaId", "IngredienteId" },
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_IngredientesTostada_Nombre",
                table: "IngredientesTostada",
                column: "Nombre",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_RecetasTostada_Nombre",
                table: "RecetasTostada",
                column: "Nombre",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_RecetasTostada_PanId",
                table: "RecetasTostada",
                column: "PanId");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "AjustesTostadas");

            migrationBuilder.DropTable(
                name: "CapasTostada");

            migrationBuilder.DropTable(
                name: "RecetasTostada");

            migrationBuilder.DropTable(
                name: "IngredientesTostada");
        }
    }
}
