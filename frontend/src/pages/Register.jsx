import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { register as registerUser } from '../services/authService.js';

function Register() {
    const { register, handleSubmit } = useForm();
    const navigate = useNavigate();

    async function onSubmit(data) {
        const parts = data.date.split('-');
        data.date = `${parts[2]}/${parts[1]}/${parts[0]}`;

        try {
            const response = await registerUser(data);
            toast.success(response.msg);
            navigate('/login');
        } catch (error) {
            toast.error(error.response?.data?.error || 'Error al registrar el usuario');
        }
    }

    return (
        <section>
            <h2>Registro de usuario</h2>

            <form onSubmit={handleSubmit(onSubmit)}>

                <label htmlFor="name">Nombre</label>
                <input id="name" type="text"
                    {...register('name', { required: true })} />

                <label htmlFor="lastname">Apellidos</label>
                <input id="lastname" type="text"
                    {...register('lastname', { required: true })} />

                <label htmlFor="username">Nombre de usuario</label>
                <input id="username" type="text"
                    {...register('username', { required: true })} />

                <label htmlFor="email">Correo electronico</label>
                <input id="email" type="email"
                    {...register('email', { required: true })} />

                <label htmlFor="phone">Telefono</label>
                <input id="phone" type="tel"
                    {...register('phone', { required: true })} />

                <label htmlFor="date">Fecha de nacimiento</label>
                <input id="date" type="date"
                    {...register('date', { required: true })} />

                <label htmlFor="password">Contraseña</label>
                <input id="password" type="password"
                    {...register('password', { required: true })} />

                <button type="submit">Registrarse</button>

            </form>
        </section>
    );
}

export default Register;