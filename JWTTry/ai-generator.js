document.addEventListener('DOMContentLoaded', () => {
    const generateBtn = document.getElementById('generate-btn');
    const aiMessage = document.getElementById('ai-message');
    const previewContainer = document.getElementById('questions-preview-container');
    const token = localStorage.getItem('token');

    if (!token || localStorage.getItem('role') !== 'ADMIN') {
        window.location.href = 'login.html';
        return;
    }

    generateBtn.addEventListener('click', async () => {
        const subject = document.getElementById('ai-subject').value;
        const count = document.getElementById('ai-count').value;

        if (!subject) {
            aiMessage.textContent = "Please enter a subject first.";
            aiMessage.style.color = "#ff9b9b";
            return;
        }

        aiMessage.textContent = "AI is thinking... please wait.";
        aiMessage.style.color = "white";
        previewContainer.innerHTML = ''; // Clear previous preview

        try {
            // Updated endpoint to get JSON preview without saving to DB yet
            const response = await fetch(`https://ai-enabled-quiz-system-production.up.railway.app/admin/ai/preview?subject=${encodeURIComponent(subject)}&count=${count}`, {
                method: 'GET',
                headers: { 'Authorization': `Bearer ${token}` }
            });

            if (response.ok) {
                const questions = await response.json();
                renderPreview(questions, subject);
                aiMessage.textContent = "Preview generated! Review and edit before publishing.";
                aiMessage.style.color = "#a7dce4";
            } else {
                aiMessage.textContent = "Failed to generate preview. Check server logs.";
                aiMessage.style.color = "#ff9b9b";
            }
        } catch (error) {
            aiMessage.textContent = "Connection Error. Is the backend running?";
            aiMessage.style.color = "#ff9b9b";
            console.error(error);
        }
    });

    // File: JWTTry/ai-generator.js

// File: JWTTry/ai-generator.js

function renderPreview(questions, subject) {
    console.log("Data received from AI:", questions);
    previewContainer.innerHTML = questions.map((q, i) => `
        <div class="question-card">
            <div class="form-group">
                <label>Question ${i + 1}</label>
                <textarea class="q-text" rows="3">${q.questionText}</textarea>
            </div>
            <div class="options-grid">
                ${q.options.map((opt, oi) => {
                    const isCorrect = opt.optionText.trim() === q.correctAnswer.trim();
                    return `
                    <div class="option-group">
                        <input type="radio" name="correct-${i}" 
                            ${isCorrect ? 'checked' : ''} 
                            value="${opt.optionText}">
                        <input type="text" class="option-input opt-text" value="${opt.optionText}">
                    </div>`;
                }).join('')}
            </div>
        </div>
    `).join('');

    // Re-attach the Publish button
    const publishBtn = document.createElement('button');
    publishBtn.className = 'submit-btn';
    publishBtn.style.width = '100%';
    publishBtn.style.marginTop = '2rem';
    publishBtn.textContent = 'Publish This Quiz';
    publishBtn.onclick = () => publishFinalQuiz(subject);
    previewContainer.appendChild(publishBtn);
}

    async function publishFinalQuiz(subject) {
        const cards = document.querySelectorAll('.question-card');
        const questionsPayload = [];

        cards.forEach(card => {
            const questionText = card.querySelector('.q-text').value;
            const optionInputs = card.querySelectorAll('.opt-text');
            const radios = card.querySelectorAll('input[type="radio"]');
            
            let correctAnswer = '';
            const options = [];
            
            optionInputs.forEach((input, index) => {
                options.push({ optionText: input.value });
                if (radios[index].checked) correctAnswer = input.value;
            });

            questionsPayload.push({ questionText, options, correctAnswer });
        });

        const response = await fetch(`https://ai-enabled-quiz-system-production.up.railway.app/admin/${subject}/add`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(questionsPayload)
        });

        if (response.ok) {
            alert("Quiz published successfully!");
            window.location.href = 'manage-quizzes.html';
        }
    }
});