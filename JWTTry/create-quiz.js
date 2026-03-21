document.addEventListener('DOMContentLoaded', () => {
    const token = localStorage.getItem('token');
    if (!token || localStorage.getItem('role') !== 'ADMIN') {
        window.location.href = 'login.html';
        return;
    }

    const questionsContainer = document.getElementById('questions-container');
    const addQuestionBtn = document.getElementById('add-question-btn');
    const quizForm = document.getElementById('create-quiz-form');
    const responseMessage = document.getElementById('response-message');
    let questionCount = 0;

    const addQuestion = () => {
        questionCount++;
        const questionCard = document.createElement('div');
        questionCard.className = 'question-card';
        questionCard.innerHTML = `
            <div class="form-group">
                <label for="question-${questionCount}">Question ${questionCount}</label>
                <input type="text" id="question-${questionCount}" placeholder="Enter the question text" required>
            </div>
            <div class="options-grid">
                ${[1, 2, 3, 4].map(i => `
                    <div class="option-group">
                        <input type="radio" name="correct-answer-${questionCount}" value="option-${i}" required>
                        <input type="text" class="option-input" placeholder="Option ${i}" required>
                    </div>
                `).join('')}
            </div>
        `;
        questionsContainer.appendChild(questionCard);
    };

    addQuestionBtn.addEventListener('click', addQuestion);

    quizForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        responseMessage.textContent = '';

        const subject = document.getElementById('quiz-subject').value.trim();
        if (!subject) {
            responseMessage.textContent = 'Quiz subject cannot be empty.';
            responseMessage.style.color = '#ff9b9b';
            return;
        }

        const questionsPayload = [];
        const questionCards = document.querySelectorAll('.question-card');

        for (const card of questionCards) {
            const questionText = card.querySelector('input[type="text"]').value;
            const optionInputs = card.querySelectorAll('.option-input');
            const radioButtons = card.querySelectorAll('input[type="radio"]');
            
            let correctAnswer = '';
            const options = [];
            
            for (let i = 0; i < optionInputs.length; i++) {
                const optionText = optionInputs[i].value;
                options.push({ optionText: optionText });

                if (radioButtons[i].checked) {
                    correctAnswer = optionText;
                }
            }

            if (!correctAnswer) {
                responseMessage.textContent = 'Please select a correct answer for each question.';
                responseMessage.style.color = '#ff9b9b';
                return;
            }

            questionsPayload.push({
                questionText,
                options,
                correctAnswer
            });
        }
        
        if (questionsPayload.length === 0) {
            responseMessage.textContent = 'Please add at least one question.';
            responseMessage.style.color = '#ff9b9b';
            return;
        }

        try {
            const response = await fetch(`https://ai-enabled-quiz-system-production.up.railway.app/admin/${subject}/add`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(questionsPayload)
            });

            if (response.ok) {
                const result = await response.text();
                responseMessage.textContent = `Quiz published successfully! Server says: ${result}`;
                responseMessage.style.color = '#a7dce4';
                quizForm.reset();
                questionsContainer.innerHTML = '';
                questionCount = 0;
            } else {
                throw new Error(`Server responded with ${response.status}`);
            }

        } catch (error) {
            console.error('Failed to create quiz:', error);
            responseMessage.textContent = 'Failed to create quiz. Please try again.';
            responseMessage.style.color = '#ff9b9b';
        }
    });

    // Add the first question by default
    addQuestion();
});