using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace RecetarioCafeteria.Back.Formacion.Migrations
{
    /// <inheritdoc />
    public partial class TostadasPartidas : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "ContadoresErrorTostada",
                columns: table => new
                {
                    RecetaId = table.Column<int>(type: "INTEGER", nullable: false),
                    IngredienteId = table.Column<int>(type: "INTEGER", nullable: false),
                    Mes = table.Column<DateOnly>(type: "TEXT", nullable: false),
                    Turno = table.Column<string>(type: "TEXT", maxLength: 20, nullable: false),
                    Veces = table.Column<int>(type: "INTEGER", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_ContadoresErrorTostada", x => new { x.RecetaId, x.IngredienteId, x.Mes, x.Turno });
                    table.ForeignKey(
                        name: "FK_ContadoresErrorTostada_IngredientesTostada_IngredienteId",
                        column: x => x.IngredienteId,
                        principalTable: "IngredientesTostada",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_ContadoresErrorTostada_RecetasTostada_RecetaId",
                        column: x => x.RecetaId,
                        principalTable: "RecetasTostada",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateTable(
                name: "ContadoresTostadas",
                columns: table => new
                {
                    Mes = table.Column<DateOnly>(type: "TEXT", nullable: false),
                    Turno = table.Column<string>(type: "TEXT", maxLength: 20, nullable: false),
                    Partidas = table.Column<int>(type: "INTEGER", nullable: false),
                    PuntosTotales = table.Column<int>(type: "INTEGER", nullable: false),
                    MejorRacha = table.Column<int>(type: "INTEGER", nullable: false),
                    PanesQuemados = table.Column<int>(type: "INTEGER", nullable: false),
                    PanesPalidos = table.Column<int>(type: "INTEGER", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_ContadoresTostadas", x => new { x.Mes, x.Turno });
                });

            migrationBuilder.CreateTable(
                name: "PartidasTostadas",
                columns: table => new
                {
                    Id = table.Column<int>(type: "INTEGER", nullable: false)
                        .Annotation("Sqlite:Autoincrement", true),
                    TrabajadorId = table.Column<string>(type: "TEXT", nullable: false),
                    Dia = table.Column<DateOnly>(type: "TEXT", nullable: false),
                    Puntos = table.Column<int>(type: "INTEGER", nullable: false),
                    Servidas = table.Column<int>(type: "INTEGER", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_PartidasTostadas", x => x.Id);
                    table.ForeignKey(
                        name: "FK_PartidasTostadas_Trabajadores_TrabajadorId",
                        column: x => x.TrabajadorId,
                        principalTable: "Trabajadores",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_ContadoresErrorTostada_IngredienteId",
                table: "ContadoresErrorTostada",
                column: "IngredienteId");

            migrationBuilder.CreateIndex(
                name: "IX_PartidasTostadas_Dia",
                table: "PartidasTostadas",
                column: "Dia");

            migrationBuilder.CreateIndex(
                name: "IX_PartidasTostadas_TrabajadorId",
                table: "PartidasTostadas",
                column: "TrabajadorId");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "ContadoresErrorTostada");

            migrationBuilder.DropTable(
                name: "ContadoresTostadas");

            migrationBuilder.DropTable(
                name: "PartidasTostadas");
        }
    }
}
