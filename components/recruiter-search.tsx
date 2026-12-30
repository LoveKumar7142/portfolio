"use client";
import { useState } from "react";
import { Search } from "lucide-react";
import { recruiterAnswers } from "../lib/case-studies";

export function RecruiterSearch() {
  const [query, setQuery] = useState("");
  const [submitted, setSubmitted] = useState("");
  const exact = recruiterAnswers.find(item => item.question === submitted);
  const words = submitted.toLowerCase().match(/[a-z0-9]+/g)?.filter(word => word.length > 2 && !["what","love","has","the","and","how","can","about"].includes(word)) ?? [];
  const matches = exact ? [exact] : recruiterAnswers
    .map(item => ({item, score: words.filter(word => (item.question + " " + item.keywords).toLowerCase().includes(word)).length}))
    .filter(result => result.score > 0).sort((a,b) => b.score - a.score).slice(0, 3).map(result => result.item);

  return <div className="recruiter-search">
    <form onSubmit={event => {event.preventDefault();setSubmitted(query.trim());}}>
      <label htmlFor="recruiter-query">Ask about experience, projects, or education</label>
      <div><input id="recruiter-query" value={query} onChange={event => setQuery(event.target.value)} maxLength={180}/><button className="button primary" type="submit"><Search size={16}/> Search</button></div>
    </form>
    <div className="quick-questions">{recruiterAnswers.map(item => <button type="button" key={item.question} onClick={() => {setQuery(item.question);setSubmitted(item.question);}}>{item.question}</button>)}</div>
    <div aria-live="polite">
      {submitted && (matches.length ? matches.map(item => <article key={item.question}><h3>{item.question}</h3><p>{item.answer}</p><a href={item.href}>{item.source} ↗</a></article>) : <p>No verified answer matched. Try one of the suggested questions.</p>)}
    </div>
  </div>;
}
