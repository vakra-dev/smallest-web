"use client";

export function Header() {
  return (
    <header className="fixed left-0 right-0 z-50 border-b border-edge/50 bg-page/80 backdrop-blur-xl">
      <div className="container mx-auto px-4 h-14 flex items-center">
        <a href="/" className="flex items-center">
          <span className="text-xl font-bold text-fg tracking-tight">smallest</span>
        </a>
      </div>
    </header>
  );
}
