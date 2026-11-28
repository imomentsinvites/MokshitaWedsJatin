export function openGoogleCalendar() {
  const title = encodeURIComponent("Wedding of Mokshita & Jatin");
  const dates = "20270124T033000Z/20270124T183000Z";
  const details = encodeURIComponent("Wedding celebrations of Mokshita Chhabra & Jatin Kapoor.");
  window.open(`https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${dates}&details=${details}`, "_blank", "noopener,noreferrer");
}

export function downloadIcsFile() {
  const icsData = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Mokshita & Jatin Wedding//EN", "CALSCALE:GREGORIAN", "BEGIN:VEVENT",
    "UID:wedding-mokshita-jatin-20270124@wedding.com", "DTSTAMP:20261128T000000Z", "DTSTART:20270124T033000Z", "DTEND:20270124T183000Z",
    "SUMMARY:Wedding of Mokshita & Jatin", "DESCRIPTION:Wedding celebrations of Mokshita Chhabra & Jatin Kapoor.", "STATUS:CONFIRMED", "END:VEVENT", "END:VCALENDAR"
  ].join("\r\n");
  const blob = new Blob([icsData], { type: "text/calendar;charset=utf-8" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "Mokshita_Jatin_Wedding.ics";
  document.body.appendChild(link); link.click(); document.body.removeChild(link);
}
