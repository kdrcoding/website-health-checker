import type { CheckItem, CheckStatus } from "@/types/scan";

interface CheckCardProps {
  item: CheckItem;
}

const statusStyles: Record<CheckStatus, string> = {
  passed: "bg-green-100 text-green-800 border-green-200",
  warning: "bg-amber-100 text-amber-800 border-amber-200",
  failed: "bg-red-100 text-red-800 border-red-200",
  info: "bg-blue-100 text-blue-800 border-blue-200"
};

export default function CheckCard({ item }: CheckCardProps) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-2 flex items-center justify-between gap-2">
        <p className="text-sm font-semibold text-slate-900">{item.label}</p>
        <span className={`rounded-full border px-2 py-0.5 text-xs font-medium capitalize ${statusStyles[item.status]}`}>
          {item.status}
        </span>
      </div>
      <p className="text-sm text-slate-600 break-all">{item.value}</p>
    </div>
  );
}
