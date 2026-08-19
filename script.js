// 1. Central State
const state = {
    posts: [],
    searchTerm: "",
};

const API_URL = "https://jsonplaceholder.typicode.com/posts";

// 2. Fetch Logic with Async/Await & Error Handling
async function fetchPosts() {
    const statusEl = document.querySelector("#status-message");

    try {
        statusEl.textContent = "Fetching posts from API...";

        const response = await fetch(API_URL);

        // Guard: Validate HTTP status code
        if (!response.ok) {
            throw new Error(`HTTP Error! Status: ${response.status}`);
        }

        // Parse JSON stream
        const data = await response.json();

        // Store in state and clear loading status
        state.posts = data;
        statusEl.textContent = "";

        render();
    } catch (error) {
        statusEl.textContent = `Failed to load posts: ${error.message}`;
        statusEl.classList.add("error");
    }
}

// 3. Render Function applying ES6+ transformations
function render() {
    const container = document.querySelector("#posts-container");
    container.innerHTML = "";

    // Functional filter based on search input
    const filteredPosts = state.posts.filter((post) =>
        post.title.toLowerCase().includes(state.searchTerm.toLowerCase())
    );

    if (filteredPosts.length === 0 && state.posts.length > 0) {
        container.innerHTML = `<p class="empty">No matching posts found.</p>`;
        return;
    }

    // ES6+ Transformation using destructuring & template literals
    filteredPosts.forEach((post) => {
        const { id, title, body, userId } = post; // Destructuring

        const card = document.createElement("article");
        card.className = "post-card";
        card.dataset.id = id;

        card.innerHTML = `
      <span class="badge">User ${userId} · Post #${id}</span>
      <h3>${title}</h3>
      <p>${body}</p>
    `;

        container.appendChild(card);
    });
}

// 4. Event Listeners
function init() {
    const searchInput = document.querySelector("#search-input");

    searchInput?.addEventListener("input", (e) => {
        state.searchTerm = e.target.value;
        render();
    });

    fetchPosts();
}

document.addEventListener("DOMContentLoaded", init);