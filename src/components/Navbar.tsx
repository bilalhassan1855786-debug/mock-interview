export default function Navbar() {
  return (
    <div className="flex items-center justify-between px-8 py-5 border-b border-white/10 backdrop-blur-xl">
      <h1 className="text-2xl font-bold tracking-wide">
        🎤 AI Interview
      </h1>

      <button className="bg-white text-black px-5 py-2 rounded-full font-semibold hover:scale-105 transition">
        Get Started
      </button>
    </div>
  );
}