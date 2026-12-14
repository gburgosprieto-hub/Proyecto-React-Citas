function AppointmentList({ appointments, onCancel }) {
    if (appointments.length === 0) {
        return <p>No hay citas disponibles.</p>;
    }

    return (
        <div className="appointments-list">
            {appointments.map(appointment => (
                <div
                    className="appointment-card"
                    key={`${appointment.center}-${appointment.date}-${appointment.username}`}
                >
                    <h3>{appointment.center}</h3>

                    <p><strong>Fecha:</strong> {appointment.date}</p>

                    <p><strong>Usuario:</strong> {appointment.username}</p>

                    {onCancel && (
                        <button
                            className="cancel-button"
                            onClick={() => onCancel(appointment)}
                        >
                            Cancelar cita
                        </button>
                    )}
                </div>
            ))}
        </div>
    );
}

export default AppointmentList;