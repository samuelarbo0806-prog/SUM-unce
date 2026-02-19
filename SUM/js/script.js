// View Switching Logic
function showView(viewId) {
    // Hide all views
    document.getElementById('home-view').style.display = 'none';
    document.getElementById('login-view').style.display = 'none';
    document.getElementById('register-view').style.display = 'none';

    // Show selected view
    document.getElementById(viewId).style.display = 'block';

    // Special handling for padding/flex on auth views
    if (viewId === 'home-view') {
        document.body.classList.remove('auth-body');
    } else {
        document.body.classList.add('auth-body');
    }

    // Scroll to top
    window.scrollTo(0, 0);
}

document.addEventListener("DOMContentLoaded", function () {
    // Initialize Lucide icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // Attach Event Listeners for view switching
    document.querySelectorAll('[data-view]').forEach(element => {
        element.addEventListener('click', function (e) {
            e.preventDefault();
            const view = this.getAttribute('data-view');
            showView(view);
        });
    });

    // Registration Form Validation
    const registerForm = document.getElementById("registerForm");
    if (registerForm) {
        registerForm.addEventListener("submit", function (e) {
            e.preventDefault();
            const pass = document.getElementById("password").value;
            const confirm = document.getElementById("confirmPassword").value;

            if (pass !== confirm) {
                alert("Las contraseñas no coinciden. Intenta nuevamente.");
                return;
            }

            alert("Registro exitoso ✅");
            showView('login-view');
        });
    }

    // Login Form Logic
    const loginForm = document.getElementById("loginForm");
    if (loginForm) {
        loginForm.addEventListener("submit", function (e) {
            e.preventDefault();
            alert("Inicio de sesión exitoso ✅");
            showView('home-view');
        });
    }
});
