import { useCarrito } from '../../hooks/useCarrito.js';
import { crearPedidoMock } from '../../api/pedidoApi.js';
import { registrarPagoMock } from '../../api/pagoApi.js';
import { useState } from 'react';

function PagoMesa() {
    const { items, total, mesaSeleccionada, vaciarCarrito } = useCarrito();
    const [resultado, setResultado] = useState(null);

    const handlePagar = async e => {
        e.preventDefault();
        const pedido = await crearPedidoMock({
            items,
            tipo: 'LOCAL',
            mesa: mesaSeleccionada
        });
        const pago = await registrarPagoMock({ pedidoId: pedido.id, total });
        setResultado({ pedido, pago });
        vaciarCarrito();
    };

    if (!mesaSeleccionada) {
        return (
            <div className="card">
                <h2>Pago en mesa</h2>
                <p>Primero selecciona una mesa y realiza un pedido.</p>
            </div>
        );
    }

    return (
        <div className="card">
            <h2>Pago en mesa</h2>
            <p style={{ color: '#a0a3b1', fontSize: '0.9rem' }}>
                Mesa <strong>{mesaSeleccionada.numero}</strong> – Total:{' '}
                <strong>S/ {total.toFixed(2)}</strong>
            </p>

            {!resultado ? (
                <form
                    onSubmit={handlePagar}
                    className="grid"
                    style={{ gap: '0.8rem', maxWidth: 420, marginTop: '1rem' }}
                >
                    <div>
                        <label className="label">Método de pago</label>
                        <select className="input" defaultValue="efectivo">
                            <option value="efectivo">Efectivo</option>
                            <option value="tarjeta">Tarjeta</option>
                        </select>
                    </div>
                    <button type="submit" className="btn btn-primary mt-2">
                        Confirmar pago (mock)
                    </button>
                </form>
            ) : (
                <div className="mt-3">
                    <h3>Pago registrado (demo)</h3>
                    <p style={{ color: '#a0a3b1' }}>
                        Pedido #{resultado.pedido.id} – estado:{' '}
                        <strong>{resultado.pedido.estado}</strong>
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

export default PagoMesa;
