import { Search } from "lucide-react";

export default function SearchBar() {
  return (
    <div className="relative hidden md:block w-80">
      <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

      <input
        type="text"
        placeholder="Search complaints..."
        className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-10 pr-4 text-sm outline-none transition focus:border-indigo-500 focus:bg-white"
      />
    </div>
  );
}