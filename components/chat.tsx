"use client";

import { useEveAgent } from "eve/react";
import type { 
  EveMessagePart, 
  EveDynamicToolPart, 
  EveAuthorizationPart 
} from "eve/client";
import { useRef, useEffect, useState } from "react";
import { 
  Terminal, 
  Cpu, 
  CheckCircle2, 
  XCircle, 
  ShieldAlert, 
  ExternalLink, 
  ChevronRight, 
  ChevronDown, 
  Copy, 
  Check, 
  Bot, 
  Layers,
  Key,
  Clock,
  MessageSquareCode
} from "lucide-react";

export function Chat() {
  const agent = useEveAgent();
  const isBusy = agent.status === "submitted" || agent.status === "streaming";
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [agent.data.messages, agent.status]);

  const handleHITLResponse = (inputResponses: any[]) => {
    void agent.send({ inputResponses });
  };

  return (
    <div className="flex flex-col h-full max-h-screen bg-black text-green-400 font-mono p-4">
      <div className="flex-1 overflow-y-auto mb-4 space-y-6 scrollbar-thin scrollbar-thumb-green-900 scrollbar-track-black pr-2">
        {agent.data.messages.length === 0 && (
          <div className="text-green-600/50 flex flex-col items-center justify-center min-h-[calc(100vh-160px)] py-8 space-y-6">
            <div className="border border-green-900/50 p-6 rounded bg-green-950/10 text-center shadow-[0_0_30px_rgba(34,197,94,0.05)] relative group overflow-hidden max-w-md w-full mx-4">
              {/* Retro animated grid overlay */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(34,197,94,0.08)_0%,transparent_100%)] animate-pulse pointer-events-none" />
              <h1 className="text-green-500 font-bold tracking-widest uppercase mb-2 text-sm">
                EVE TERMINAL MAIN-FRAME
              </h1>
              <p className="text-[10px] uppercase text-green-600/80 mb-4 tracking-wider">
                AWAITING USER CORE COMMANDS...
              </p>
              <div className="text-[10px] text-left text-green-700/60 max-w-md mx-auto space-y-1 bg-black/40 p-3 rounded border border-green-950/50 font-mono">
                <div>&gt; _ HOST OVERRIDES (TERMINAL, FILE READ/WRITE) ACTIVE</div>
                <div>&gt; _ LOCAL MCP CONNECTIONS (PLAYWRIGHT, NEON, GITHUB) SECURED</div>
                <div>&gt; _ VECTOR MEMORY CORE (CHROMADB) INITIALIZED</div>
                <div>&gt; _ CLONE WORKERS (QA, CODER SUBSYSTEMS) LOADED</div>
              </div>
            </div>

            <div className="w-full max-w-3xl px-4">
              <div className="text-center mb-4">
                <span className="text-[10px] uppercase text-green-500/60 tracking-widest font-bold border-b border-green-900/30 pb-1">
                  SELECT OPERATIONAL PROTOCOL TO LAUNCH EVE AGENT
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                
                {/* Protocol 1: Order 66 Security Audit */}
                <button
                  onClick={() => {
                    void agent.send({
                      message: "Perform a complete security compliance and structural audit on the '/Users/villain/Documents/Exe=order66/src/' directory. Identify any potential risk factors, vulnerability vectors, or dead-ends, and write a high-fidelity audit report."
                    });
                  }}
                  className="flex flex-col text-left border border-amber-950/80 hover:border-amber-500/80 bg-amber-950/5 hover:bg-amber-950/15 p-4 rounded transition-all duration-300 relative group overflow-hidden cursor-pointer h-full hover:shadow-[0_0_20px_rgba(245,158,11,0.08)]"
                >
                  <div className="absolute top-0 right-0 w-16 h-16 bg-[radial-gradient(circle_at_top_right,rgba(245,158,11,0.08)_0%,transparent_100%)] pointer-events-none" />
                  <div className="flex items-center gap-2 mb-2">
                    <ShieldAlert className="w-4 h-4 text-amber-500 animate-pulse" />
                    <span className="text-[10px] font-bold text-amber-500 uppercase tracking-widest bg-amber-950/30 border border-amber-900/30 px-1.5 py-0.5 rounded">
                      SEC_AUDIT_66
                    </span>
                  </div>
                  <h4 className="text-xs font-bold text-amber-400 group-hover:text-amber-300 transition-colors uppercase tracking-wider mb-1">
                    Order 66 Directory Audit
                  </h4>
                  <p className="text-[10px] text-amber-600/70 group-hover:text-amber-500/80 leading-relaxed font-mono mt-1">
                    Crawl /Exe=order66/src/ to identify structural gaps, secrets, or integrity flaws.
                  </p>
                  <div className="mt-auto pt-3 text-[9px] text-amber-700/60 uppercase font-bold tracking-widest flex items-center justify-between">
                    <span>SECURITY TASK</span>
                    <span className="group-hover:translate-x-1 transition-transform">RUN &gt;</span>
                  </div>
                </button>

                {/* Protocol 2: Self-Editing & Rewrite */}
                <button
                  onClick={() => {
                    void agent.send({
                      message: "Utilize your host tools to run a full audit on components/chat.tsx, resolving any active TypeScript warnings or rendering limitations for Eve protocol message parts. Edit and rewrite the file yourself to ensure it compiles perfectly and handles all states gracefully."
                    });
                  }}
                  className="flex flex-col text-left border border-cyan-950/80 hover:border-cyan-500/80 bg-cyan-950/5 hover:bg-cyan-950/15 p-4 rounded transition-all duration-300 relative group overflow-hidden cursor-pointer h-full hover:shadow-[0_0_20px_rgba(6,182,212,0.08)]"
                >
                  <div className="absolute top-0 right-0 w-16 h-16 bg-[radial-gradient(circle_at_top_right,rgba(6,182,212,0.08)_0%,transparent_100%)] pointer-events-none" />
                  <div className="flex items-center gap-2 mb-2">
                    <Cpu className="w-4 h-4 text-cyan-400" />
                    <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-widest bg-cyan-950/30 border border-cyan-900/30 px-1.5 py-0.5 rounded">
                      SELF_REWRITE
                    </span>
                  </div>
                  <h4 className="text-xs font-bold text-cyan-400 group-hover:text-cyan-300 transition-colors uppercase tracking-wider mb-1">
                    Self-Editing & Refactor
                  </h4>
                  <p className="text-[10px] text-cyan-600/70 group-hover:text-cyan-500/80 leading-relaxed font-mono mt-1">
                    Allow the agent to edit, optimize, and refactor its own source code & configurations.
                  </p>
                  <div className="mt-auto pt-3 text-[9px] text-cyan-700/60 uppercase font-bold tracking-widest flex items-center justify-between">
                    <span>HOST-LEVEL REWRITE</span>
                    <span className="group-hover:translate-x-1 transition-transform">RUN &gt;</span>
                  </div>
                </button>

                {/* Protocol 3: Usability & UX Scan */}
                <button
                  onClick={() => {
                    void agent.send({
                      message: "Launch a headless Playwright scraper to scan the development server at http://localhost:3000, checking for usability barriers, layout shifts, non-interactive visual elements, dead ends, or rage-click triggers."
                    });
                  }}
                  className="flex flex-col text-left border border-purple-950/80 hover:border-purple-500/80 bg-purple-950/5 hover:bg-purple-950/15 p-4 rounded transition-all duration-300 relative group overflow-hidden cursor-pointer h-full hover:shadow-[0_0_20px_rgba(168,85,247,0.08)]"
                >
                  <div className="absolute top-0 right-0 w-16 h-16 bg-[radial-gradient(circle_at_top_right,rgba(168,85,247,0.08)_0%,transparent_100%)] pointer-events-none" />
                  <div className="flex items-center gap-2 mb-2">
                    <Terminal className="w-4 h-4 text-purple-400" />
                    <span className="text-[10px] font-bold text-purple-400 uppercase tracking-widest bg-purple-950/30 border border-purple-900/30 px-1.5 py-0.5 rounded">
                      USABILITY_SCAN
                    </span>
                  </div>
                  <h4 className="text-xs font-bold text-purple-400 group-hover:text-purple-300 transition-colors uppercase tracking-wider mb-1">
                    Rage-Click & Dead-End Scan
                  </h4>
                  <p className="text-[10px] text-purple-600/70 group-hover:text-purple-500/80 leading-relaxed font-mono mt-1">
                    Automated UX / Accessibility scanning using Playwright headless browsing.
                  </p>
                  <div className="mt-auto pt-3 text-[9px] text-purple-700/60 uppercase font-bold tracking-widest flex items-center justify-between">
                    <span>PLAYWRIGHT TEST</span>
                    <span className="group-hover:translate-x-1 transition-transform">RUN &gt;</span>
                  </div>
                </button>

              </div>
            </div>
          </div>
        )}
        
        {agent.data.messages.map((message) => (
          <article key={message.id} className={`flex flex-col ${message.role === 'user' ? 'items-end' : 'items-start'}`}>
            <header className="text-[10px] text-green-600 uppercase mb-1 tracking-widest font-bold flex items-center gap-1.5">
              {message.role === 'user' ? (
                <>
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500/40" />
                  OPERATOR
                </>
              ) : (
                <>
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse shadow-[0_0_5px_rgba(74,222,128,1)]" />
                  EVE MAIN CORE
                </>
              )}
            </header>
            <div className={`max-w-[85%] text-sm rounded-sm border ${message.role === 'user' ? 'border-green-500/30 bg-green-950/20 p-3' : 'border-green-800/30 bg-green-950/10 p-4 shadow-[0_0_15px_rgba(34,197,94,0.05)]'}`}>
              {message.parts.map((part, index) => {
                if (part.type === "text") {
                  return (
                    <div key={index} className="whitespace-pre-wrap leading-relaxed">
                      {part.text}
                      {part.state === "streaming" && <span className="animate-pulse font-bold">_</span>}
                    </div>
                  );
                }
                
                if (part.type === "reasoning") {
                  return (
                    <div key={index} className="my-3">
                      <details className="group border border-green-950/60 bg-green-950/5 rounded p-2 text-xs text-green-600/70 font-mono">
                        <summary className="cursor-pointer select-none font-bold uppercase tracking-wider text-[10px] hover:text-green-500 transition-colors flex items-center gap-2">
                          <MessageSquareCode className="w-3.5 h-3.5 group-open:text-green-400 text-green-600/80" />
                          <span>
                            {part.state === "streaming" ? "PROCESSING ANALYSIS..." : "VIEW ANALYTICAL REASONING"}
                          </span>
                          {part.state === "streaming" && <span className="animate-pulse font-bold text-green-500">_</span>}
                        </summary>
                        <div className="mt-2 pl-3 border-l-2 border-green-900/50 leading-relaxed max-h-48 overflow-y-auto whitespace-pre-wrap pr-1 text-green-600/90 bg-black/20 p-2 rounded">
                          {part.text}
                        </div>
                      </details>
                    </div>
                  );
                }
                
                if (part.type === "step-start") {
                  return (
                    <div key={index} className="text-[10px] text-green-800/60 select-none my-2 font-mono flex items-center gap-2">
                      <span className="h-px bg-green-950/50 flex-1" />
                      <span>⚡ STEP BOUNDARY INITIALIZED</span>
                      <span className="h-px bg-green-950/50 flex-1" />
                    </div>
                  );
                }

                if (part.type === "dynamic-tool") {
                  return (
                    <ToolPart 
                      key={index} 
                      part={part as EveDynamicToolPart} 
                      onSend={handleHITLResponse} 
                      isBusy={isBusy}
                    />
                  );
                }

                if (part.type === "authorization") {
                  return (
                    <AuthPart 
                      key={index} 
                      part={part as EveAuthorizationPart} 
                      isBusy={isBusy}
                    />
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
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-green-500 font-bold animate-pulse">&gt;</span>
          <input 
            name="message" 
            disabled={isBusy} 
            className="w-full bg-black border border-green-800/80 text-green-400 pl-8 pr-4 py-3 rounded-sm focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500/50 disabled:opacity-50 transition-all shadow-[0_0_10px_rgba(34,197,94,0.1)] focus:shadow-[0_0_15px_rgba(34,197,94,0.2)]"
            placeholder={isBusy ? "SYSTEM PROCESSING IN PROGRESS..." : "ENTER MAIN CONSOLE COMMAND..."}
            autoComplete="off"
            autoFocus
          />
        </div>
        <button 
          disabled={isBusy} 
          type="submit"
          className="bg-green-950 text-green-400 border border-green-800/80 hover:bg-green-900/80 hover:border-green-500 rounded-sm uppercase px-8 font-bold tracking-widest disabled:opacity-50 transition-all shadow-[0_0_10px_rgba(34,197,94,0.1)] hover:shadow-[0_0_15px_rgba(34,197,94,0.3)] hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
        >
          {isBusy ? 'RUN...' : 'EXEC'}
        </button>
      </form>
    </div>
  );
}

function ToolPart({ 
  part, 
  onSend, 
  isBusy 
}: { 
  part: EveDynamicToolPart; 
  onSend: (inputResponses: any[]) => void;
  isBusy: boolean;
}) {
  const [isCopied, setIsCopied] = useState(false);
  const [isOpenInput, setIsOpenInput] = useState(false);
  const [isOpenOutput, setIsOpenOutput] = useState(false);

  // Identify tool kind and accent colors
  const kind = part.toolMetadata?.eve?.kind ?? "tool-call";
  const name = part.toolMetadata?.eve?.name ?? part.toolName;

  let accentColor = "green";
  let Icon = Cpu;
  let label = "SUBSYSTEM TOOL";

  if (kind === "subagent-call") {
    accentColor = "cyan";
    Icon = Bot;
    label = "CLONE MULTI-AGENT";
  } else if (kind === "load-skill") {
    accentColor = "purple";
    Icon = Layers;
    label = "SKILL KNOWLEDGE";
  } else if (kind === "tool-call") {
    accentColor = "emerald";
    Icon = Terminal;
    label = "HOST CORE SYSTEM";
  }

  // Get color classes based on the theme
  const getThemeClasses = () => {
    switch (accentColor) {
      case "cyan":
        return {
          border: "border-cyan-500/20",
          text: "text-cyan-400",
          bg: "bg-cyan-950/10",
          badge: "bg-cyan-950/30 border-cyan-800/30 text-cyan-400",
          accentText: "text-cyan-500",
        };
      case "purple":
        return {
          border: "border-purple-500/20",
          text: "text-purple-400",
          bg: "bg-purple-950/10",
          badge: "bg-purple-950/30 border-purple-800/30 text-purple-400",
          accentText: "text-purple-500",
        };
      default:
        return {
          border: "border-green-500/20",
          text: "text-green-400",
          bg: "bg-green-950/10",
          badge: "bg-green-950/30 border-green-800/30 text-green-400",
          accentText: "text-green-500",
        };
    }
  };

  const theme = getThemeClasses();

  return (
    <div className={`border ${theme.border} ${theme.bg} rounded p-3 my-3 font-mono text-xs shadow-[0_0_10px_rgba(0,0,0,0.5)] relative overflow-hidden group`}>
      {/* Background scanline effect */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[size:100%_4px,3px_100%] pointer-events-none opacity-45" />

      {/* Header */}
      <div className="flex items-center justify-between border-b border-green-950/40 pb-2 mb-2 flex-wrap gap-2">
        <div className="flex items-center gap-2">
          <Icon className={`w-3.5 h-3.5 ${theme.text}`} />
          <span className="text-[10px] text-green-600/70 uppercase tracking-wider font-bold">
            {label}
          </span>
          <span className={`font-bold ${theme.text}`}>[{name}]</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className={`text-[10px] px-1.5 py-0.5 rounded border ${
            part.state === "output-error" ? "bg-red-950/30 border-red-800/30 text-red-400" :
            part.state === "output-denied" ? "bg-amber-950/30 border-amber-800/30 text-amber-400" :
            part.state === "approval-requested" ? "bg-amber-950/30 border-amber-500/30 text-amber-400 animate-pulse" :
            part.state === "output-available" ? "bg-green-950/30 border-green-800/30 text-green-400" :
            "bg-green-950/10 border-green-900/30 text-green-500/50"
          } uppercase font-bold tracking-widest`}>
            {part.state === "input-streaming" && "STREAMING ARGUMENTS"}
            {part.state === "input-available" && "ARGUMENTS ACQUIRED"}
            {part.state === "approval-requested" && "OPERATOR APPROVAL NEEDED"}
            {part.state === "approval-responded" && "APPROVAL RESOLVED"}
            {part.state === "output-available" && "EXECUTION SUCCESSFUL"}
            {part.state === "output-error" && "EXECUTION FAILURE"}
            {part.state === "output-denied" && "EXECUTION DENIED"}
          </span>
        </div>
      </div>

      {/* Input parameters card */}
      {!!part.input && (
        <div className="mb-2">
          <button 
            onClick={() => setIsOpenInput(!isOpenInput)}
            className="flex items-center gap-1 text-green-600 hover:text-green-400 transition-colors py-0.5 uppercase text-[10px] cursor-pointer"
          >
            {isOpenInput ? <ChevronDown className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
            {isOpenInput ? "COLLAPSE PARAMETERS" : "VIEW PARAMETERS"}
          </button>
          
          {isOpenInput && (
            <div className="mt-1 bg-black/40 border border-green-950/60 p-2 rounded max-h-48 overflow-y-auto">
              <pre className="text-green-500/80 leading-relaxed text-[10px] whitespace-pre-wrap">
                {JSON.stringify(part.input, null, 2)}
              </pre>
            </div>
          )}
        </div>
      )}

      {/* HITL approval UI */}
      {part.state === "approval-requested" && (
        <div className="border border-amber-500/30 bg-amber-950/5 p-3 rounded my-2 text-amber-400/90 relative">
          <div className="flex items-start gap-2.5">
            <ShieldAlert className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
            <div className="flex-1 space-y-2">
              <div className="text-[11px] font-bold uppercase tracking-widest text-amber-500">
                PENDING CONFIRMATION
              </div>
              <div className="text-xs whitespace-pre-wrap font-mono leading-relaxed bg-amber-950/10 p-2 border border-amber-900/30 rounded">
                {part.toolMetadata?.eve?.inputRequest?.prompt ?? "An autonomous system action requires your explicit validation before execution."}
              </div>
              
              {/* Approval Options Buttons */}
              <div className="flex flex-wrap gap-2 pt-1">
                {part.toolMetadata?.eve?.inputRequest?.options?.map((option) => {
                  const isPrimary = option.style === "primary" || option.id === "approve";
                  const isDanger = option.style === "danger" || option.id === "deny";
                  
                  return (
                    <button
                      key={option.id}
                      disabled={isBusy}
                      onClick={() => {
                        onSend([
                          {
                            requestId: part.toolMetadata?.eve?.inputRequest?.requestId ?? part.toolCallId,
                            optionId: option.id,
                          }
                        ]);
                      }}
                      className={`px-3 py-1.5 border uppercase text-[10px] font-bold tracking-widest rounded-sm transition-all disabled:opacity-40 flex items-center gap-1.5 cursor-pointer ${
                        isPrimary ? "bg-green-950 hover:bg-green-900 border-green-500 text-green-400 shadow-[0_0_10px_rgba(34,197,94,0.15)]" :
                        isDanger ? "bg-red-950 hover:bg-red-900 border-red-500 text-red-400 shadow-[0_0_10px_rgba(239,68,68,0.15)]" :
                        "bg-neutral-950 hover:bg-neutral-900 border-neutral-700 text-neutral-400"
                      }`}
                    >
                      {isPrimary && <CheckCircle2 className="w-3 h-3" />}
                      {isDanger && <XCircle className="w-3 h-3" />}
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* HITL approval responded UI */}
      {part.state === "approval-responded" && (
        <div className="border border-green-950 bg-green-950/5 p-2 rounded my-1 text-green-600/80 flex items-center gap-2">
          <CheckCircle2 className="w-3.5 h-3.5 text-green-600" />
          <span className="uppercase text-[10px] tracking-wide">
            OPERATOR INPUT SUBMITTED // ID: {part.approval?.id} 
            {part.approval?.approved !== undefined && (
              <span className={`font-bold ml-1 ${part.approval.approved ? "text-green-400" : "text-red-400"}`}>
                [{part.approval.approved ? "APPROVED" : "DENIED"}]
              </span>
            )}
          </span>
        </div>
      )}

      {/* Tool Output UI */}
      {part.state === "output-available" && !!part.output && (
        <div className="mt-2">
          <button 
            onClick={() => setIsOpenOutput(!isOpenOutput)}
            className="flex items-center gap-1 text-green-600 hover:text-green-400 transition-colors py-0.5 uppercase text-[10px] cursor-pointer"
          >
            {isOpenOutput ? <ChevronDown className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
            {isOpenOutput ? "COLLAPSE EXECUTOR OUTPUT" : "VIEW EXECUTOR OUTPUT"}
          </button>
          
          {isOpenOutput && (
            <div className="mt-1 bg-black/50 border border-green-950/60 p-2 rounded max-h-64 overflow-y-auto relative">
              <button 
                onClick={() => {
                  const content = typeof part.output === "string" ? part.output : JSON.stringify(part.output, null, 2);
                  void navigator.clipboard.writeText(content);
                  setIsCopied(true);
                  setTimeout(() => setIsCopied(false), 2000);
                }}
                className="absolute right-2 top-2 p-1 rounded bg-green-950/60 hover:bg-green-900/60 border border-green-800/40 text-green-400 hover:text-green-300 transition-all cursor-pointer"
                title="Copy output"
              >
                {isCopied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
              </button>
              <pre className="text-green-400/90 leading-relaxed text-[10px] whitespace-pre-wrap pr-6">
                {typeof part.output === "string" ? part.output : JSON.stringify(part.output, null, 2)}
              </pre>
            </div>
          )}
        </div>
      )}

      {/* Error output UI */}
      {part.state === "output-error" && part.errorText && (
        <div className="border border-red-500/30 bg-red-950/10 p-3 rounded my-2 text-red-400/90 relative">
          <div className="flex items-start gap-2.5">
            <XCircle className="w-4 h-4 text-red-500 mt-0.5 shrink-0" />
            <div className="flex-1 space-y-1">
              <div className="text-[11px] font-bold uppercase tracking-widest text-red-500">
                SYSTEM EXCEPTION DETECTED
              </div>
              <pre className="text-xs whitespace-pre-wrap font-mono leading-relaxed bg-red-950/20 p-2 border border-red-900/20 rounded max-h-48 overflow-y-auto text-red-300">
                {part.errorText}
              </pre>
            </div>
          </div>
        </div>
      )}

      {/* Denied output UI */}
      {part.state === "output-denied" && (
        <div className="border border-amber-500/20 bg-amber-950/10 p-3 rounded my-2 text-amber-400/90">
          <div className="flex items-start gap-2.5">
            <ShieldAlert className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
            <div className="flex-1 space-y-1">
              <div className="text-[11px] font-bold uppercase tracking-widest text-amber-500">
                EXECUTION INHIBITED
              </div>
              <div className="text-xs font-mono leading-relaxed">
                {part.approval?.reason ?? "This host-level action was explicitly rejected by the operator."}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function AuthPart({ 
  part, 
  isBusy 
}: { 
  part: EveAuthorizationPart; 
  isBusy: boolean;
}) {
  const [isCopied, setIsCopied] = useState(false);

  return (
    <div className="border border-green-500/20 bg-green-950/5 rounded p-4 my-4 font-mono text-xs shadow-[0_0_12px_rgba(34,197,94,0.05)] relative overflow-hidden">
      {/* Background scanner */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(34,197,94,0.02)_0%,transparent_100%)] pointer-events-none" />

      {/* Header */}
      <div className="flex items-center justify-between border-b border-green-950/40 pb-2.5 mb-3 flex-wrap gap-2">
        <div className="flex items-center gap-2 text-green-400">
          <Key className="w-4 h-4" />
          <span className="text-[10px] text-green-600/70 uppercase tracking-widest font-bold">
            SECURE AUTHENTICATION GATEWAY
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className={`text-[10px] px-2 py-0.5 rounded border uppercase font-bold tracking-widest ${
            part.state === "required" ? "bg-amber-950/40 border-amber-800/40 text-amber-400 animate-pulse" :
            part.outcome === "authorized" ? "bg-green-950/40 border-green-500 text-green-400" :
            "bg-red-950/40 border-red-800/40 text-red-400"
          }`}>
            {part.state === "required" ? "SIGN-IN REQUIRED" : part.outcome}
          </span>
        </div>
      </div>

      {/* Body content */}
      <div className="space-y-3">
        <div className="text-xs font-semibold text-green-400">
          {part.displayName} // Connection: <span className="text-green-500">{part.name}</span>
        </div>
        
        <div className="text-xs text-green-500/70 whitespace-pre-wrap leading-relaxed bg-black/30 p-2.5 border border-green-950/50 rounded">
          {part.description}
        </div>

        {part.state === "required" && part.authorization && (
          <div className="space-y-3 pt-2">
            {part.authorization.instructions && (
              <div className="text-[11px] text-amber-500/80 italic leading-relaxed bg-amber-950/5 border border-amber-900/10 p-2 rounded">
                Instructions: {part.authorization.instructions}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3">
              {part.authorization.url && (
                <a
                  href={part.authorization.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-green-950 hover:bg-green-900 border border-green-500 text-green-400 hover:text-green-300 font-bold uppercase text-[10px] tracking-widest rounded-sm shadow-[0_0_15px_rgba(34,197,94,0.15)] hover:shadow-[0_0_20px_rgba(34,197,94,0.25)] flex items-center gap-2 transition-all cursor-pointer"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  AUTHENTICATE PROVIDER
                </a>
              )}

              {part.authorization.userCode && (
                <div className="flex items-center gap-2">
                  <div className="bg-black/60 border border-amber-500/30 text-amber-400 px-3 py-1.5 rounded font-bold text-sm tracking-widest uppercase">
                    CODE: {part.authorization.userCode}
                  </div>
                  <button
                    onClick={() => {
                      void navigator.clipboard.writeText(part.authorization!.userCode!);
                      setIsCopied(true);
                      setTimeout(() => setIsCopied(false), 2000);
                    }}
                    className="p-1.5 border border-neutral-800 hover:border-neutral-600 bg-neutral-950 hover:bg-neutral-900 text-neutral-400 hover:text-neutral-300 rounded transition-all cursor-pointer"
                    title="Copy authentication code"
                  >
                    {isCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              )}
            </div>

            {part.authorization.expiresAt && (
              <div className="text-[10px] text-green-700/60 flex items-center gap-1">
                <Clock className="w-3 h-3" />
                EXPIRES AT: {new Date(part.authorization.expiresAt).toLocaleTimeString()}
              </div>
            )}
          </div>
        )}

        {part.state === "completed" && (
          <div className="pt-1.5">
            {part.outcome === "authorized" ? (
              <div className="text-xs text-green-400 font-bold flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-green-500" />
                DURABLE TOKEN ESTABLISHED // CONNECTION IS SECURED AND ACTIVE
              </div>
            ) : (
              <div className="text-xs text-red-400 font-bold flex items-center gap-1.5 bg-red-950/10 border border-red-900/30 p-2 rounded">
                <XCircle className="w-4 h-4 text-red-500" />
                AUTHORIZATION TERMINATED [Outcome: {part.outcome}]
                {part.reason && <div className="text-[10px] text-red-500/80 block mt-0.5">Details: {part.reason}</div>}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
