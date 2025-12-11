document.addEventListener('DOMContentLoaded', function() {
    // Login/Signup toggle
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    const switchToSignup = document.getElementById('switchToSignup');
    const switchToLogin = document.getElementById('switchToLogin');

    if (switchToSignup) {
        switchToSignup.addEventListener('click', function(e) {
            e.preventDefault();
            loginForm.style.display = 'none';
            signupForm.style.display = 'block';
            switchToSignup.parentElement.style.display = 'none';
            if (switchToLogin) switchToLogin.style.display = 'block';
        });
    }

    if (switchToLogin && switchToLogin.querySelector('a')) {
        switchToLogin.querySelector('a').addEventListener('click', function(e) {
            e.preventDefault();
            loginForm.style.display = 'block';
            signupForm.style.display = 'none';
            switchToSignup.parentElement.style.display = 'block';
            switchToLogin.style.display = 'none';
        });
    }

    // Login form submission
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;

            if (username && password) {
                alert('Login successful! Redirecting to dashboard...');
                window.location.href = 'dashboard.html';
            } else {
                alert('Please fill in all fields.');
            }
        });
    }

    // Signup form submission
    if (signupForm) {
        signupForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const fullname = document.getElementById('fullname').value;
            const email = document.getElementById('email').value;
            const newPassword = document.getElementById('newPassword').value;

            if (fullname && email && newPassword) {
                alert('Account created successfully! You can now login.');
                loginForm.style.display = 'block';
                signupForm.style.display = 'none';
                switchToSignup.parentElement.style.display = 'block';
                if (switchToLogin) switchToLogin.style.display = 'none';
                signupForm.reset();
            } else {
                alert('Please fill in all fields.');
            }
        });
    }

    // Dashboard Chart
    const chartCanvas = document.getElementById('spendingChart');
    if (chartCanvas) {
        const ctx = chartCanvas.getContext('2d');
        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                datasets: [{
                    label: 'Spending ($)',
                    data: [1200, 1900, 1500, 2200, 1800, 1600],
                    backgroundColor: [
                        '#3b82f6',
                        '#1e3a8a',
                        '#3b82f6',
                        '#1e3a8a',
                        '#3b82f6',
                        '#1e3a8a'
                    ],
                    borderColor: '#1e3a8a',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }

    // Transfer form
    const transferForm = document.querySelector('.transfer-form');
    if (transferForm) {
        transferForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const amount = transferForm.querySelector('input[type="number"]').value;
            alert(`Transfer of $${amount} initiated! (Simulation)`);
            transferForm.reset();
        });
    }

    // Update dates to current
    const dateElements = document.querySelectorAll('.transaction-date');
    const now = new Date();
    const options = { month: 'short', day: 'numeric', year: 'numeric' };
    const todayString = now.toLocaleDateString('en-US', options);

    dateElements.forEach(el => {
        if (el.textContent.includes('May 15')) {
            el.textContent = todayString;
        }
    });
});