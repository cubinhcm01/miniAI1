import { Sidebar } from "@/components/Sidebar";
import { ChatMessage } from "@/components/ChatMessage";
import { ChatInput } from "@/components/ChatInput";

export default function Home() {
  return (
    <main className="flex h-screen bg-background">
      <Sidebar />
      
      <div className="flex-1 flex flex-col h-full overflow-hidden relative">
        <div className="flex-1 overflow-y-auto px-4 py-8 md:px-8 lg:px-24 scroll-smooth">
          <div className="max-w-4xl mx-auto flex flex-col justify-end min-h-full">
            <ChatMessage
              role="user"
              content="Can you explain quantum entanglement in simple terms?"
            />
            <ChatMessage
              role="ai"
              content="Quantum entanglement is a phenomenon where two or more particles become connected in such a way that the state of one particle instantly influences the state of the others, regardless of the distance between them.&#10;&#10;Think of it like a pair of magic dice. If you roll one die in Paris and it lands on a 6, the other magic die, which might be in New York, will instantly show a 6 as well."
            />
          </div>
        </div>

        <div className="p-4 md:px-8 lg:px-24 bg-gradient-to-t from-background via-background to-transparent pb-8">
          <ChatInput />
          <div className="text-center mt-3 text-xs text-foreground/40 font-medium">
            MiniAI có thể mắc lỗi. Vui lòng kiểm tra lại các thông tin quan trọng.
          </div>
        </div>
      </div>
    </main>
  );
}
