"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import QuestionBox from "@/components/QuestionBox";
import { questions } from "@/lib/questions";
import { useRouter } from "next/navigation";

export default function InterviewPage() {
  const [index, setIndex] = useState(0);

  const router = useRouter();

  const current = questions[index];

  const handleNext = () => {
    if (index + 1 < questions.length) {
      setIndex(index + 1);
    } else {
      router.push("/result");
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="py-20 px-6">
        <QuestionBox
          question={current.question}
          onNext={handleNext}
        />
      </div>
    </div>
  );
}