import { useEffect, useState } from "react";
import { fetchQuotes } from "./api";
import type { Quote } from "./types";

function App() {
    const [quotes, setQuotes] = useState<Quote[]>([]);
    const [currentQuote, setCurrentQuote] = useState<Quote | null>(null);

    useEffect(() => {
        async function loadQuotes() {
            const data = await fetchQuotes();
            setQuotes(data);

            const random = data[Math.floor(Math.random() * data.length)];
            setCurrentQuote(random);
        }

        loadQuotes();
    }, []);

    function nextQuote() {
        if (quotes.length === 0) return;

        const random = quotes[Math.floor(Math.random() * quotes.length)];
        setCurrentQuote(random);
    }

    return (
        <div style={{ padding: "20px", textAlign: "center" }}>
            <h1>Random Quote Viewer</h1>

            {currentQuote ? (
                <>
                    <h2>"{currentQuote.quote}"</h2>
                    <p>- {currentQuote.author}</p>
                </>
            ) : (
                <p>Loading...</p>
            )}

            <button onClick={nextQuote}>Next Quote</button>
        </div>
    );
}

export default App;