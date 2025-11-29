import mesaIcon from '../assets/icons/mesa.svg';

function MesaCard({ mesa, onClick }) {
    return (
        <button
            onClick={onClick}
            className="card"
            style={{
                width: '100%',
                textAlign: 'left',
                cursor: 'pointer',
                background:
                    mesa.estado === 'DISPONIBLE'
                        ? 'linear-gradient(145deg,#151b2a,#0c101b)'
                        : '#151622',
                opacity: mesa.estado === 'DISPONIBLE' ? 1 : 0.5
            }}
            disabled={mesa.estado !== 'DISPONIBLE'}
        >
            <div style={{ display: 'flex', gap: '0.9rem', alignItems: 'center' }}>
                <img src={mesaIcon} alt="" style={{ width: 32, height: 32 }} />
                <div>
                    <div style={{ fontWeight: 600 }}>Mesa {mesa.numero}</div>
                    <div style={{ fontSize: '0.8rem', color: '#a0a3b1' }}>
                        Capacidad: {mesa.capacidad} personas
                    </div>
                    <div style={{ fontSize: '0.8rem', color: '#ffb36b', marginTop: 4 }}>
                        {mesa.estado}
                    </div>
                </div>
            </div>
        </button>
    );
}

export default MesaCard;
