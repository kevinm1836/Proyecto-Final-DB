// DATOS DE PRUEBA: simulan el inventario que luego vendrá de tu Backend (Node + PostgreSQL).
// Cuando tengas la API, reemplaza este archivo por un fetch("http://localhost:3000/api/gatos").
// Las fotos están en la carpeta public/gatos/. Para usar fotos reales, guarda tus .jpg ahí
// y cambia la ruta, por ejemplo: `/gatos/${n}.jpg`
const foto = (n) => `/gatos/${n}.svg`;

export const gatos = [
  { id: 1, nombre: "Mochi",  edad: "Cachorro", sexo: "Hembra", raza: "Siamés",   color: "Crema y café",   personalidad: "Juguetona y cariñosa",   estado: "Disponible", descripcion: "Mochi ama las cobijas calientitas y ronronea apenas la cargas.", foto: foto(1) },
  { id: 2, nombre: "Canela", edad: "Joven",    sexo: "Hembra", raza: "Mestizo",  color: "Naranja",        personalidad: "Curiosa y activa",       estado: "Disponible", descripcion: "Canela explora todo y se lleva bien con niños y otros gatos.", foto: foto(2) },
  { id: 3, nombre: "Tigre",  edad: "Adulto",   sexo: "Macho",  raza: "Atigrado", color: "Gris rayado",    personalidad: "Tranquilo y sociable",   estado: "Disponible", descripcion: "Tigre es el compañero ideal para tardes de película.", foto: foto(3) },
  { id: 4, nombre: "Luna",   edad: "Cachorro", sexo: "Hembra", raza: "Angora",   color: "Blanco",         personalidad: "Dulce y tímida",         estado: "En proceso", descripcion: "Luna necesita un hogar paciente que le dé confianza.", foto: foto(4) },
  { id: 5, nombre: "Simba",  edad: "Joven",    sexo: "Macho",  raza: "Mestizo",  color: "Dorado",         personalidad: "Valiente y juguetón",    estado: "Disponible", descripcion: "Simba corre tras cualquier pelotita y duerme sobre tus pies.", foto: foto(5) },
  { id: 6, nombre: "Oreo",   edad: "Adulto",   sexo: "Macho",  raza: "Bicolor",  color: "Negro y blanco", personalidad: "Independiente y amable", estado: "Disponible", descripcion: "Oreo es elegante, silencioso y muy limpio.", foto: foto(6) },
];
