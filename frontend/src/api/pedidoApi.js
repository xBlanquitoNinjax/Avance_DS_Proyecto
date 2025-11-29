let contador = 1000;

export async function crearPedidoMock({ items, tipo, mesa, usuario }) {
    contador += 1;
    return {
        id: contador,
        codigoSeguimiento: `PED-${contador}`,
        tipo,
        mesa,
        usuario,
        estado: 'EN_PREPARACION',
        items
    };
}
