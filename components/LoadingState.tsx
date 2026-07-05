export default function LoadingState() {
  return (
    <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="h-5 w-5 animate-spin rounded-full border-2 border-slate-300 border-t-slate-900" />
        <p className="text-sm text-slate-700">Running DNS, SSL, HTTP, SEO, and security header checks...</p>
      </div>
    </div>
  );
}
