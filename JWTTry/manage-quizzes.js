document.addEventListener('DOMContentLoaded', async () => {
    const token = localStorage.getItem('token');
    if (!token || localStorage.getItem('role') !== 'ADMIN') {
        window.location.href = 'login.html';
        return;
    }

    const quizListContainer = document.getElementById('quiz-list');
    const loadingMessage = document.getElementById('loading-message');

    try {
        const response = await fetch('https://ai-enabled-quiz-system-production.up.railway.app/admin/allquiz', {
            method: 'GET',
            headers: { 'Authorization': `Bearer ${token}` }
        });

        if (!response.ok) throw new Error(`Server error: ${response.status}`);

        const subjects = await response.json();
        loadingMessage.style.display = 'none';

        if (subjects.length > 0) {
            subjects.forEach(subject => {
                const card = document.createElement('div');
                card.className = 'quiz-subject-card';
                card.innerHTML = `
                    <div class="subject-info" onclick="viewQuiz('${subject}')">
                        ${subject}
                    </div>
                    <div class="card-actions">
                        <button class="edit-btn" onclick="editQuiz('${subject}')">Edit</button>
                        <button class="delete-btn" onclick="deleteQuiz('${subject}')">Delete</button>
                    </div>
                `;
                quizListContainer.appendChild(card);
            });
        } else {
            loadingMessage.textContent = 'No quizzes found. Create one!';
        }

    } catch (error) {
        console.error('Failed to fetch quizzes:', error);
        loadingMessage.textContent = 'Failed to load quizzes.';
    }
});

function viewQuiz(subject) {
    window.location.href = `view-quiz.html?subject=${encodeURIComponent(subject)}`;
}

function editQuiz(subject) {
    // Redirects to a page where you can modify existing questions
    window.location.href = `edit-quiz.html?subject=${encodeURIComponent(subject)}`;
}

async function deleteQuiz(subject) {
    if (!confirm(`Are you sure you want to delete the entire "${subject}" quiz?`)) return;

    const token = localStorage.getItem('token');
    try {
        const response = await fetch(`https://ai-enabled-quiz-system-production.up.railway.app/admin/quiz/${subject}`, {
            method: 'DELETE',
            headers: { 'Authorization': `Bearer ${token}` }
        });

        if (response.ok) {
            alert("Quiz deleted successfully");
            location.reload();
        } else {
            alert("Failed to delete quiz");
        }
    } catch (error) {
        console.error("Delete error:", error);
    }
}