import { useEffect, useState } from 'react';
import { listarMesas } from '../../api/mesaApi.js';

function GestionMesas() {
    const [mesas, setMesas] = useState([]);

    useEffect(() => {
        listarMesas().then(setMesas);
    }, []);

    return (
        <div className="card">
            <h2>Gestión de mesas (demo)</h2>
            <table className="table mt-3">
                <thead>
                <tr>
                    <th>ID</th>
                    <th>Número</th>
                    <th>Capacidad</th>
                    <th>Estado</th>
                </tr>
                </thead>
                <tbody>
                {mesas.map(m => (
                    <tr key={m.id}>
                        <td>{m.id}</td>
                        <td>{m.numero}</td>
                        <td>{m.capacidad}</td>
                        <td>{m.estado}</td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
}

export default GestionMesas;
