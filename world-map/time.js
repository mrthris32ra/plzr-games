function updateClockAndCalendar() {
  const time = new Date();

  const options = { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' };
  document.getElementById('calendar').textContent = time.toLocaleDateString(undefined, options);

  const hours = String(time.getHours()).padStart(2, '0');
  const minutes = String(time.getMinutes()).padStart(2, '0');
  const seconds = String(time.getSeconds()).padStart(2, '0');

  document.getElementById('clock').textContent = `Estimated Time: ${hours}:${minutes}:${seconds}`;
}


updateClockAndCalendar();
setInterval(updateClockAndCalendar, 500);
