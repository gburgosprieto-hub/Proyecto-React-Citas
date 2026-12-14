import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { login } from '../services/authService.js';

function Login() {
    const { register, handleSubmit } = useForm();
    const navigate = useNavigate();

    async function onSubmit(data) {
        try {
            const response = await login(data);

            sessionStorage.setItem('token', response.access_token);

            toast.success('Sesion iniciada correctamente');
            navigate('/profile');

        } catch (error) {
            toast.error(error.response?.data?.error || 'Error al iniciar sesion');
        }
    }

    return (
        <section>
            <h2>Iniciar sesion</h2>

            <form onSubmit={handleSubmit(onSubmit)}>

                <label htmlFor="username">Nombre de usuario</label>
                <input id="username" type="text"
                    {...register('username', { required: true })} />

                <label htmlFor="password">Contraseña</label>
                <input id="password" type="password"
                    {...register('password', { required: true })} />

                <button type="submit">Iniciar sesion</button>

            </form>
        </section>
    );
}

export default Login;