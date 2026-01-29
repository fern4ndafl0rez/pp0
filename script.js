function updateClock() {
    const now = new Date();
    const colombiaOffset = -5;
    const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
    const colombiaTime = new Date(utc + (3600000 * colombiaOffset));
    
    let hours = colombiaTime.getHours();
    const minutes = colombiaTime.getMinutes();
    const dayIndex = colombiaTime.getDay();
    
    const days = ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'];
    const day = days[dayIndex];
    
    const period = hours >= 12 ? 'PM' : 'AM';
    
    if (hours === 0) {
        hours = 12;
    } else if (hours > 12) {
        hours = hours - 12;
    }
    
    const hoursStr = hours.toString().padStart(2, '0');
    const minutesStr = minutes.toString().padStart(2, '0');
    
    document.getElementById('hours').textContent = hoursStr;
    document.getElementById('minutes').textContent = minutesStr;
    document.getElementById('period').textContent = period;
    document.getElementById('day').textContent = day;
}

updateClock();
setInterval(updateClock, 1000);
