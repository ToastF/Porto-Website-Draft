import Image from "next/image";
import HomeSection from "@/components/home";
import Navbar from "@/components/navbar";
import SkillSection from "@/components/skillsection";
import ProjectSection from "@/components/projectsection";

export default function Home() {
  return (
    <>
      <HomeSection/>
      <SkillSection/>
      <ProjectSection/>
    </>
  );
}
