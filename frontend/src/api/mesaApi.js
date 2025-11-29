const MESAS = [
    { id: 1, numero: 1, capacidad: 2, estado: 'DISPONIBLE' },
    { id: 2, numero: 2, capacidad: 4, estado: 'OCUPADA' },
    { id: 3, numero: 3, capacidad: 4, estado: 'DISPONIBLE' },
    { id: 4, numero: 4, capacidad: 6, estado: 'RESERVADA' }
];

export async function listarMesas() {
    return MESAS;
}
