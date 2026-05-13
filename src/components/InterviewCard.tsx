type Props = {
  title: string;
  desc: string;
  onClick: () => void;
};

export default function InterviewCard({
  title,
  desc,
  onClick,
}: Props) {
  return (
    <div
      onClick={onClick}
      className="bg-white/5 border border-white/10 p-8 rounded-3xl backdrop-blur-xl hover:scale-105 transition cursor-pointer hover:border-cyan-400"
    >
      <h2 className="text-2xl font-bold">{title}</h2>

      <p className="text-gray-400 mt-3">{desc}</p>

      <button className="mt-6 bg-cyan-400 text-black px-5 py-2 rounded-full font-semibold">
        Start Interview
      </button>
    </div>
  );
}