const API_URL = "http://localhost:5000/api/prompts";

// Fetch all prompts
export const fetchPrompts = async () => {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error("Failed to fetch prompts");
    return res.json();
};

// Fetch single prompt by ID
export const fetchPromptById = async (id) => {
    const res = await fetch(`${API_URL}/${id}`);
    if (!res.ok) throw new Error("Prompt not found");
    return res.json();
};
