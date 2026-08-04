function updateCalendar() {
    const today = new Date();

    const monthNames = [
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December"
    ];

    document.getElementById("day").textContent = today.getDate();
    document.getElementById("month").textContent =
        monthNames[today.getMonth()];
}

updateCalendar();
setInterval(updateCalendar, 60000);