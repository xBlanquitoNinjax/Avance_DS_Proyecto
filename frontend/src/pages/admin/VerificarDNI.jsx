import { useState } from 'react';

function VerificarDNI() {
    const [dni, setDni] = useState('');
    const [resultado, setResultado] = useState(null);

    const handleBuscar = e => {
        e.preventDefault();
        // Demo: si termina en 8 => válido
        const esValido = dni.endsWith('8');
        setResultado(
            esValido
                ? { estado: 'Habilitado para atender', riesgo: 'Bajo' }
                : { estado: 'No registrado', riesgo: 'Desconocido' }
        );
    };

    return (
        <div className="card" style={{ maxWidth: 420 }}>
            <h2>Verificar DNI (demo)</h2>
            <form onSubmit={handleBuscar} className="mt-3 grid" style={{ gap: '0.8rem' }}>
                <div>
                    <label className="label">DNI</label>
                    <input
                        className="input"
                        value={dni}
                        onChange={e => setDni(e.target.value)}
                        required
                    />
                </div>
                <button className="btn btn-primary" type="submit">
                    Verificar
                </button>
            </form>
            {resultado && (
                <div className="mt-3" style={{ fontSize: '0.9rem', color: '#c3c6d5' }}>
                    <p>Estado: {resultado.estado}</p>
                    <p>Riesgo: {resultado.riesgo}</p>
                </div>
            )}
        </div>
    );
}

export default VerificarDNI;
