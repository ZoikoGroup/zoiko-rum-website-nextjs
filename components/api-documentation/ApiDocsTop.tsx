"use client";

import { useState } from "react";
import ApiDocsHero from "./ApiDocsHero";
import ApiLibrarySection from "./ApiLibrarySection";

// The hero search filters the library directly below it, so both share state.
export default function ApiDocsTop() {
  const [query, setQuery] = useState("");
  return (
    <>
      <ApiDocsHero onSearch={setQuery} />
      <ApiLibrarySection query={query} onClearQuery={() => setQuery("")} />
    </>
  );
}
