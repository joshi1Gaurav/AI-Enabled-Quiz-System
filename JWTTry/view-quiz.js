document.addEventListener('DOMContentLoaded', async () => {
    const token = localStorage.getItem('token');
    if (!token || localStorage.getItem('role') !== 'ADMIN') {
        window.location.href = 'login.html';
        return;
    }

    const quizTitle = document.getElementById('quiz-title');
    const detailsContainer = document.getElementById('quiz-details-container');
    const loadingMessage = document.getElementById('view-loading-message');

    // Get the subject from the URL query parameter
    const params = new URLSearchParams(window.location.search);
    const subject = params.get('subject');

    if (!subject) {
        loadingMessage.textContent = 'No quiz subject provided.';
        return;
    }

    quizTitle.textContent = `${subject} Quiz`;

    try {
        const response = await fetch(`https://ai-enabled-quiz-system-production.up.railway.app/admin/${subject}`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        if (!response.ok) {
            throw new Error(`Server responded with ${response.status}`);
        }

        const questions = await response.json();
        loadingMessage.style.display = 'none';

        if (questions.length > 0) {
            questions.forEach((question, index) => {
                const card = document.createElement('div');
                card.className = 'view-question-card';

                const optionsHtml = question.options.map(opt => `
                    <li class="view-option ${opt.optionText === question.correctAnswer ? 'correct' : ''}">
                        ${opt.optionText}
                    </li>
                `).join('');

                card.innerHTML = `
                    <h4>Q${index + 1}: ${question.questionText}</h4>
                    <ul class="view-options-list">
                        ${optionsHtml}
                    </ul>
                `;
                detailsContainer.appendChild(card);
            });
        } else {
            loadingMessage.textContent = 'This quiz has no questions.';
            loadingMessage.style.display = 'block';
        }

    } catch (error) {
        console.error('Failed to fetch quiz details:', error);
        loadingMessage.textContent = 'Failed to load quiz details.';
        loadingMessage.style.color = '#ff9b9b';
    }
});