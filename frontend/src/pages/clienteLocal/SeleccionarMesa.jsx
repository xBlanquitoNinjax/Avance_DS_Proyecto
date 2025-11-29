import { useEffect, useState } from 'react';
import { listarMesas } from '../../api/mesaApi.js';
import MesaCard from '../../components/MesaCard.jsx';
import { useCarrito } from '../../hooks/useCarrito.js';
import { useNavigate } from 'react-router-dom';
import { RUTAS } from '../../routes/routes.jsx';

function SeleccionarMesa() {
    const [mesas, setMesas] = useState([]);
    const { setMesaSeleccionada } = useCarrito();
    const navigate = useNavigate();

    useEffect(() => {
        listarMesas().then(setMesas);
    }, []);

    const handleSelect = mesa => {
        setMesaSeleccionada(mesa);
        navigate(RUTAS.CONFIRMAR_DNI_MESA);
    };

    return (
        <div>
            <h2>Selecciona tu mesa</h2>
            <p style={{ color: '#a0a3b1', fontSize: '0.85rem' }}>
                Escoge una mesa disponible para continuar con el pedido local.
            </p>
            <div className="grid grid-2 mt-3">
                {mesas.map(m => (
                    <MesaCard key={m.id} mesa={m} onClick={() => handleSelect(m)} />
                ))}
            </div>
        </div>
    );
}

export default SeleccionarMesa;
