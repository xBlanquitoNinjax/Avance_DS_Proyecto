import { useEffect, useState } from 'react';
import { listarPlatos } from '../../api/platoApi.js';
import PlatoCard from '../../components/PlatoCard.jsx';
import { useNavigate } from 'react-router-dom';
import { RUTAS } from '../../routes/routes.jsx';

function MenuDelivery() {
    const [platos, setPlatos] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        listarPlatos().then(setPlatos);
    }, []);

    return (
        <div>
            <div
                style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '1.2rem'
                }}
            >
                <h2>Menú Delivery</h2>
                <button
                    className="btn btn-primary"
                    onClick={() => navigate(RUTAS.CARRITO_DELIVERY)}
                >
                    Ver carrito
                </button>
            </div>

            <div className="grid grid-2">
                {platos.map(p => (
                    <PlatoCard key={p.id} plato={p} />
                ))}
            </div>
        </div>
    );
}

export default MenuDelivery;
