export default function Hall() {
  return (
    <section className="flex gap-10 flex-col border-b border-gray-900 w-full max-w-7xl  m-auto">
      <div className="flex gap-5 items-center">
        <h1 className="text-5xl">Now showing</h1>
        <p className="text-gray-600">20 movies</p>
        <button></button>{" "}
      </div>

      <div className="flex gap-5 mb-10">
        <button className="border border-gray p-2 rounded-2xl text-sm hover:bg-gray-900 cursor-pointer">
          All halls
        </button>
        <button className="border border-gray p-2 rounded-2xl text-sm hover:bg-gray-900 cursor-pointer">
          Hall A{" "}
        </button>
        <button className="border border-gray p-2 rounded-2xl text-sm hover:bg-gray-900 cursor-pointer">
          Hall B
        </button>
        <button className="border border-gray p-2 rounded-2xl text-sm hover:bg-gray-900 cursor-pointer">
          Hall C
        </button>
        <button className="border border-gray p-2 rounded-2xl text-sm hover:bg-gray-900 cursor-pointer">
          Hall D{" "}
        </button>
        <button className="border border-gray p-2 rounded-2xl text-sm hover:bg-gray-900 cursor-pointer">
          Hall E
        </button>
      </div>
    </section>
  );
}
