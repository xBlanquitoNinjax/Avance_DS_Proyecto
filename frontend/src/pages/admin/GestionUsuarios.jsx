function GestionUsuarios() {
    const usuariosDemo = [
        { id: 1, nombre: 'Administrador General', email: 'admin@utec.edu.pe', rol: 'ADMIN' },
        { id: 2, nombre: 'Cliente Delivery', email: 'cliente1@gmail.com', rol: 'DELIVERY' },
        { id: 3, nombre: 'Cliente Local', email: 'cliente2@gmail.com', rol: 'LOCAL' }
    ];

    return (
        <div className="card">
            <h2>Gestión de usuarios (demo)</h2>
            <table className="table mt-3">
                <thead>
                <tr>
                    <th>ID</th>
                    <th>Nombre</th>
                    <th>Correo</th>
                    <th>Rol</th>
                </tr>
                </thead>
                <tbody>
                {usuariosDemo.map(u => (
                    <tr key={u.id}>
                        <td>{u.id}</td>
                        <td>{u.nombre}</td>
                        <td>{u.email}</td>
                        <td>{u.rol}</td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
}

export default GestionUsuarios;
