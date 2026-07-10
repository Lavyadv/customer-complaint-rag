import {
  FileText,
  Clock3,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

import StatCard from "./StatCard";

export default function StatsGrid() {
  return (
    <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      <StatCard
        title="Total Complaints"
        value="248"
        icon={FileText}
      />

      <StatCard
        title="Pending"
        value="18"
        icon={Clock3}
        color="text-orange-500"
      />

      <StatCard
        title="Resolved"
        value="230"
        icon={CheckCircle2}
        color="text-emerald-500"
      />

      <StatCard
        title="AI Accuracy"
        value="98.7%"
        icon={Sparkles}
        color="text-violet-600"
      />
    </section>
  );
}