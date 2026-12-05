
const API_BASE_URL = "http://127.0.0.1:8000";

// Common API response handler
async function handleResponse(response) {
    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.detail || data.error || "API request failed");
    }

    return data;
}

// 1. Get all tasks
export async function getTasks() {
    const response = await fetch(`${API_BASE_URL}/api/tasks/`);
    return handleResponse(response);
}

// 2. Add a task
export async function addTask(task) {
    const response = await fetch(`${API_BASE_URL}/api/tasks/`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(task),
    });

    return handleResponse(response);
}

// 3. Update a task
export async function updateTask(id, task) {
    const response = await fetch(
        `${API_BASE_URL}/api/tasks/${id}`,
        {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(task),
        }
    );

    return handleResponse(response);
}

// 4. Delete a task
export async function deleteTask(id) {
    const response = await fetch(
        `${API_BASE_URL}/api/tasks/${id}`,
        {
            method: "DELETE",
        }
    );

    return handleResponse(response);
}

// 5. Analyze task using Gemini AI
export async function analyzeTask(user_input) {
    const response = await fetch(
        `${API_BASE_URL}/api/ai/analyze`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ user_input }),
        }
    );

    return handleResponse(response);
}
