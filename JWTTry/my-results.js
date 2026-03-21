document.addEventListener('DOMContentLoaded', async () => {
    const token = localStorage.getItem('token');
    const currentUsername = localStorage.getItem('username');

    if (!token || !currentUsername) {
        window.location.href = 'login.html';
        return;
    }

    const resultsList = document.getElementById('results-list');
    const loadingMessage = document.getElementById('loading-message');

    try {
        // Your backend returns all users from this endpoint.
        // We will find the current user from this list.
        const response = await fetch('https://ai-enabled-quiz-system-production.up.railway.app/auth/all', {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        if (!response.ok) {
            throw new Error(`Server responded with ${response.status}`);
        }

        const allUsers = await response.json();
        
        // Find the currently logged-in user by their username
        const currentUser = allUsers.find(user => user.userName === currentUsername);

        loadingMessage.style.display = 'none';

        if (currentUser && currentUser.subjects && currentUser.subjects.length > 0) {
            // The 'subjects' array in the UserEntity holds the quiz results
            currentUser.subjects.forEach(subject => {
                const resultCard = document.createElement('div');
                resultCard.className = 'result-card';

                // The 'subjectName' and 'marks' fields hold the quiz name and score
                resultCard.innerHTML = `
                    <div class="subject-name">${subject.subjectName}</div>
                    <div class="score">${subject.marks}<span>%</span></div>
                `;
                resultsList.appendChild(resultCard);
            });
        } else {
            loadingMessage.textContent = "You haven't completed any quizzes yet.";
            loadingMessage.style.display = 'block';
        }

    } catch (error) {
        console.error('Failed to fetch results:', error);
        loadingMessage.textContent = 'Failed to load your results. Please try again later.';
        loadingMessage.style.color = '#ff9b9b';
    }
});