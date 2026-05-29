const quoteText = document.getElementById("quote-text");
const quoteAuthor = document.getElementById("quote-author");
const button = document.getElementById("new-quote");

async function getQuote() {
    const url = "https://api.quotable.io/random";
    try {
        const response = await fetch(url);
        const data = await response.json();

        quoteText.innerText = `"${data.content}"`;
        quoteAuthor.innerText = `-${data.author}`;
} catch (error) {
    quoteText.innerText = "Ooops! Something went wrong.";
    console.error("Error fetching quote:", error);
}
}

window.addEventListener('load', getQuote);
button.addEventListener('click', getQuote);