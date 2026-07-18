"use client";

import { useEveAgent } from "eve/react";
import { useRef, useEffect } from "react";

export function Chat() {
  const agent = useEveAgent();
  const isBusy = agent.status === "submitted" || agent.status === "streaming";
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [agent.data.messages, agent.status]);

  return (
    <div className="flex flex-col h-full max-h-screen bg-black text-green-400 font-mono p-4">
      <div className="flex-1 overflow-y-auto mb-4 space-y-6 scrollbar-thin scrollbar-thumb-green-900 scrollbar-track-black pr-2">
        {agent.data.messages.length === 0 && (
          <div className="text-green-600/50 flex flex-col items-center justify-center h-full">
            <div className="border border-green-900/50 p-6 rounded bg-green-950/10 text-center">
              <h1 className="text-green-500 font-bold tracking-widest uppercase mb-2">EVE TERMINAL INITIALIZED</h1>
              <p className="text-xs uppercase">Awaiting input...</p>
            </div>
          </div>
        )}
        
        {agent.data.messages.map((message) => (
          <article key={message.id} className={`flex flex-col ${message.role === 'user' ? 'items-end' : 'items-start'}`}>
            <header className="text-[10px] text-green-600 uppercase mb-1 tracking-widest font-bold">
              {message.role === 'user' ? 'OPERATOR' : 'EVE'}
            </header>
            <div className={`max-w-[85%] text-sm rounded-sm border ${message.role === 'user' ? 'border-green-500/30 bg-green-950/20 p-3' : 'border-green-800/30 bg-green-950/10 p-4 shadow-[0_0_15px_rgba(34,197,94,0.05)]'}`}>
              {message.parts.map((part, index) => {
                if (part.type === "text") {
                  return <div key={index} className="whitespace-pre-wrap leading-relaxed">{part.text}</div>;
                }
                if (part.type === "reasoning") {
                  return (
                    <div key={index} className="text-green-600/70 text-xs border-l-2 border-green-900/50 pl-3 my-3 py-1 font-mono">
                      {part.details?.map((d, i) => d.type === 'text' ? <span key={i}>{d.text}</span> : null)}
                      {!part.hasFinished && <span className="animate-pulse">_</span>}
                    </div>
                  );
                }
                if (part.type === "tool-invocation") {
                  return (
                    <div key={index} className="text-green-500/80 text-xs mt-3 bg-green-950/30 p-2 rounded border border-green-900/30 font-mono">
                      <span className="text-green-400 font-bold">&gt; RUNNING COMMAND:</span> {part.toolInvocation.toolName}
                      <pre className="mt-1 overflow-x-auto text-green-600/60 p-1">{JSON.stringify(part.toolInvocation.args, null, 2)}</pre>
                    </div>
                  );
                }
                if (part.type === "tool-result") {
                  return (
                    <div key={index} className="text-green-600 text-xs mt-1 bg-black p-2 rounded border border-green-900/20 font-mono overflow-x-auto max-h-32 overflow-y-auto">
                      <span className="text-green-700">OUTPUT:</span>
                      <pre className="mt-1">{typeof part.result === 'object' ? JSON.stringify(part.result, null, 2) : String(part.result)}</pre>
                    </div>
                  );
                }
                return null;
              })}
            </div>
          </article>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <form
        className="flex gap-2 shrink-0 relative z-10"
        onSubmit={(event) => {
          event.preventDefault();
          const form = new FormData(event.currentTarget);
          const message = String(form.get("message") ?? "").trim();
          if (message.length > 0) {
            void agent.send({ message });
            event.currentTarget.reset();
          }
        }}
      >
        <div className="flex-1 relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-green-500 font-bold">&gt;</span>
          <input 
            name="message" 
            disabled={isBusy} 
            className="w-full bg-black border border-green-800/80 text-green-400 pl-8 pr-4 py-3 rounded-sm focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500/50 disabled:opacity-50 transition-all shadow-[0_0_10px_rgba(34,197,94,0.1)] focus:shadow-[0_0_15px_rgba(34,197,94,0.2)]"
            placeholder={isBusy ? "PROCESSING..." : "ENTER COMMAND..."}
            autoComplete="off"
            autoFocus
          />
        </div>
        <button 
          disabled={isBusy} 
          type="submit"
          className="bg-green-950 text-green-400 border border-green-800/80 hover:bg-green-900/80 hover:border-green-500 rounded-sm uppercase px-8 font-bold tracking-widest disabled:opacity-50 transition-colors shadow-[0_0_10px_rgba(34,197,94,0.1)]"
        >
          {isBusy ? '...' : 'EXEC'}
        </button>
      </form>
    </div>
  );
}
