import { Link } from 'react-router-dom';

function Header({ token, onLogout }) {
    return (
        <header>
            <h1>Clinica Medica</h1>

            <nav>
                {token ? (
                    <>
                        <Link to="/profile">Mi perfil</Link>
                        <Link to="/centers">Centros</Link>
                        <Link to="/appointments">Todas las citas</Link>
                        <Link to="/my-appointments">Mis citas</Link>

                        <button onClick={onLogout}>
                            Cerrar sesion
                        </button>
                    </>
                ) : (
                    <>
                        <Link to="/login">Iniciar sesion</Link>
                        <Link to="/register">Registro</Link>
                    </>
                )}
            </nav>
        </header>
    );
}

export default Header;