"use client";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import InterviewCard from "@/components/InterviewCard";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  return (
    <div className="min-h-screen">
      <Navbar />

      <Hero />

      <div className="grid md:grid-cols-3 gap-6 px-10 pb-20">
        <InterviewCard
          title="Frontend Interview"
          desc="React, Next.js, TypeScript questions"
          onClick={() => router.push("/interview")}
        />

        <InterviewCard
          title="Backend Interview"
          desc="Node.js, APIs, databases & auth"
          onClick={() => router.push("/interview")}
        />

        <InterviewCard
          title="AI Engineer Interview"
          desc="Machine learning & AI concepts"
          onClick={() => router.push("/interview")}
        />
      </div>
    </div>
  );
}