import TitleSlide from "@/components/scenes/TitleSlide";
import CubeTransition from "@/components/scenes/CubeTransition";
import FlyAshGGBS from "@/components/scenes/FlyAshGGBS";

import BiocharEntry from "@/components/scenes/BiocharEntry";
import CementMortarConcrete from "@/components/scenes/CementMortarConcrete";
import FutureVision from "@/components/scenes/FutureVision";
import TransitionSlide from "@/components/scenes/TransitionSlide";
import QuizSection from "@/components/scenes/QuizSection";
import Summary from "@/components/scenes/Summary";

import ScrollProgress from "@/components/ScrollProgress";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <main className="relative bg-gray-50 text-gray-800 mt-20">
        <TitleSlide />
        <CubeTransition />
        <FlyAshGGBS />

        <BiocharEntry />
        <CementMortarConcrete />
        <FutureVision />
        <TransitionSlide />
        <QuizSection />
        <Summary />
      </main>
    </>
  );
}
