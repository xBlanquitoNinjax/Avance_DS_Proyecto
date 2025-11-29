import { useCarrito } from '../../hooks/useCarrito.js';
import { useNavigate } from 'react-router-dom';
import { RUTAS } from '../../routes/routes.jsx';
import { useState } from 'react';

function DNIConfirmacionMesa() {
    const { mesaSeleccionada } = useCarrito();
    const [dni, setDni] = useState('');
    const navigate = useNavigate();

    const handleContinuar = e => {
        e.preventDefault();
        if (!mesaSeleccionada) {
            alert('Primero selecciona una mesa.');
            navigate(RUTAS.HOME_LOCAL);
            return;
        }
        // Aquí podrías guardar el DNI en contexto si quieres
        navigate(RUTAS.MENU_MESA);
    };

    if (!mesaSeleccionada) {
        return (
            <div className="card">
                <h2>Confirmación de mesa</h2>
                <p>No hay mesa seleccionada. Regresa y elige una.</p>
            </div>
        );
    }

    return (
        <div className="card" style={{ maxWidth: 420 }}>
            <h2>Confirmar identidad</h2>
            <p style={{ color: '#a0a3b1', fontSize: '0.9rem' }}>
                Mesa seleccionada: <strong>{mesaSeleccionada.numero}</strong>
            </p>

            <form onSubmit={handleContinuar} className="mt-3">
                <label className="label">DNI del responsable de la mesa</label>
                <input
                    className="input"
                    value={dni}
                    onChange={e => setDni(e.target.value)}
                    required
                />
                <button className="btn btn-primary mt-3" type="submit">
                    Continuar a menú
                </button>
            </form>
        </div>
    );
}

export default DNIConfirmacionMesa;
