export function formatDate(date) {
    const parts = date.split('-');

    return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

export function formatAppointmentDate(date, hour) {
    return `${formatDate(date)} ${hour}:00:00`;
}