import { useState } from "react";

export default function App() {
  const [htmlInput, setHtmlInput] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const extractLinks = (htmlString) => {
    const parser = new DOMParser();
    const doc = parser.parseFromString(htmlString, "text/html");
    const anchors = Array.from(doc.querySelectorAll("a"));
    const urls = anchors
      .map((a) => a.getAttribute("href"))
      .filter((href) => href && href.startsWith("http"));
    return urls;
  };

  const checkLinks = async (urls) => {
    const checks = urls.map(async (url) => {
      try {
        const response = await fetch(url, { method: "HEAD" });
        return {
          url: url,
          status: response.status,
          ok: response.ok,
        };
      } catch (error) {
        return {
          url: url,
          status: "Network Error",
          ok: false,
        };
      }
    });

    return Promise.allSettled(checks);
  };

  const handleCheckLinks = async () => {
    setLoading(true);
    setResults([]);
    const urls = extractLinks(htmlInput);

    if (urls.length === 0) {
      setResults([]);
      setLoading(false);
      return;
    }

    const linkResults = await checkLinks(urls);
    setResults(linkResults);
    setLoading(false);
  };

  return (
    <div>
      <h1>HTML Link Checker</h1>

      <textarea
        placeholder="Paste your HTML here..."
        value={htmlInput}
        onChange={(e) => setHtmlInput(e.target.value)}
      ></textarea>

      <button onClick={handleCheckLinks} disabled={loading}>
        {loading ? "Checking..." : "Check Links"}
      </button>

      {results.length > 0 && (
        <div>
          <h2>Results ({results.length})</h2>
          <ul>
            {results.map((res, idx) => {
              console.log(res);
              return (
                <li key={idx}>
                  {res.value.url}— <span>{res.value.status}</span>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}
