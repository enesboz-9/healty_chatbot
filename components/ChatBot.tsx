"use client";

import { useState, useRef, useEffect } from "react";
import { predict, suggestNextSymptom, SYMPTOM_KEYS, DISEASE_CLASSES } from "@/lib/rf";
import { SYMPTOMS, matchSymptomsFromText, SymptomEntry } from "@/lib/symptoms";
import { getDiseaseInfo, Urgency } from "@/lib/diseaseInfo";

type Phase = "intro" | "asking" | "result";

interface ChatMessage {
  id: string;
  role: "bot" | "user";
  text: string;
}

interface Prediction {
  disease: string;
  probability: number;
}

const MIN_QUESTIONS = 3;
const MAX_QUESTIONS = 7;
const CONFIDENCE_THRESHOLD = 0.55;

let uid = 0;
const nextId = () => `m${uid++}`;

function urgencyLabel(u: Urgency): { label: string; className: string } {
  switch (u) {
    case "acil":
      return { label: "Acil değerlendirme önerilir", className: "badge-acil" };
    case "yakin_takip":
      return { label: "Yakın zamanda hekime görünün", className: "badge-takip" };
    default:
      return { label: "Rutin kontrol önerilir", className: "badge-rutin" };
  }
}

export default function ChatBot() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: nextId(),
      role: "bot",
      text:
        "Merhaba, ben bir ön değerlendirme asistanıyım. Şikayetlerinizi kendi cümlelerinizle anlatın (örn. \"başım ağrıyor, ateşim var, midem bulanıyor\"). Ardından birkaç kısa soru sorup olası bir değerlendirme sunacağım. Bu bir tıbbi teşhis değildir, mutlaka bir hekime danışın.",
    },
  ]);
  const [phase, setPhase] = useState<Phase>("intro");
  const [input, setInput] = useState("");
  const [vector, setVector] = useState<number[]>(() => new Array(SYMPTOM_KEYS.length).fill(0));
  const [askedIndices, setAskedIndices] = useState<Set<number>>(new Set());
  const [questionCount, setQuestionCount] = useState(0);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number | null>(null);
  const [predictions, setPredictions] = useState<Prediction[]>([]);
  const [confirmedSymptoms, setConfirmedSymptoms] = useState<SymptomEntry[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  function addMessage(role: "bot" | "user", text: string) {
    setMessages((prev) => [...prev, { id: nextId(), role, text }]);
  }

  function askNextOrFinish(vec: number[], asked: Set<number>, qCount: number) {
    const preds = predict(vec);
    const top = preds[0];

    const shouldFinish =
      (top.probability >= CONFIDENCE_THRESHOLD && qCount >= MIN_QUESTIONS) ||
      qCount >= MAX_QUESTIONS;

    if (shouldFinish) {
      setPredictions(preds);
      setPhase("result");
      const info = getDiseaseInfo(top.disease);
      addMessage(
        "bot",
        `Değerlendirmem tamamlandı. En olası durum: ${info?.tr ?? top.disease} (%${Math.round(
          top.probability * 100
        )} olasılık). Aşağıda detayları ve önerimi bulabilirsiniz.`
      );
      return;
    }

    const nextIdx = suggestNextSymptom(vec, asked);
    if (nextIdx === null) {
      setPredictions(preds);
      setPhase("result");
      return;
    }
    setCurrentQuestionIndex(nextIdx);
    const label = SYMPTOMS.find((s) => s.index === nextIdx)?.tr ?? SYMPTOM_KEYS[nextIdx];
    addMessage("bot", `${label} var mı?`);
  }

  function handleInitialSubmit() {
    const text = input.trim();
    if (!text) return;
    addMessage("user", text);
    setInput("");

    const matched = matchSymptomsFromText(text);
    if (matched.length === 0) {
      addMessage(
        "bot",
        "Belirtilerinizi tam olarak eşleştiremedim. Örneğin \"öksürük\", \"ateş\", \"baş ağrısı\" gibi somut belirtiler yazmayı deneyin."
      );
      return;
    }

    const vec = [...vector];
    const asked = new Set(askedIndices);
    for (const s of matched) {
      vec[s.index] = 1;
      asked.add(s.index);
    }
    setVector(vec);
    setAskedIndices(asked);
    setConfirmedSymptoms(matched);

    addMessage(
      "bot",
      `Şunları not ettim: ${matched.map((m) => m.tr.toLowerCase()).join(", ")}. Birkaç kısa evet/hayır sorusu soracağım.`
    );
    setPhase("asking");
    askNextOrFinish(vec, asked, questionCount);
  }

  function handleAnswer(answer: boolean) {
    if (currentQuestionIndex === null) return;
    addMessage("user", answer ? "Evet" : "Hayır");

    const vec = [...vector];
    vec[currentQuestionIndex] = answer ? 1 : 0;
    const asked = new Set(askedIndices);
    asked.add(currentQuestionIndex);
    const qCount = questionCount + 1;

    if (answer) {
      setConfirmedSymptoms((prev) => [
        ...prev,
        SYMPTOMS.find((s) => s.index === currentQuestionIndex)!,
      ]);
    }

    setVector(vec);
    setAskedIndices(asked);
    setQuestionCount(qCount);
    setCurrentQuestionIndex(null);
    askNextOrFinish(vec, asked, qCount);
  }

  function handleRestart() {
    setMessages([
      {
        id: nextId(),
        role: "bot",
        text: "Yeni bir değerlendirmeye başlayalım. Şikayetlerinizi anlatır mısınız?",
      },
    ]);
    setPhase("intro");
    setInput("");
    setVector(new Array(SYMPTOM_KEYS.length).fill(0));
    setAskedIndices(new Set());
    setQuestionCount(0);
    setCurrentQuestionIndex(null);
    setPredictions([]);
    setConfirmedSymptoms([]);
  }

  const topPredictions = predictions.slice(0, 3);

  return (
    <div className="chat-shell">
      <div className="chat-scroll">
        <div className="chat-messages">
          {messages.map((m) => (
            <div key={m.id} className={`bubble bubble-${m.role}`}>
              {m.text}
            </div>
          ))}

          {phase === "asking" && currentQuestionIndex !== null && (
            <div className="answer-row">
              <button className="btn btn-yes" onClick={() => handleAnswer(true)}>
                Evet
              </button>
              <button className="btn btn-no" onClick={() => handleAnswer(false)}>
                Hayır
              </button>
            </div>
          )}

          {phase === "result" && topPredictions.length > 0 && (
            <div className="result-card">
              <div className="result-header">
                <span className="eyebrow">Ön değerlendirme sonucu</span>
                <h3>{getDiseaseInfo(topPredictions[0].disease)?.tr ?? topPredictions[0].disease}</h3>
                {(() => {
                  const info = getDiseaseInfo(topPredictions[0].disease);
                  if (!info) return null;
                  const u = urgencyLabel(info.urgency);
                  return <span className={`badge ${u.className}`}>{u.label}</span>;
                })()}
              </div>

              {topPredictions.map((p) => {
                const info = getDiseaseInfo(p.disease);
                return (
                  <div key={p.disease} className="pred-row">
                    <div className="pred-row-top">
                      <span>{info?.tr ?? p.disease}</span>
                      <span>%{Math.round(p.probability * 100)}</span>
                    </div>
                    <div className="pred-bar-track">
                      <div className="pred-bar-fill" style={{ width: `${Math.max(4, p.probability * 100)}%` }} />
                    </div>
                  </div>
                );
              })}

              {(() => {
                const info = getDiseaseInfo(topPredictions[0].disease);
                if (!info) {
                  return (
                    <p className="result-desc">
                      Bu durum için detaylı bilgi bankamızda kayıt bulunmuyor; lütfen bir hekime danışın.
                    </p>
                  );
                }
                return (
                  <>
                    <p className="result-desc">{info.description}</p>
                    <p className="result-advice">{info.advice}</p>
                  </>
                );
              })()}

              <p className="disclaimer">
                Bu değerlendirme yapay zeka destekli bir ön tarama aracıdır, tıbbi teşhis yerine geçmez.
                Şikayetleriniz ciddi veya devam ediyorsa mutlaka bir sağlık kuruluşuna başvurun. Acil durum
                belirtileri (göğüs ağrısı, nefes darlığı, vücudun bir yanında ani güçsüzlük vb.) varsa
                derhal 112&apos;yi arayın.
              </p>

              <button className="btn btn-restart" onClick={handleRestart}>
                Yeni değerlendirme başlat
              </button>
            </div>
          )}
          <div ref={scrollRef} />
        </div>
      </div>

      {phase === "intro" && (
        <div className="input-row">
          <input
            className="text-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleInitialSubmit();
            }}
            placeholder="Şikayetlerinizi yazın..."
          />
          <button className="btn btn-send" onClick={handleInitialSubmit}>
            Gönder
          </button>
        </div>
      )}

      {confirmedSymptoms.length > 0 && phase !== "result" && (
        <div className="chip-row">
          {confirmedSymptoms.map((s) => (
            <span key={s.index} className="chip">
              {s.tr}
            </span>
          ))}
        </div>
      )}

      <div className="meta-row">
        <span>{DISEASE_CLASSES.length} olası durum · {SYMPTOM_KEYS.length} belirti üzerinden değerlendirme</span>
      </div>
    </div>
  );
}
