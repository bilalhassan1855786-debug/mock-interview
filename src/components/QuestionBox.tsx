type Props = {
  question: string;
  onNext: () => void;
};

export default function QuestionBox({
  question,
  onNext,
}: Props) {
  return (
    <div className="max-w-3xl mx-auto bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">
      <h2 className="text-3xl font-bold mb-6">
        {question}
      </h2>

      <textarea
        placeholder="Type your answer here..."
        className="w-full h-40 bg-black/30 border border-white/10 rounded-2xl p-4 outline-none"
      />

      <button
        onClick={onNext}
        className="mt-6 bg-cyan-400 text-black px-6 py-3 rounded-full font-bold hover:scale-105 transition"
      >
        Next Question →
      </button>
    </div>
  );
}