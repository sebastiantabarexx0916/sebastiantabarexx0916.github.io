// Credenciales fijas
const VALID_USER = "ricitos";
const VALID_PASS = "1612";

// Variable para persistencia de sesión
let isLoggedIn = false;

// Guardar sesión
function saveSession() {
    localStorage.setItem('aniversario_session', 'true');
    localStorage.setItem('aniversario_user', VALID_USER);
}

// Verificar sesión guardada
function checkSavedSession() {
    const savedSession = localStorage.getItem('aniversario_session');
    if (savedSession === 'true') {
        isLoggedIn = true;
        return true;
    }
    return false;
}

// Cerrar sesión
function clearSession() {
    localStorage.removeItem('aniversario_session');
    localStorage.removeItem('aniversario_user');
    isLoggedIn = false;
}

// Función de LOGIN
function attemptLogin() {
    const username = document.getElementById('username').value.trim().toLowerCase();
    const password = document.getElementById('password').value;
    const errorDiv = document.getElementById('errorMsg');
    
    if (username === VALID_USER && password === VALID_PASS) {
        errorDiv.innerHTML = '<i class="fas fa-check-circle"></i> Bienvenida, mi amor 💛';
        errorDiv.style.color = '#2e7d32';
        saveSession();
        setTimeout(() => {
            showEnvelopeScreen();
        }, 500);
    } else {
        errorDiv.innerHTML = '<i class="fas fa-times-circle"></i> Usuario o contraseña incorrectos';
        errorDiv.style.color = '#d32f2f';
        const loginCard = document.querySelector('.login-card');
        loginCard.style.transform = 'translateX(5px)';
        setTimeout(() => loginCard.style.transform = 'translateX(-5px)', 100);
        setTimeout(() => loginCard.style.transform = 'translateX(0)', 200);
    }
}

// Mostrar pantalla del sobre
function showEnvelopeScreen() {
    document.getElementById('loginScreen').style.display = 'none';
    document.getElementById('envelopeScreen').style.display = 'flex';
    document.getElementById('mainPage').style.display = 'none';
    const envelope = document.getElementById('envelope');
    envelope.classList.remove('open');
}

// Abrir el sobre
function openEnvelope() {
    const envelope = document.getElementById('envelope');
    envelope.classList.add('open');
    setTimeout(() => {
        showMainPage();
        // IMPORTANTE: Activar el modal de imágenes DESPUÉS de mostrar la página
        activateImageModal();
    }, 600);
}

// Mostrar página principal
function showMainPage() {
    document.getElementById('envelopeScreen').style.display = 'none';
    document.getElementById('mainPage').style.display = 'block';
    startFloatingHearts();
}

// ============ FUNCIÓN PRINCIPAL PARA ABRIR IMÁGENES ============
function activateImageModal() {
    const modal = document.getElementById('imageModal');
    const modalImg = document.getElementById('modalImg');
    const closeBtn = document.querySelector('.close-modal');
    
    // Seleccionar TODAS las imágenes que pueden ampliarse
    // Incluye: fotos de la galería, foto principal, y cualquier foto con clase 'gallery-img'
    const allClickableImages = document.querySelectorAll('.gallery-img, .hero-image img, .photo-item img');
    
    console.log('Imágenes encontradas:', allClickableImages.length); // Para verificar en consola
    
    // Agregar evento de clic a cada imagen
    allClickableImages.forEach(img => {
        // Remover eventos anteriores para evitar duplicados
        img.removeEventListener('click', img.clickHandler);
        // Guardar el nuevo handler
        img.clickHandler = function(e) {
            e.stopPropagation();
            console.log('Imagen clickeada:', this.src); // Para depuración
            modalImg.src = this.src;
            modal.style.display = 'flex';
        };
        img.addEventListener('click', img.clickHandler);
    });
    
    // Cerrar modal al hacer clic en la X
    if (closeBtn) {
        closeBtn.removeEventListener('click', closeBtn.clickHandler);
        closeBtn.clickHandler = function() {
            modal.style.display = 'none';
        };
        closeBtn.addEventListener('click', closeBtn.clickHandler);
    }
    
    // Cerrar modal al hacer clic fuera de la imagen
    modal.removeEventListener('click', modal.clickHandler);
    modal.clickHandler = function(e) {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    };
    modal.addEventListener('click', modal.clickHandler);
}

// Corazones flotantes
let heartInterval;
function startFloatingHearts() {
    if (heartInterval) clearInterval(heartInterval);
    heartInterval = setInterval(() => {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.innerHTML = '<i class="fas fa-heart"></i>';
        heart.style.position = 'fixed';
        heart.style.bottom = '-20px';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.color = `hsl(${Math.random() * 20 + 340}, 70%, 65%)`;
        heart.style.fontSize = Math.random() * 20 + 12 + 'px';
        heart.style.pointerEvents = 'none';
        heart.style.zIndex = '999';
        heart.style.animation = 'floatUp 4s ease-out forwards';
        document.body.appendChild(heart);
        setTimeout(() => {
            heart.remove();
        }, 4000);
    }, 1000);
}

function stopFloatingHearts() {
    if (heartInterval) {
        clearInterval(heartInterval);
        heartInterval = null;
    }
    document.querySelectorAll('.floating-heart').forEach(h => h.remove());
}

// Estilos de animación
const styleSheet = document.createElement("style");
styleSheet.textContent = `
    @keyframes floatUp {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translateY(-100vh) rotate(20deg);
            opacity: 0;
        }
    }
    .floating-heart {
        animation: floatUp 4s ease-out forwards;
    }
`;
document.head.appendChild(styleSheet);

// Cerrar sesión
function logout() {
    clearSession();
    stopFloatingHearts();
    document.getElementById('loginScreen').style.display = 'flex';
    document.getElementById('envelopeScreen').style.display = 'none';
    document.getElementById('mainPage').style.display = 'none';
    document.getElementById('username').value = '';
    document.getElementById('password').value = '';
    document.getElementById('errorMsg').innerHTML = '';
    const envelope = document.getElementById('envelope');
    envelope.classList.remove('open');
}

// Inicialización al cargar la página
document.addEventListener('DOMContentLoaded', () => {
    // Verificar si ya había sesión guardada
    if (checkSavedSession()) {
        showEnvelopeScreen();
    } else {
        document.getElementById('loginScreen').style.display = 'flex';
        document.getElementById('envelopeScreen').style.display = 'none';
        document.getElementById('mainPage').style.display = 'none';
    }
    
    // Evento del botón login
    const loginBtn = document.getElementById('loginBtn');
    if (loginBtn) {
        loginBtn.addEventListener('click', attemptLogin);
    }
    
    // Enter para hacer login
    const passwordInput = document.getElementById('password');
    const userInput = document.getElementById('username');
    const handleEnter = (e) => {
        if (e.key === 'Enter') {
            attemptLogin();
        }
    };
    if (passwordInput) passwordInput.addEventListener('keypress', handleEnter);
    if (userInput) userInput.addEventListener('keypress', handleEnter);
    
    // Eventos del sobre
    const envelope = document.getElementById('envelope');
    const openBtn = document.getElementById('openBtn');
    if (envelope) envelope.addEventListener('click', openEnvelope);
    if (openBtn) openBtn.addEventListener('click', openEnvelope);
    
    // Evento cerrar sesión
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) logoutBtn.addEventListener('click', logout);
});