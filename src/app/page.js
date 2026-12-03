import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0b0d12] text-white">
      <Navbar />
      <main className="p-8">
        <h2 className="text-2xl font-semibold">Welcome to TechDrop</h2>
      </main>
    </div>
  );
}