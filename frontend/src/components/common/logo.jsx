import { Bot } from "lucide-react";

export default function Logo() {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-md">
        <Bot size={22} />
      </div>

      <div>
        <h1 className="text-lg font-bold tracking-tight text-slate-900">
          Orion
        </h1>

        <p className="text-xs text-slate-500">
          Intelligence Hub
        </p>
      </div>
    </div>
  );
}