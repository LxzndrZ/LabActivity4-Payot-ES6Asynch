//Central State & Constants
const API_URL = "https://jsonplaceholder.typicode.com/posts";

const state = {
    posts: [],
    searchTerm: "",
};

// DOM Element Cache
const elements = {
    status: document.querySelector("#status-message"),
    container: document.querySelector("#posts-container"),
    search: document.querySelector("#search-input"),
};

//Fetch Logic with Async/Await, Error Handling & Response Validation
const fetchPosts = async () => {
    try {
        elements.status.textContent = "Fetching posts from API...";

        const response = await fetch(API_URL);

        // Guard clause: Validate HTTP status code
        if (!response.ok) {
            throw new Error(`HTTP Error! Status: ${response.status} (${response.statusText})`);
        }

        // Parse JSON stream
        const data = await response.json();

        // ES6 Spread Operator: Immutable state update
        state.posts = [...data];
        elements.status.textContent = "";

        render();
    } catch (error) {
        elements.status.textContent = `Failed to load posts: ${error.message}`;
        elements.status.classList.add("error");
    }
};

//Render Function applying ES6+ Functional Transforms (.filter, .map, Destructuring, Template Literals)
const render = () => {
    // Functional Filter: Case-insensitive search
    const filteredPosts = state.posts.filter(({ title }) =>
        title.toLowerCase().includes(state.searchTerm.trim().toLowerCase())
    );

    // Empty State Check
    if (filteredPosts.length === 0 && state.posts.length > 0) {
        elements.container.innerHTML = `<p class="empty">No matching posts found.</p>`;
        return;
    }

    // Functional Map + Parameter Destructuring + Template Literals
    elements.container.innerHTML = filteredPosts
        .map(
            ({ id, title, body, userId }) => `
            <article class="post-card" data-id="${id}">
                <span class="badge">User ${userId} · Post #${id}</span>
                <h3>${title}</h3>
                <p>${body}</p>
            </article>
        `
        )
        .join("");
};

//Event Handling & App Initialization
const init = () => {
    elements.search?.addEventListener("input", (e) => {
        state.searchTerm = e.target.value;
        render();
    });

    fetchPosts();
};

document.addEventListener("DOMContentLoaded", init);
