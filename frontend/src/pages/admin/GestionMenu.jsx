import { useEffect, useState } from 'react';
import { listarPlatos } from '../../api/platoApi.js';

function GestionMenu() {
    const [platos, setPlatos] = useState([]);

    useEffect(() => {
        listarPlatos().then(setPlatos);
    }, []);

    return (
        <div className="card">
            <h2>Gestión de menú (demo)</h2>
            <table className="table mt-3">
                <thead>
                <tr>
                    <th>ID</th>
                    <th>Nombre</th>
                    <th>Descripción</th>
                    <th>Precio (S/)</th>
                </tr>
                </thead>
                <tbody>
                {platos.map(p => (
                    <tr key={p.id}>
                        <td>{p.id}</td>
                        <td>{p.nombre}</td>
                        <td>{p.descripcion}</td>
                        <td>{p.precio.toFixed(2)}</td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
}

export default GestionMenu;
