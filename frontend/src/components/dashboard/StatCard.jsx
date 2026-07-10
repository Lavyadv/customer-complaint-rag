import { ArrowUpRight } from "lucide-react";

export default function StatCard({
  title,
  value,
  icon: Icon,
  color = "text-indigo-600",
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-500">
            {title}
          </p>

          <h2 className="mt-2 text-3xl font-bold">
            {value}
          </h2>
        </div>

        <div className={`rounded-xl bg-slate-100 p-3 ${color}`}>
          <Icon className="h-6 w-6" />
        </div>
      </div>

      <div className="mt-5 flex items-center gap-2 text-sm text-emerald-600">
        <ArrowUpRight className="h-4 w-4" />
        +12% this month
      </div>
    </div>
  );
}