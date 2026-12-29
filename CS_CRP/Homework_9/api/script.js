async function searchBooks() {
    const query = document.getElementById("searchInput").value.trim();
    const results = document.getElementById("results");

    if (!query) {
        results.innerHTML = "<p>Please enter a book name!</p>";
        return;
    }

    results.innerHTML = "<p>Searching the magical library...</p>";

    try {
        const response = await fetch(
            `https://openlibrary.org/search.json?q=${encodeURIComponent(query)}&limit=12`
        );

        if (!response.ok) {
            throw new Error("Could not reach the library.");
        }

        const data = await response.json();

        if (data.docs.length === 0) {
            results.innerHTML = "<p>No books found. Try another search!</p>";
            return;
        }

        results.innerHTML = data.docs.map(book => `
            <div class="book">
                <h2>${escapeHTML(book.title || "Unknown title")}</h2>
                <p>Author: ${escapeHTML((book.author_name || ["Unknown author"]).slice(0, 3).join(", "))}</p>
                <p>First published: ${book.first_publish_year || "Unknown"}</p>
            </div>
        `).join("");

    } catch (error) {
        results.innerHTML = "<p>The library is temporarily unavailable. Please try again later.</p>";
    }
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}
