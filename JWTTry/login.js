document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const errorDiv = document.getElementById('errorMessage');
    
    try {
        const response = await fetch('https://ai-enabled-quiz-system-production.up.railway.app/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ username, password })
        });
        
        if (response.ok) {
            const data = await response.json();
            localStorage.setItem( 'token',data.token);
            localStorage.setItem('role', data.role);
            localStorage.setItem('username', data.username);
            
            if (data.role === 'ADMIN' || data.role === 'USER') {
                window.location.href = 'dashboard.html';
            }

        } else {
            const errorText = await response.text();
            errorDiv.textContent = errorText;
            errorDiv.style.display = 'block';
        }
    } catch (error) {
        errorDiv.textContent = 'Connection error. Please try again.';
        errorDiv.style.display = 'block';
    }
});

// Check if already logged in
if (localStorage.getItem('token')) {
    const role = localStorage.getItem('role');
    if (role === 'ADMIN') {
        window.location.href = 'dashboard.html';
    } else {
        window.location.href = 'dashboard.html';
    }
}