document.addEventListener('DOMContentLoaded', async () => {
    const token = localStorage.getItem('token');
    if (!token || localStorage.getItem('role') !== 'USER') {
        window.location.href = 'login.html'; // Redirect if not a logged-in user
        return;
    }

    const quizListContainer = document.getElementById('quiz-list');
    const loadingMessage = document.getElementById('loading-message');

    try {
        const response = await fetch('https://ai-enabled-quiz-system-production.up.railway.app/user/allquiz', {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        if (!response.ok) {
            throw new Error(`Server responded with ${response.status}`);
        }

        const subjects = await response.json();
        loadingMessage.style.display = 'none';

        if (subjects.length > 0) {
            subjects.forEach(subject => {
                const card = document.createElement('div');
                card.className = 'quiz-subject-card';
                card.textContent = subject;
                card.addEventListener('click', () => {
                    // Redirect to the quiz page, passing the subject
                    window.location.href = `quiz.html?subject=${encodeURIComponent(subject)}`;
                });
                quizListContainer.appendChild(card);
            });
        } else {
            loadingMessage.textContent = 'No quizzes are available right now. Check back later!';
            loadingMessage.style.display = 'block';
        }

    } catch (error) {
        console.error('Failed to fetch quizzes:', error);
        loadingMessage.textContent = 'Failed to load quizzes. Please try again later.';
        loadingMessage.style.color = '#ff9b9b';
    }
});