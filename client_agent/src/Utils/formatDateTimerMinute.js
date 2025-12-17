

function formatDateTimerMinute(timeLeft) {
    const minutes = Math.floor(timeLeft / 60000);
    const seconds = Math.floor((timeLeft % 60000) / 1000);
    return minutes < 0 ? "Время вышло" : `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`
}
export default formatDateTimerMinute;