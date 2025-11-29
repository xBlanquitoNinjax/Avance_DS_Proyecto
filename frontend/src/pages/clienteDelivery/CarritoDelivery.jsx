import { useCarrito } from '../../hooks/useCarrito.js';
import { useNavigate } from 'react-router-dom';
import { RUTAS } from '../../routes/routes.jsx';

function CarritoDelivery() {
    const { items, total, actualizarCantidad, eliminarItem, vaciarCarrito } =
        useCarrito();
    const navigate = useNavigate();

    return (
        <div className="card">
            <h2>Carrito Delivery</h2>

            {items.length === 0 ? (
                <p className="mt-2" style={{ color: '#a0a3b1' }}>
                    Aún no has agregado platos. Ve al menú para comenzar.
                </p>
            ) : (
                <>
                    <ul style={{ listStyle: 'none', padding: 0, marginTop: '1rem' }}>
                        {items.map(item => (
                            <li
                                key={item.id}
                                style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    marginBottom: '0.6rem'
                                }}
                            >
                                <div>
                                    <strong>{item.nombre}</strong>
                                    <div
                                        style={{ fontSize: '0.8rem', color: '#a0a3b1', marginTop: 2 }}
                                    >
                                        S/ {item.precio.toFixed(2)}
                                    </div>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                    <input
                                        type="number"
                                        min={1}
                                        value={item.cantidad}
                                        onChange={e =>
                                            actualizarCantidad(item.id, Number(e.target.value))
                                        }
                                        style={{ width: 60 }}
                                        className="input"
                                    />
                                    <button
                                        className="btn btn-outline"
                                        onClick={() => eliminarItem(item.id)}
                                    >
                                        X
                                    </button>
                                </div>
                            </li>
                        ))}
                    </ul>

                    <div
                        style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            marginTop: '1rem'
                        }}
                    >
                        <span>Total:</span>
                        <strong>S/ {total.toFixed(2)}</strong>
                    </div>

                    <div
                        className="mt-3"
                        style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}
                    >
                        <button
                            className="btn btn-outline"
                            onClick={() => {
                                vaciarCarrito();
                            }}
                        >
                            Vaciar
                        </button>
                        <button
                            className="btn btn-primary"
                            onClick={() => navigate(RUTAS.PAGO_DELIVERY)}
                        >
                            Ir a pago
                        </button>
                    </div>
                </>
            )}
        </div>
    );
}

export default CarritoDelivery;
