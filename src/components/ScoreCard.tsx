export default function ScoreCard() {
  return (
    <div className="max-w-xl mx-auto bg-white/5 border border-white/10 rounded-3xl p-10 text-center backdrop-blur-xl">
      <h1 className="text-5xl font-extrabold">
        🎉 Interview Complete
      </h1>

      <p className="text-gray-400 mt-4 text-lg">
        AI evaluated your interview performance.
      </p>

      <div className="mt-8 text-7xl font-bold text-cyan-400">
        92%
      </div>

      <p className="mt-4 text-green-400 font-semibold">
        Excellent Communication & Technical Skills
      </p>
    </div>
  );
}