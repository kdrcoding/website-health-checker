interface ScoreBadgeProps {
  score: number;
}

function scoreClass(score: number): string {
  if (score >= 85) return "bg-green-100 text-green-800 border-green-200";
  if (score >= 60) return "bg-amber-100 text-amber-800 border-amber-200";
  return "bg-red-100 text-red-800 border-red-200";
}

export default function ScoreBadge({ score }: ScoreBadgeProps) {
  return (
    <div className={`inline-flex items-center rounded-full border px-4 py-2 text-sm font-semibold ${scoreClass(score)}`}>
      Overall Score: {score}/100
    </div>
  );
}
