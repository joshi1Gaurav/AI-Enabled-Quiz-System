
document.getElementById('registerForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const messageDiv = document.getElementById('message');

    try {
        const response = await fetch('https://ai-enabled-quiz-system-production.up.railway.app/auth/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ userName: username, password: password, role: 'USER' })
        });

        const result = await response.text();
        if (response.ok) {
            alert("Registration successful! Please login.");
            window.location.href = 'login.html';
        } else {
            messageDiv.textContent = result;
            messageDiv.style.display = 'block';
            messageDiv.style.backgroundColor = 'rgba(255, 0, 0, 0.15)';
        }
    } catch (error) {
        messageDiv.textContent = "Connection error. Please try again.";
        messageDiv.style.display = 'block';
    }
});