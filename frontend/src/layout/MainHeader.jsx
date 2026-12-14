import { Link } from 'react-router-dom';

function Header() {
    return (
        <header>
            <h1>Clinica Medica</h1>

            <nav>
                <Link to="/login">Iniciar sesion</Link>
                <Link to="/register">Registro</Link>
                <Link to="/profile">Mi perfil</Link>
                <Link to="/centers">Centros</Link>
                <Link to="/appointments">Todas las citas</Link>
                <Link to="/my-appointments">Mis citas</Link>
            </nav>
        </header>
    );
}

export default Header;