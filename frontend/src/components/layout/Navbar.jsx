import SearchBar from "@/components/common/SearchBar";
import { Bell, Moon } from "lucide-react";

export default function Navbar() {
  return (
    <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-8">
      <div>
        <h1 className="text-xl font-semibold text-slate-900">
          Dashboard
        </h1>
      </div>

      <div className="flex items-center gap-4">
        <SearchBar />

        <button className="rounded-xl p-2 hover:bg-slate-100 transition">
          <Bell className="h-5 w-5 text-slate-600" />
        </button>

        <button className="rounded-xl p-2 hover:bg-slate-100 transition">
          <Moon className="h-5 w-5 text-slate-600" />
        </button>

        <div className="flex items-center gap-3 rounded-xl border border-slate-200 px-3 py-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-600 font-semibold text-white">
            L
          </div>

          <div className="hidden lg:block">
            <p className="text-sm font-semibold">
              Lav Yadav
            </p>

            <p className="text-xs text-slate-500">
              Administrator
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}