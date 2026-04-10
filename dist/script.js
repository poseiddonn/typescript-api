const app = {};
app.url = new URL("https://openlibrary.org/search.json");
app.elements = {
    form: document.querySelector(".searchForm"),
    input: document.querySelector("#search"),
    title: document.querySelector(".title"),
};
app.init = () => {
    app.formEvent();
};
app.formEvent = () => {
    const { form } = app.elements;
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        app.sBooks();
    });
};
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", app.init);
}
else {
    app.init();
}
app.sBooks = () => {
    app.url.search = new URLSearchParams({
        author: app.elements.input.value,
        limit: 10,
        fields: "title,author_name,first_publish_year,number_of_pages_median,subject,language,edition_count,first_sentence",
    });
    fetch(app.url)
        .then((res) => {
        return res.json();
    })
        .then((data) => {
        if (data.docs.length > 0) {
            clearPage();
            const books = data.docs.map((book) => ({
                title: book.title,
                author: book.author_name,
                year: book.first_publish_year,
                pages: book.number_of_pages_median,
                categories: book.subject ? book.subject.slice(0, 3).join(", ") : null,
                languages: book.language ? book.language.slice(0, 5).join(", ").toUpperCase() : null,
                editions: book.edition_count,
                description: book.first_sentence,
            }));
            books.forEach((book) => {
                const li = document.createElement("li");
                li.classList.add("book-item");
                // Header row (always visible)
                const header = document.createElement("div");
                header.classList.add("book-header");
                const titleSpan = document.createElement("span");
                titleSpan.classList.add("book-title");
                titleSpan.textContent = book.title;
                const chevron = document.createElement("span");
                chevron.classList.add("chevron");
                chevron.textContent = "›";
                header.appendChild(titleSpan);
                header.appendChild(chevron);
                // Dropdown details panel
                const details = document.createElement("div");
                details.classList.add("book-details");
                const fields = [
                    { label: "Date", value: book.year ?? "N/A" },
                    { label: "Pages", value: book.pages ?? "N/A" },
                    { label: "Category", value: book.categories ?? "N/A" },
                    { label: "Languages", value: book.languages ?? "N/A" },
                    { label: "Editions", value: book.editions ?? "N/A" },
                    { label: "Description", value: book.description ?? "N/A" },
                ];
                fields.forEach(({ label, value }) => {
                    const row = document.createElement("div");
                    row.classList.add("detail-row");
                    const labelEl = document.createElement("span");
                    labelEl.classList.add("detail-label");
                    labelEl.textContent = label;
                    const valueEl = document.createElement("span");
                    valueEl.classList.add("detail-value");
                    valueEl.textContent = String(value);
                    row.appendChild(labelEl);
                    row.appendChild(valueEl);
                    details.appendChild(row);
                });
                li.appendChild(header);
                li.appendChild(details);
                // Toggle dropdown on click
                header.addEventListener("click", () => {
                    const isOpen = li.classList.contains("open");
                    // Close all others
                    document.querySelectorAll(".book-item.open").forEach((el) => {
                        el.classList.remove("open");
                    });
                    if (!isOpen) {
                        li.classList.add("open");
                    }
                });
                app.elements.title.appendChild(li);
            });
            const hide = document.getElementById("results");
            hide?.classList.remove("hide");
            const error = document.getElementById("error");
            error?.classList.add("hide");
        }
        else {
            const error = document.getElementById("error");
            error?.classList.remove("hide");
            const hide = document.getElementById("results");
            hide?.classList.add("hide");
        }
    });
};
const clearPage = () => {
    const { title, input } = app.elements;
    title.innerHTML = "";
    input.value = "";
};
export {};
//# sourceMappingURL=script.js.map