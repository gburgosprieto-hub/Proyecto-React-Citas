import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { getCenters, createCenter } from '../services/centerService.js';

function Centers() {
    const [centers, setCenters] = useState([]);
    const { register, handleSubmit, reset } = useForm();
    const token = sessionStorage.getItem('token');

    useEffect(() => {
        async function loadCenters() {
            try {
                const data = await getCenters(token);
                setCenters(data);
            } catch {
                toast.error('Error al cargar los centros');
            }
        }

        loadCenters();
    }, [token]);

    async function onSubmit(data) {
        try {
            const response = await createCenter(data, token);

            toast.success(response.msg);
            reset();

        } catch (error) {
            toast.error(error.response?.data?.error || 'Error al crear el centro');
            return;
        }

        try {
            const updatedCenters = await getCenters(token);
            setCenters(updatedCenters);
        } catch {
            toast.error('Centro creado, pero no se ha podido actualizar el listado');
        }
    }

    return (
        <section>
            <h2>Centros de salud</h2>

            <div className="centers-list">
                {centers.map(center => (
                    <div className="center-card" key={center.name}>
                        <h3>{center.name}</h3>
                        <p>{center.address}</p>

                        {center.phone && (
                            <p>Telefono: {center.phone}</p>
                        )}
                    </div>
                ))}
            </div>

            <h2>Crear centro de salud</h2>

            <form onSubmit={handleSubmit(onSubmit)}>

                <label htmlFor="name">Nombre del centro</label>
                <input id="name" type="text"
                    {...register('name', { required: true })} />

                <label htmlFor="address">Direccion</label>
                <input id="address" type="text"
                    {...register('address', { required: true })} />

                <label htmlFor="phone">Telefono</label>
                <input id="phone" type="tel"
                    {...register('phone', { required: true })} />

                <button type="submit">Crear centro</button>

            </form>
        </section>
    );
}

export default Centers;