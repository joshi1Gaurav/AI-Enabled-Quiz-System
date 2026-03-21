document.addEventListener('DOMContentLoaded', async () => {
    const token = localStorage.getItem('token');
    if (!token || localStorage.getItem('role') !== 'USER') {
        window.location.href = 'login.html';
        return;
    }

    const quizContent = document.getElementById('quiz-content');
    const quizResult = document.getElementById('quiz-result');
    const loadingMessage = document.getElementById('quiz-loading-message');
    const subjectTitle = document.getElementById('quiz-subject-title');

    const params = new URLSearchParams(window.location.search);
    const subject = params.get('subject');

    if (!subject) {
        loadingMessage.textContent = 'No quiz subject provided.';
        return;
    }

    subjectTitle.textContent = `${subject} Quiz`;
    let questions = [];
    let currentQuestionIndex = 0;
    let userAnswers = [];

    const fetchQuiz = async () => {
        try {
            const response = await fetch(`https://ai-enabled-quiz-system-production.up.railway.app/user/${subject}`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });

            if (!response.ok) throw new Error('Failed to load quiz data.');
            
            questions = await response.json();
            if (questions.length > 0) {
                loadingMessage.style.display = 'none';
                displayQuestion();
            } else {
                loadingMessage.textContent = 'This quiz has no questions.';
            }
        } catch (error) {
            console.error(error);
            loadingMessage.textContent = 'Error loading quiz.';
            loadingMessage.style.color = '#ff9b9b';
        }
    };

    const displayQuestion = () => {
        const question = questions[currentQuestionIndex];
        const optionsHtml = question.options.map((option, index) => `
            <label class="option-label">
                <input type="radio" name="option" value="${option.optionText}">
                ${option.optionText}
            </label>
        `).join('');

        quizContent.innerHTML = `
            <h3 class="question-header">Q${currentQuestionIndex + 1}: ${question.questionText}</h3>
            <div class="options-container">
                ${optionsHtml}
            </div>
            <div class="quiz-navigation">
                <button class="nav-button" id="next-btn">${currentQuestionIndex === questions.length - 1 ? 'Submit' : 'Next'}</button>
            </div>
        `;

        document.getElementById('next-btn').addEventListener('click', handleNext);
    };

    const handleNext = () => {
        const selectedOption = document.querySelector('input[name="option"]:checked');
        if (!selectedOption) {
            alert('Please select an answer.');
            return;
        }
        
        userAnswers.push({
            questionId: questions[currentQuestionIndex].id,
            submittedAnswer: selectedOption.value
        });

        currentQuestionIndex++;
        if (currentQuestionIndex < questions.length) {
            displayQuestion();
        } else {
            submitQuiz();
        }
    };

    const submitQuiz = async () => {
        loadingMessage.textContent = 'Submitting your answers...';
        loadingMessage.style.display = 'block';
        quizContent.innerHTML = '';

        try {
            const response = await fetch(`https://ai-enabled-quiz-system-production.up.railway.app/user/${subject}/submit`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ answers: userAnswers })
            });

            if (!response.ok) throw new Error('Failed to submit quiz.');

            const result = await response.json();
            displayResult(result);

        } catch (error) {
            console.error(error);
            loadingMessage.textContent = 'Error submitting quiz.';
            loadingMessage.style.color = '#ff9b9b';
        }
    };

    const displayResult = (result) => {
        loadingMessage.style.display = 'none';
        quizResult.style.display = 'block';
        quizResult.innerHTML = `
            <h3>Quiz Complete!</h3>
            <p>Here's how you did:</p>
            <p class="score">${result.score.toFixed(1)}%</p>
            <p>Correct Answers: ${result.correctAnswers} / ${result.totalQuestions}</p>
            <div class="quiz-navigation">
                 <a href="dashboard.html" class="nav-button">Back to Dashboard</a>
            </div>
        `;
    };

    fetchQuiz();
});