import type { Quote } from "./types";

export async function fetchQuotes(): Promise<Quote[]> {
    const response = await fetch("https://dummyjson.com/quotes");

    const data = await response.json();

    return data.quotes;
}