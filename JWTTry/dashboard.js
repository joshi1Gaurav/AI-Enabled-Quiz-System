document.addEventListener('DOMContentLoaded', () => {
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('role');
    const username = localStorage.getItem('username');

    if (!token) {
        window.location.href = 'login.html';
        return;
    }

    const dashboardTitle = document.getElementById('dashboardTitle');
    const usernameDisplay = document.getElementById('username-display');
    const roleBadge = document.getElementById('role-badge');
    const actionGrid = document.getElementById('action-grid');

    // Populate header
    if (username) usernameDisplay.textContent = username;
    if (role) roleBadge.textContent = role;

    // Define action cards for each role

const adminActions = `
    <div class="action-card" id="create-quiz-card">
        <h4>Create New Quiz</h4>
        <p>Design and publish new quizzes for users.</p>
    </div>
    <div class="action-card" id="manage-quizzes-card">
        <h4>Manage Quizzes</h4>
        <p>Edit or delete existing quizzes and view results.</p>
    </div>
    <div class="action-card" id="view-users-card">
        <h4>View All Users</h4>
        <p>See user performance and statistics.</p>
    </div>
    <div class="action-card" id="ai-quiz-card">
        <h4>AI Quiz Generator</h4>
        <p>Instantly generate quizzes using AI.</p>
    </div>
`;

// Add listener inside the if (role === 'ADMIN') block
const aiCard = document.getElementById('ai-quiz-card');
if (aiCard) {
    aiCard.addEventListener('click', () => {
        window.location.href = 'ai-generator.html';
    });
}

    // In dashboard.js

const userActions = `
    <div class="action-card" id="take-quiz-card">
        <h4>Take a Quiz</h4>
        <p>Browse and complete available quizzes.</p>
    </div>
    <div class="action-card" id="view-results-card">
        <h4>View My Results</h4>
        <p>Check your scores and review past attempts.</p>
    </div>
     <div class="action-card">
        <h4>My Profile</h4>
        <p>View and manage your account details.</p>
    </div>
`;

    // Populate dashboard based on role
    if (role === 'ADMIN') {
        dashboardTitle.textContent = 'Admin Dashboard';
        actionGrid.innerHTML = adminActions;
        
        // Add click listener for the "View All Users" card
        const viewUsersCard = document.getElementById('view-users-card');
        if (viewUsersCard) {
            viewUsersCard.addEventListener('click', () => {
                window.location.href = 'users.html';
            });
        }

        // Add click listener for the "Manage Quizzes" card
        const manageQuizzesCard = document.getElementById('manage-quizzes-card');
         if (manageQuizzesCard) {
             manageQuizzesCard.addEventListener('click', () => {
                window.location.href = 'manage-quizzes.html';
            });
}

        // Add click listener for the "Create New Quiz" card
            const createQuizCard = document.getElementById('create-quiz-card');
        if (createQuizCard) {
                createQuizCard.addEventListener('click', () => {
                 window.location.href = 'create-quiz.html';
        });
}
        const aiCard = document.getElementById('ai-quiz-card');
    if (aiCard) {
        aiCard.addEventListener('click', () => {
            window.location.href = 'ai-generator.html';
        });
    }
    } else if (role === 'USER') {
        // In dashboard.js, inside the else if (role === 'USER') block

dashboardTitle.textContent = 'User Dashboard';
actionGrid.innerHTML = userActions;

// Add click listener for the "Take a Quiz" card
const takeQuizCard = document.getElementById('take-quiz-card');
if (takeQuizCard) {
    takeQuizCard.addEventListener('click', () => {
        window.location.href = 'take-quiz.html';
    });
}

// Add click listener for the "View My Results" card
const viewResultsCard = document.getElementById('view-results-card');
if (viewResultsCard) {
    viewResultsCard.addEventListener('click', () => {
        window.location.href = 'my-results.html';
    });
}


    } else {
        dashboardTitle.textContent = 'Dashboard';
        actionGrid.innerHTML = `<p>Error: User role not recognized.</p>`;
    }

    // Logout functionality
    document.getElementById('logout-btn').addEventListener('click', () => {
        localStorage.clear();
        window.location.href = 'login.html';
    });
});
