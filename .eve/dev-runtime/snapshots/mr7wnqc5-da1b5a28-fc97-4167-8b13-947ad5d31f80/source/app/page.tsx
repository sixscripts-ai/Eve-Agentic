import { Chat } from "@/components/chat";
import { Sidebar } from "@/components/sidebar";

export default function Page() {
  return (
    <main className="flex h-screen bg-black overflow-hidden selection:bg-green-900/50 selection:text-green-300">
      <Sidebar />
      <div className="flex-1 min-w-0 relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(34,197,94,0.03)_0%,transparent_100%)] pointer-events-none" />
        <Chat />
      </div>
    </main>
  );
}
