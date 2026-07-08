import HomePage from "@/page/HomePage/HomePage";

export const metadata = {
  title: "Crossover Fintech Support",
  description: "Crossover Fintech Support is a leading tech firm in Noida, providing expert BPO, ITES, and digital growth solutions to help businesses scale efficiently.",
  keywords: ["Top tech company in Noida", "BPO services", "Fintech support", "ITES", "Business Support Solutions", "Digital Growth"],
};

export default function Home() {
  return (
   <main suppressHydrationWarning={true}>
     <HomePage />
   </main>
  );
}
