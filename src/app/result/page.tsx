import Navbar from "@/components/Navbar";
import ScoreCard from "@/components/ScoreCard";

export default function ResultPage() {
  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="py-24 px-6">
        <ScoreCard />
      </div>
    </div>
  );
}