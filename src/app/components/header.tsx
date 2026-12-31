import { ModeToggle } from "./toggler";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center p-5 border-b border-gray bg-black/40 backdrop-blur-md">
      <button className="">Box Office</button>

      <div className="flex items-center gap-4">
        <span>now showing</span>
        <h1>QR</h1>
        <ModeToggle />
      </div>
    </header>
  );
}
