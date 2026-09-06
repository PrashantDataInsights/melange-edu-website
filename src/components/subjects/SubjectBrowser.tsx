"use client";

import { Search } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { subjects } from "@/src/data/subjects";

export function SubjectBrowser() {
  const [query, setQuery] = useState("");
  const visibleSubjects = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return subjects;

    return subjects.filter((subject) =>
      [subject.name, subject.summary, ...subject.support]
        .join(" ")
        .toLowerCase()
        .includes(normalized)
    );
  }, [query]);

  return (
    <div className="subject-browser">
      <label className="search-field">
        <Search aria-hidden="true" size={18} />
        <span className="sr-only">Search subjects</span>
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search by discipline, method, or support type"
        />
      </label>
      <div className="subject-grid">
        {visibleSubjects.map((subject) => (
          <Link className="subject-card" href={`/subjects/${subject.slug}`} key={subject.slug}>
            <span>{subject.name}</span>
            <p>{subject.summary}</p>
            <small>{subject.support.join(" / ")}</small>
          </Link>
        ))}
      </div>
      {visibleSubjects.length === 0 ? (
        <p className="empty-state">No subject matched that search. Try a broader term.</p>
      ) : null}
    </div>
  );
}
