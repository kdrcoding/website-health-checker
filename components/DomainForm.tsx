"use client";

import { FormEvent, useState } from "react";

interface DomainFormProps {
  onScan: (input: string) => Promise<void>;
  loading: boolean;
}

export default function DomainForm({ onScan, loading }: DomainFormProps) {
  const [input, setInput] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!input.trim()) {
      setError("Please enter a domain or URL.");
      return;
    }

    setError("");
    await onScan(input);
  };

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <label htmlFor="domain" className="mb-2 block text-sm font-medium text-slate-800">
        Domain or URL
      </label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          id="domain"
          name="domain"
          type="text"
          placeholder="example.com or https://example.com"
          className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none ring-0 placeholder:text-slate-400 focus:border-slate-500"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={loading}
        />
        <button
          type="submit"
          disabled={loading}
          className="rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Scanning..." : "Scan Website"}
        </button>
      </div>
      <p className="mt-3 text-xs text-slate-500">Supported input examples: kdrcoding.com, https://kdrcoding.com, www.example.com</p>
      {error ? <p className="mt-2 text-sm text-red-600">{error}</p> : null}
    </form>
  );
}
