// Edad en meses -> categoría (la usan los filtros del inventario)
export const categoriaEdad = (meses) => {
  if (meses < 6) return "Cachorro";
  if (meses <= 24) return "Joven";
  return "Adulto";
};

// Edad en meses -> texto legible: 3 -> "3 meses", 14 -> "1 año y 2 meses"
export const textoEdad = (meses) => {
  if (meses < 12) return `${meses} ${meses === 1 ? "mes" : "meses"}`;
  const años = Math.floor(meses / 12);
  const resto = meses % 12;
  const a = `${años} ${años === 1 ? "año" : "años"}`;
  return resto === 0 ? a : `${a} y ${resto} ${resto === 1 ? "mes" : "meses"}`;
};

// Traduce un gatito completo
export const traducirGato = (g) => ({
  id: g.id,
  nombre: g.name,
  edad: categoriaEdad(g.age),           // "Cachorro", "Joven" o "Adulto"
  edadTexto: textoEdad(g.age),          // "3 meses"
  edadMeses: g.age,
  sexo: g.sex,
  raza: g.breed || "Sin raza definida",
  color: g.color || "No indicado",
  personalidad: g.personality || "",
  descripcion: g.description || "",
  foto: g.image_url || "/gatos/1.svg",  // si no hay foto, usamos una de reserva
  estado: g.status === "ADOPTED" ? "Adoptado" : "Disponible",
  // Solo viene en los favoritos: la fecha en que se guardó
  fechaFavorito: g.saved_at ? new Date(g.saved_at).toLocaleDateString("es-CR") : null,
});