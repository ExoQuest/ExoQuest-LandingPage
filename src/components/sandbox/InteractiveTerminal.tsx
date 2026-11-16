"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface TerminalLine {
    prompt: string;
    text: string;
    color: string;
    isOutput?: boolean;
}

const sequence: TerminalLine[] = [
    { prompt: "$", text: "nmap -sV -T4 10.0.42.1", color: "text-emerald-400" },
    { prompt: ">", text: "Scanning target...", color: "text-sky-300", isOutput: true },
    { prompt: ">", text: "PORT    STATE  SERVICE  VERSION", color: "text-purple-200/50", isOutput: true },
    { prompt: ">", text: "22/tcp  open   ssh      OpenSSH 8.9", color: "text-sky-300/90", isOutput: true },
    { prompt: ">", text: "80/tcp  open   http     nginx 1.24", color: "text-sky-300/90", isOutput: true },
    { prompt: ">", text: "443/tcp open   https    ExoQuest-V2", color: "text-sky-300/90", isOutput: true },
    { prompt: "$", text: "python3 exploit.py --target 10.0.42.1 --port 80", color: "text-emerald-400" },
    { prompt: ">", text: "[*] Connecting to target...", color: "text-amber-300/90", isOutput: true },
    { prompt: ">", text: "[*] Sending payload (stage 1/3)...", color: "text-amber-300/90", isOutput: true },
    { prompt: ">", text: "[+] Buffer overflow triggered", color: "text-purple-300 font-semibold drop-shadow-[0_0_8px_rgba(192,132,252,0.4)]", isOutput: true },
    { prompt: ">", text: "[+] Shell spawned. Reverse connection active.", color: "text-emerald-400 font-semibold drop-shadow-[0_0_8px_rgba(52,211,153,0.35)]", isOutput: true },
    { prompt: "$", text: "whoami", color: "text-emerald-400" },
    { prompt: ">", text: "root@exoquest-node-7", color: "text-rose-400 font-medium", isOutput: true },
    { prompt: "$", text: "cat /root/flag.txt", color: "text-emerald-400" },
    { prompt: ">", text: "EXOQ{Y0U_4R3_4N_3L1T3_H4CK3R}", color: "text-amber-300 font-bold tracking-wide drop-shadow-[0_0_10px_rgba(252,211,77,0.45)]", isOutput: true },
];

export function InteractiveTerminal() {
    const [lines, setLines] = useState<TerminalLine[]>([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [currentText, setCurrentText] = useState("");
    const [phase, setPhase] = useState<"idle" | "typing" | "pause">("idle");
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        let mounted = true;
        let timer1: ReturnType<typeof setTimeout> | undefined;
        let timer2: ReturnType<typeof setTimeout> | undefined;
        let interval: ReturnType<typeof setInterval> | undefined;

        if (currentIndex >= sequence.length) {
            timer1 = setTimeout(() => {
                if (!mounted) return;
                setLines([]);
                setCurrentIndex(0);
            }, 5000);
            return () => {
                mounted = false;
                if (timer1) clearTimeout(timer1);
            };
        }

        const cmd = sequence[currentIndex];

        if (cmd.isOutput) {
            setPhase("pause");
            const delay = 180 + Math.random() * 200;
            timer1 = setTimeout(() => {
                if (!mounted) return;
                setLines((prev) => [...prev, cmd]);
                setCurrentIndex((i) => i + 1);
                setPhase("idle");
            }, delay);
            return () => {
                mounted = false;
                if (timer1) clearTimeout(timer1);
            };
        }

        setPhase("typing");
        let charIdx = 0;
        const speed = 35 + Math.random() * 25; // 35-60ms per char

        interval = setInterval(() => {
            if (!mounted) return;
            if (charIdx <= cmd.text.length) {
                setCurrentText(cmd.text.slice(0, charIdx));
                charIdx++;
            } else {
                clearInterval(interval);
                setPhase("pause");
                timer2 = setTimeout(() => {
                    if (!mounted) return;
                    setLines((prev) => [...prev, cmd]);
                    setCurrentText("");
                    setCurrentIndex((i) => i + 1);
                    setPhase("idle");
                }, 350);
            }
        }, speed);

        return () => {
            mounted = false;
            if (interval) clearInterval(interval);
            if (timer2) clearTimeout(timer2);
        };
    }, [currentIndex]);

    useEffect(() => {
        if (containerRef.current) {
            containerRef.current.scrollTop = containerRef.current.scrollHeight;
        }
    }, [lines, currentText]);

    return (
        <div className="relative rounded-2xl border border-purple-500/25 bg-[#0a0816]/70 backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.65),0_0_35px_rgba(168,85,247,0.14)] overflow-hidden h-[445px] w-full max-w-[616px] mx-auto flex flex-col font-mono select-none transition-all duration-300 hover:border-purple-500/40 hover:shadow-[0_24px_60px_rgba(0,0,0,0.75),0_0_50px_rgba(168,85,247,0.22)]">
            {/* Top specular reflection hairline */}
            <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-purple-400/40 to-transparent pointer-events-none z-20" />

            {/* Ambient internal soft purple backlight */}
            <div className="pointer-events-none absolute -top-12 -right-12 w-48 h-48 bg-purple-600/10 rounded-full blur-3xl z-0" />

            {/* Title bar */}
            <div className="relative z-10 flex items-center justify-between h-[40px] border-b border-purple-500/20 pl-[90px] pr-4 sm:pl-[90px] sm:pr-5 bg-[#120e24]/75 backdrop-blur-md shrink-0">
                <div className="flex items-center gap-2">
                    <div className="flex items-center gap-[7px]">
                        <span
                            style={{
                                marginLeft: "10px",
                                width: "12px",
                                height: "12px",
                                borderRadius: "50%",
                                backgroundColor: "red",
                                display: "inline-block",
                            }}
                        />                    <span className="h-3 w-3 rounded-full bg-[#EFB000] shadow-[0_0_6px_rgba(239,176,0,0.5)] transition-transform hover:scale-110" />
                        <span className="h-3 w-3 rounded-full bg-[#00C850] shadow-[0_0_6px_rgba(0,200,80,0.5)] transition-transform hover:scale-110" />
                    </div>
                    <span className="font-mono text-xs text-purple-200/70 font-medium tracking-wide ml-2.5">
                        operator@exoquest ~ zsh
                    </span>
                </div>
            </div>

            {/* Body */}
            <div
                ref={containerRef}
                style={{
                    paddingLeft: "10px",
                    paddingRight: "28px",
                    boxSizing: "border-box",
                }}
                className="relative flex-1 overflow-y-auto pt-4 pb-5 font-mono text-[13px] leading-[25px] select-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
                <AnimatePresence mode="popLayout">
                    {lines.map((line, i) => (
                        <motion.div
                            key={`${i}-${line.text}`}
                            initial={{ opacity: 0, y: 2 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.1 }}
                            className="min-h-[24px]"
                        >
                            <span className={line.prompt === "$" ? "text-purple-400 font-bold drop-shadow-[0_0_6px_rgba(192,132,252,0.4)]" : "text-purple-300/40"}>
                                {line.prompt}{" "}
                            </span>
                            <span className={line.color}>{line.text}</span>
                        </motion.div>
                    ))}
                </AnimatePresence>

                {/* Currently typing line */}
                {phase === "typing" && currentIndex < sequence.length && (
                    <div className="min-h-[24px]">
                        <span className="text-purple-400 font-bold drop-shadow-[0_0_6px_rgba(192,132,252,0.4)]">$ </span>
                        <span className={sequence[currentIndex].color}>
                            {currentText}
                        </span>
                        <span className="inline-block w-[8px] h-[15px] ml-1 bg-purple-400 shadow-[0_0_8px_rgba(192,132,252,0.8)] animate-pulse align-middle" />
                    </div>
                )}

                {/* Idle cursor */}
                {phase === "idle" && currentIndex < sequence.length && !sequence[currentIndex]?.isOutput && (
                    <div className="min-h-[24px]">
                        <span className="text-purple-400 font-bold drop-shadow-[0_0_6px_rgba(192,132,252,0.4)]">$ </span>
                        <span className="inline-block w-[8px] h-[15px] ml-1 bg-purple-400 shadow-[0_0_8px_rgba(192,132,252,0.8)] animate-pulse align-middle" />
                    </div>
                )}

                {/* End state cursor */}
                {currentIndex >= sequence.length && (
                    <div className="min-h-[24px]">
                        <span className="text-purple-400 font-bold drop-shadow-[0_0_6px_rgba(192,132,252,0.4)]">$ </span>
                        <span className="inline-block w-[8px] h-[15px] ml-1 bg-purple-400 shadow-[0_0_8px_rgba(192,132,252,0.8)] animate-pulse align-middle" />
                    </div>
                )}
            </div>
        </div>
    );
}
