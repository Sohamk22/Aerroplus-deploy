'use client';

import { FormEvent, useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUp, ArrowUpRight, MessageCircle } from 'lucide-react';
import { DELHI_SAMPLE } from '@/lib/city-data';
import { DemoAnswer, generateOfflineAnswer, SUGGESTED_QUESTIONS } from '@/lib/offline-assistant';

interface Exchange {
  question: string;
  answer: DemoAnswer;
}

export function AssistantView({ onShowSample }: { onShowSample: () => void }) {
  const [exchanges, setExchanges] = useState<Exchange[]>([]);
  const [input, setInput] = useState('');
  const transcript = useRef<HTMLDivElement>(null);
  const questionInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (exchanges.length && transcript.current) {
      transcript.current.scrollTop = transcript.current.scrollHeight;
    }
  }, [exchanges]);

  function submit(question: string) {
    const trimmed = question.trim();
    if (!trimmed) return;
    setExchanges((previous) => [...previous, { question: trimmed, answer: generateOfflineAnswer(trimmed) }]);
    setInput('');
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    submit(input);
  }

  return (
    <div className="assistant-layout">
      <section className="panel chat" aria-labelledby="chat-title">
        <header className="chat-header">
          <div className="chat-identity">
            <span className="chat-icon"><MessageCircle size={20} aria-hidden="true" /></span>
            <div><h2 id="chat-title">Air quality assistant</h2><p>Guided questions about Delhi</p></div>
          </div>
          {exchanges.length > 0 && (
            <button className="secondary" onClick={() => { setExchanges([]); questionInput.current?.focus(); }}>Clear chat</button>
          )}
        </header>
        <div className="transcript" role="log" aria-label="Conversation" tabIndex={0} ref={transcript}>
          <div className="reply">
            <strong>How can I help you understand Delhi’s air?</strong>
            <p>Choose a sample question below or type your own. I can answer a set of predefined questions.</p>
          </div>
          {exchanges.map(({ question, answer }, index) => (
            <div className="exchange" key={index}>
              <p className="question"><span className="sr-only">You: </span>{question}</p>
              <div className="reply">
                <strong>{answer.title}</strong>
                <p>{answer.body}</p>
                {answer.link && <a href={answer.link.href}>{answer.link.label} <ArrowUpRight size={15} aria-hidden="true" /></a>}
              </div>
            </div>
          ))}
        </div>
        <div className="chat-controls">
          <p className="eyebrow" id="suggested-label">Try asking</p>
          <div className="suggestions" role="group" aria-labelledby="suggested-label">
            {SUGGESTED_QUESTIONS.map((question) => (
              <button key={question} className="secondary" onClick={() => submit(question)}>{question}</button>
            ))}
          </div>
          <form className="composer" onSubmit={handleSubmit}>
            <label className="sr-only" htmlFor="question">Your question</label>
            <input ref={questionInput} id="question" value={input} onChange={(event) => setInput(event.target.value)} maxLength={240} placeholder="Ask about Delhi’s air quality" />
            <button type="submit" aria-label="Send question" disabled={!input.trim()}><ArrowUp size={20} aria-hidden="true" /></button>
          </form>
        </div>
      </section>
      <aside className="panel sample-card" aria-labelledby="sample-card-title">
        <p className="eyebrow sample-label">Illustrative data</p>
        <h2 id="sample-card-title">Delhi AQI example</h2>
        <div className="sample-number">{DELHI_SAMPLE.aqi} <span>U.S. EPA scale</span></div>
        <p className="sample-category">{DELHI_SAMPLE.category}</p>
        <dl><dt>Example pollutant</dt><dd>{DELHI_SAMPLE.pollutant}</dd></dl>
        <button className="text-button" onClick={onShowSample}>Explore sample AQI <ArrowRight size={16} aria-hidden="true" /></button>
      </aside>
    </div>
  );
}
