// Datos estáticos de prueba
const PLATOS = [
    {
        id: 1,
        nombre: 'Pollo a la brasa',
        descripcion: '1/4 de pollo, papas y ensalada.',
        precio: 25.9
    },
    {
        id: 2,
        nombre: 'Lomo saltado',
        descripcion: 'Clásico lomo saltado con arroz.',
        precio: 28.5
    },
    {
        id: 3,
        nombre: 'Ceviche clásico',
        descripcion: 'Pescado fresco, limón y cebolla.',
        precio: 29.9
    }
];

export async function listarPlatos() {
    return PLATOS;
}
