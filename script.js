/**
 * Invitación Sofia & Heber
 * Funcionalidad: RSVP y Countdown
 */

// 1. CONFIGURACIÓN DEL RSVP
// Sustituye esta URL por la que obtuviste al desplegar tu Google Apps Script
const SCRIPT_URL = 'URL_DE_TU_SCRIPT_AQUI';

const rsvpForm = document.getElementById('rsvp-form');
const submitBtn = document.getElementById('submit-btn');
const mensajeExito = document.getElementById('mensaje-exito');

if (rsvpForm) {
    rsvpForm.addEventListener('submit', e => {
        e.preventDefault();
        
        // Bloqueo visual del botón para evitar múltiples clics
        submitBtn.disabled = true;
        submitBtn.innerText = 'Enviando...';

        const formData = {
            nombre: document.getElementById('nombre').value,
            invitados: document.getElementById('invitados').value
        };

        // Envío de datos a Google Sheets
        fetch(SCRIPT_URL, {
            method: 'POST',
            mode: 'no-cors', // Importante para evitar problemas de CORS con Google Scripts
            cache: 'no-cache',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData)
        })
        .then(() => {
            // Manejo de éxito
            rsvpForm.style.display = 'none';
            mensajeExito.style.display = 'block';
            console.log('Datos enviados correctamente');
        })
        .catch(error => {
            // Manejo de error
            console.error('Error al enviar:', error);
            submitBtn.disabled = false;
            submitBtn.innerText = 'Error: Reintentar';
        });
    });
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
