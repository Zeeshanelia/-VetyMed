export default function Hero() {
  return (
    <section className="h-[500px] bg-cover bg-center flex items-center justify-center text-white"
      style={{ backgroundImage: "url('https://images.unsplash.com/photo-1554224155-1696413565d3')" }}
    >
      <div className="bg-black/50 p-10 rounded-xl text-center">
        <h1 className="text-5xl font-bold">Innovation in Animal Health</h1>
      </div>
    </section>
  );
}