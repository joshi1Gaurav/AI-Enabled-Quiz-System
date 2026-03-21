document.addEventListener('DOMContentLoaded', async () => {
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('role');

    // Security check: ensure user is an admin and logged in
    if (!token || role !== 'ADMIN') {
        // Redirect to login if not an authorized admin
        window.location.href = 'login.html';
        return;
    }

    const tableBody = document.getElementById('user-table-body');
    const loadingMessage = document.getElementById('loading-message');

    try {
        const response = await fetch('https://ai-enabled-quiz-system-production.up.railway.app/admin/all', {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        if (!response.ok) {
            throw new Error(`Error: ${response.status} - ${response.statusText}`);
        }

        const users = await response.json();
        
        // The backend service already filters for 'USER' role, but this is an extra safeguard.
        const regularUsers = users.filter(user => user.role === 'USER');

        // Clear the table body
        tableBody.innerHTML = ''; 

        if (regularUsers.length > 0) {
            regularUsers.forEach(user => {
                const row = document.createElement('tr');
                
                // Create a list of subjects and marks for the user
                let subjectsHtml = '<ul>';
                if (user.subjects && user.subjects.length > 0) {
                    user.subjects.forEach(subject => {
                        // Using subject.subjectName because of the @JsonProperty annotation in the Subject entity
                        subjectsHtml += `<li>${subject.subjectName}: ${subject.marks}</li>`;
                    });
                } else {
                    subjectsHtml += '<li>No subjects assigned</li>';
                }
                subjectsHtml += '</ul>';

                row.innerHTML = `
                    <td>${user.userName}</td>
                    <td>${user.role}</td>
                    <td>${subjectsHtml}</td>
                `;
                tableBody.appendChild(row);
            });
            loadingMessage.style.display = 'none'; // Hide loading message
        } else {
            loadingMessage.textContent = 'No users found.';
        }

    } catch (error) {
        console.error('Failed to fetch users:', error);
        loadingMessage.textContent = 'Failed to load user data. Please try again later.';
    }
});