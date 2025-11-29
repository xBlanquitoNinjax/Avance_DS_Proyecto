function Footer() {
    return (
        <footer
            style={{
                padding: '0.9rem 1.75rem',
                borderTop: '1px solid #1c2334',
                fontSize: '0.8rem',
                color: '#85889a',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
            }}
        >
            <span>© {new Date().getFullYear()} Sistema de Restaurante UTEC</span>
            <span>Proyecto académico – Gestión de pedidos</span>
        </footer>
    );
}

export default Footer;
