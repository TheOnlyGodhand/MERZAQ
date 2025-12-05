import { Header } from "@/components/Header";
import { DataEditor } from "@/components/DataEditor";

export default function Home() {
  return (
    <div className="min-h-screen bg-background pb-20">
      <Header />
      <main>
        <DataEditor />
      </main>
    </div>
  );
}
