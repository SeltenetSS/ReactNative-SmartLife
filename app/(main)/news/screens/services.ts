// app/(main)/news/services.ts
export interface Article {
  title: string;
  description: string;
  content: string;
  url: string;
  image: string;
  publishedAt: string;
  source: { name: string };
}

const API_KEY = "ace65743a69914cb23e801867a07271d"; // burda öz tokenini yaz
const ENDPOINT = "https://gnews.io/api/v4/top-headlines";

export async function fetchNews(): Promise<Article[]> {
  try {
    const url = `${ENDPOINT}?lang=en&max=10&token=${API_KEY}`;
    console.log("Fetching:", url);

    const response = await fetch(url);
    const result = await response.json();
    console.log("API Response:", result);

    if (result.errors) {
      console.warn("API Error:", result.errors);
      return [];
    }

    return result.articles || [];
  } catch (error) {
    console.error("Fetch Error:", error);
    return [];
  }
}
