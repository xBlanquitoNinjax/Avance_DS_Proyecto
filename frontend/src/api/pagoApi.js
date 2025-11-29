export async function registrarPagoMock({ pedidoId, total }) {
    // Siempre "aprueba" para efectos de frontend
    return {
        id: Date.now(),
        pedidoId,
        monto: total,
        estado: 'APROBADO',
        metodo: 'YAPE'
    };
}
