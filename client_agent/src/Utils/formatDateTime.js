function formatDateTime(dateTimeString) {
    const date = new Date(dateTimeString);
    const localDate = new Date(date.getTime() + date.getTimezoneOffset() * 60000);

    const year = localDate.getFullYear().toString().substr(-2);
    const month = (localDate.getMonth() + 1).toString().padStart(2, '0');
    const day = localDate.getDate().toString().padStart(2, '0');
    const hours = localDate.getHours().toString().padStart(2, '0');
    const minutes = localDate.getMinutes().toString().padStart(2, '0');

    return `${day}.${month}.${year} ${hours}:${minutes}`;
}
export default formatDateTime