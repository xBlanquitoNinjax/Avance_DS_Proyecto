import deliveryIcon from '../assets/icons/delivery.svg';
import { useCarrito } from '../hooks/useCarrito.js';

function PlatoCard({ plato }) {
    const { agregarItem } = useCarrito();

    const handleAdd = () => {
        agregarItem({
            id: plato.id,
            nombre: plato.nombre,
            precio: plato.precio,
            tipo: 'PLATO'
        });
    };

    return (
        <div className="card" style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', gap: '0.9rem' }}>
                <img
                    src={deliveryIcon}
                    alt=""
                    style={{
                        width: 40,
                        height: 40,
                        borderRadius: 12,
                        background: '#111521',
                        padding: 6
                    }}
                />
                <div>
                    <h3 style={{ margin: 0, fontSize: '1rem' }}>{plato.nombre}</h3>
                    <p style={{ margin: '0.25rem 0', fontSize: '0.8rem', color: '#a0a3b1' }}>
                        {plato.descripcion}
                    </p>
                </div>
            </div>
            <div
                style={{
                    marginTop: '0.8rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                }}

                <span style={{ fontWeight: 600 }}>S/ {plato.precio.toFixed(2)}</span>
                <button className="btn btn-primary" onClick={handleAdd}>
                    Agregar
                </button>
            </div>
        </div>
    );
}

export default PlatoCard;
