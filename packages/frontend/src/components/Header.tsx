'use client';

export function Header() {
  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-end">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-joya-orange flex items-center justify-center text-white text-sm">
            A
          </div>
          <span className="text-sm font-medium">Client</span>
        </div>
      </div>
    </header>
  );
}
