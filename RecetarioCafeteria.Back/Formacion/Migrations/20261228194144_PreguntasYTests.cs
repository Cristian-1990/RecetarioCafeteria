using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace RecetarioCafeteria.Back.Formacion.Migrations
{
    /// <inheritdoc />
    public partial class PreguntasYTests : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "Categorias",
                columns: table => new
                {
                    Id = table.Column<int>(type: "INTEGER", nullable: false)
                        .Annotation("Sqlite:Autoincrement", true),
                    Nombre = table.Column<string>(type: "TEXT", maxLength: 30, nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Categorias", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "Intentos",
                columns: table => new
                {
                    Id = table.Column<int>(type: "INTEGER", nullable: false)
                        .Annotation("Sqlite:Autoincrement", true),
                    TrabajadorId = table.Column<string>(type: "TEXT", nullable: false),
                    Modo = table.Column<string>(type: "TEXT", maxLength: 20, nullable: false),
                    Mes = table.Column<DateOnly>(type: "TEXT", nullable: false),
                    InicioUtc = table.Column<DateTime>(type: "TEXT", nullable: false),
                    FinUtc = table.Column<DateTime>(type: "TEXT", nullable: true),
                    Aciertos = table.Column<int>(type: "INTEGER", nullable: false),
                    Puntos = table.Column<int>(type: "INTEGER", nullable: false),
                    Racha = table.Column<int>(type: "INTEGER", nullable: false),
                    MejorRacha = table.Column<int>(type: "INTEGER", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Intentos", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Intentos_Trabajadores_TrabajadorId",
                        column: x => x.TrabajadorId,
                        principalTable: "Trabajadores",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "Preguntas",
                columns: table => new
                {
                    Id = table.Column<int>(type: "INTEGER", nullable: false)
                        .Annotation("Sqlite:Autoincrement", true),
                    CategoriaId = table.Column<int>(type: "INTEGER", nullable: false),
                    Texto = table.Column<string>(type: "TEXT", maxLength: 300, nullable: false),
                    Opciones = table.Column<string>(type: "TEXT", nullable: false),
                    Correcta = table.Column<int>(type: "INTEGER", nullable: false),
                    Explicacion = table.Column<string>(type: "TEXT", maxLength: 600, nullable: false),
                    Activa = table.Column<bool>(type: "INTEGER", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Preguntas", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Preguntas_Categorias_CategoriaId",
                        column: x => x.CategoriaId,
                        principalTable: "Categorias",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateTable(
                name: "ContadoresPregunta",
                columns: table => new
                {
                    PreguntaId = table.Column<int>(type: "INTEGER", nullable: false),
                    Mes = table.Column<DateOnly>(type: "TEXT", nullable: false),
                    Turno = table.Column<string>(type: "TEXT", maxLength: 20, nullable: false),
                    Modo = table.Column<string>(type: "TEXT", maxLength: 20, nullable: false),
                    Respuestas = table.Column<int>(type: "INTEGER", nullable: false),
                    Aciertos = table.Column<int>(type: "INTEGER", nullable: false),
                    MilisegundosTotales = table.Column<long>(type: "INTEGER", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_ContadoresPregunta", x => new { x.PreguntaId, x.Mes, x.Turno, x.Modo });
                    table.ForeignKey(
                        name: "FK_ContadoresPregunta_Preguntas_PreguntaId",
                        column: x => x.PreguntaId,
                        principalTable: "Preguntas",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateTable(
                name: "Respuestas",
                columns: table => new
                {
                    Id = table.Column<int>(type: "INTEGER", nullable: false)
                        .Annotation("Sqlite:Autoincrement", true),
                    IntentoId = table.Column<int>(type: "INTEGER", nullable: false),
                    PreguntaId = table.Column<int>(type: "INTEGER", nullable: false),
                    CategoriaId = table.Column<int>(type: "INTEGER", nullable: false),
                    Elegida = table.Column<int>(type: "INTEGER", nullable: true),
                    Acierto = table.Column<bool>(type: "INTEGER", nullable: false),
                    Milisegundos = table.Column<int>(type: "INTEGER", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Respuestas", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Respuestas_Categorias_CategoriaId",
                        column: x => x.CategoriaId,
                        principalTable: "Categorias",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_Respuestas_Intentos_IntentoId",
                        column: x => x.IntentoId,
                        principalTable: "Intentos",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_Respuestas_Preguntas_PreguntaId",
                        column: x => x.PreguntaId,
                        principalTable: "Preguntas",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateIndex(
                name: "IX_Categorias_Nombre",
                table: "Categorias",
                column: "Nombre",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_Intentos_TrabajadorId",
                table: "Intentos",
                column: "TrabajadorId");

            migrationBuilder.CreateIndex(
                name: "IX_Preguntas_CategoriaId",
                table: "Preguntas",
                column: "CategoriaId");

            migrationBuilder.CreateIndex(
                name: "IX_Respuestas_CategoriaId",
                table: "Respuestas",
                column: "CategoriaId");

            migrationBuilder.CreateIndex(
                name: "IX_Respuestas_IntentoId_PreguntaId",
                table: "Respuestas",
                columns: new[] { "IntentoId", "PreguntaId" },
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_Respuestas_PreguntaId",
                table: "Respuestas",
                column: "PreguntaId");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "ContadoresPregunta");

            migrationBuilder.DropTable(
                name: "Respuestas");

            migrationBuilder.DropTable(
                name: "Intentos");

            migrationBuilder.DropTable(
                name: "Preguntas");

            migrationBuilder.DropTable(
                name: "Categorias");
        }
    }
}
