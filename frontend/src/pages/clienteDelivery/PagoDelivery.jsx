import { useCarrito } from '../../hooks/useCarrito.js';
import { registrarPagoMock } from '../../api/pagoApi.js';
import { crearPedidoMock } from '../../api/pedidoApi.js';
import { useAuth } from '../../hooks/useAuth.js';
import { useState } from 'react';

function PagoDelivery() {
    const { items, total, vaciarCarrito } = useCarrito();
    const { usuario } = useAuth();
    const [resultado, setResultado] = useState(null);

    const handlePagar = async e => {
        e.preventDefault();
        const pedido = await crearPedidoMock({
            items,
            tipo: 'DELIVERY',
            usuario
        });
        const pago = await registrarPagoMock({
            pedidoId: pedido.id,
            total
        });
        setResultado({ pedido, pago });
        vaciarCarrito();
    };

    if (items.length === 0 && !resultado) {
        return (
            <div className="card">
                <h2>Pago Delivery</h2>
                <p style={{ color: '#a0a3b1' }}>
                    No tienes items en el carrito. Regresa al menú y agrega platos.
                </p>
            </div>
        );
    }

    return (
        <div className="card">
            <h2>Pago Delivery</h2>

            {!resultado ? (
                <>
                    <p style={{ color: '#a0a3b1', fontSize: '0.9rem' }}>
                        Total a pagar: <strong>S/ {total.toFixed(2)}</strong>
                    </p>

                    <form
                        onSubmit={handlePagar}
                        className="grid"
                        style={{ gap: '0.8rem', maxWidth: 420 }}
                    >
                        <div>
                            <label className="label">Método de pago</label>
                            <select className="input" defaultValue="yape">
                                <option value="yape">Yape / Plin</option>
                                <option value="tarjeta">Tarjeta</option>
                                <option value="efectivo">Efectivo contra entrega</option>
                            </select>
                        </div>
                        <div>
                            <label className="label">Referencia / dirección</label>
                            <input className="input" required />
                        </div>
                        <button type="submit" className="btn btn-primary mt-2">
                            Confirmar pago (mock)
                        </button>
                    </form>
                </>
            ) : (
                <div className="mt-3">
                    <h3>Pago registrado (demo)</h3>
                    <p style={{ color: '#a0a3b1' }}>
                        Pedido #{resultado.pedido.id} – estado inicial:{' '}
                        {resultado.pedido.estado}
                    </p>
                    <p style={{ color: '#a0a3b1' }}>
                        Código de seguimiento:{' '}
                        <strong>{resultado.pedido.codigoSeguimiento}</strong>
                    </p>
                    <p style={{ color: '#a0a3b1' }}>
                        Pago #{resultado.pago.id} – estado:{' '}
                        <strong>{resultado.pago.estado}</strong>
                    </p>
                </div>
            )}
        </div>
    );
}

export default PagoDelivery;
