using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace RecetarioCafeteria.Back.Formacion.Migrations
{
    /// <inheritdoc />
    public partial class ElaboraLaReceta : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "ContadoresReceta",
                columns: table => new
                {
                    RecetaId = table.Column<int>(type: "INTEGER", nullable: false),
                    Mes = table.Column<DateOnly>(type: "TEXT", nullable: false),
                    Turno = table.Column<string>(type: "TEXT", maxLength: 20, nullable: false),
                    SinFallos = table.Column<int>(type: "INTEGER", nullable: false),
                    ConFallos = table.Column<int>(type: "INTEGER", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_ContadoresReceta", x => new { x.RecetaId, x.Mes, x.Turno });
                });

            migrationBuilder.CreateTable(
                name: "Elaboraciones",
                columns: table => new
                {
                    Id = table.Column<int>(type: "INTEGER", nullable: false)
                        .Annotation("Sqlite:Autoincrement", true),
                    TrabajadorId = table.Column<string>(type: "TEXT", nullable: false),
                    RecetaId = table.Column<int>(type: "INTEGER", nullable: false),
                    FechaUtc = table.Column<DateTime>(type: "TEXT", nullable: false),
                    Fallos = table.Column<int>(type: "INTEGER", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Elaboraciones", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Elaboraciones_Trabajadores_TrabajadorId",
                        column: x => x.TrabajadorId,
                        principalTable: "Trabajadores",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "FichasReceta",
                columns: table => new
                {
                    RecetaId = table.Column<int>(type: "INTEGER", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_FichasReceta", x => x.RecetaId);
                });

            migrationBuilder.CreateTable(
                name: "ExplicacionesIngrediente",
                columns: table => new
                {
                    RecetaId = table.Column<int>(type: "INTEGER", nullable: false),
                    Clave = table.Column<string>(type: "TEXT", nullable: false),
                    Texto = table.Column<string>(type: "TEXT", maxLength: 200, nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_ExplicacionesIngrediente", x => new { x.RecetaId, x.Clave });
                    table.ForeignKey(
                        name: "FK_ExplicacionesIngrediente_FichasReceta_RecetaId",
                        column: x => x.RecetaId,
                        principalTable: "FichasReceta",
                        principalColumn: "RecetaId",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "ExplicacionesPaso",
                columns: table => new
                {
                    RecetaId = table.Column<int>(type: "INTEGER", nullable: false),
                    Clave = table.Column<string>(type: "TEXT", nullable: false),
                    Texto = table.Column<string>(type: "TEXT", maxLength: 200, nullable: false),
                    OrdenImporta = table.Column<bool>(type: "INTEGER", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_ExplicacionesPaso", x => new { x.RecetaId, x.Clave });
                    table.ForeignKey(
                        name: "FK_ExplicacionesPaso_FichasReceta_RecetaId",
                        column: x => x.RecetaId,
                        principalTable: "FichasReceta",
                        principalColumn: "RecetaId",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "Intrusos",
                columns: table => new
                {
                    Id = table.Column<int>(type: "INTEGER", nullable: false)
                        .Annotation("Sqlite:Autoincrement", true),
                    RecetaId = table.Column<int>(type: "INTEGER", nullable: false),
                    Nombre = table.Column<string>(type: "TEXT", maxLength: 40, nullable: false),
                    Motivo = table.Column<string>(type: "TEXT", maxLength: 200, nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Intrusos", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Intrusos_FichasReceta_RecetaId",
                        column: x => x.RecetaId,
                        principalTable: "FichasReceta",
                        principalColumn: "RecetaId",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_Elaboraciones_TrabajadorId",
                table: "Elaboraciones",
                column: "TrabajadorId");

            migrationBuilder.CreateIndex(
                name: "IX_Intrusos_RecetaId",
                table: "Intrusos",
                column: "RecetaId");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "ContadoresReceta");

            migrationBuilder.DropTable(
                name: "Elaboraciones");

            migrationBuilder.DropTable(
                name: "ExplicacionesIngrediente");

            migrationBuilder.DropTable(
                name: "ExplicacionesPaso");

            migrationBuilder.DropTable(
                name: "Intrusos");

            migrationBuilder.DropTable(
                name: "FichasReceta");
        }
    }
}
