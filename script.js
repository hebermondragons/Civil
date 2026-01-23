/**
 * Invitación Sofia & Heber
 * Funcionalidad: RSVP y Countdown
 */

// 1. CONFIGURACIÓN DEL RSVP
function doPost(e) {
  // Sustituye con tu ID real entre las comillas
  var ss = SpreadsheetApp.openById("1pjqr4Dm-eINsHmz_6i3H5QnyraQ0gvRX"); 
  var sheet = ss.getSheetByName("RSPV"); // Nombre exacto de la pestaña abajo
  
  var data = JSON.parse(e.postData.contents);
  
  sheet.appendRow([
    data.nombre,
    data.invitados,
    new Date()
  ]);
  
  return ContentService.createTextOutput(JSON.stringify({ "result": "success" }))
    .setMimeType(ContentService.MimeType.JSON);
}
// 2. LÓGICA DEL COUNTDOWN (Opcional pero recomendado)
// Configura la fecha: 28 de marzo de 2026 a las 16:00
const weddingDate = new Date('March 28, 2026 16:00:00').getTime();

const updateCountdown = setInterval(() => {
    const now = new Date().getTime();
    const distance = weddingDate - now;

    // Cálculo de tiempo
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));

    // Si quieres mostrarlo en el HTML, necesitarías un elemento con id="timer"
    const timerElement = document.getElementById('timer');
    if (timerElement) {
        if (distance < 0) {
            clearInterval(updateCountdown);
            timerElement.innerHTML = "¡Hoy es el gran día!";
        } else {
            timerElement.innerHTML = `${days}d ${hours}h ${minutes}m`;
        }
    }
}, 1000);
