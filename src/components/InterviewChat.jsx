'use client';

/**
 * components/InterviewChat.jsx
 * Real-time chat interface for the mock interview Q&A session.
 * Displays AI questions and user answers as chat bubbles with feedback cards.
 */

import { useState, useRef, useEffect } from 'react';
import { Send, StopCircle, Bot, User, Loader2 } from 'lucide-react';
import FeedbackCard from './FeedbackCard';

const MAX_QUESTIONS = 7;

function TypingIndicator() {
  return (
    <div className="flex items-end gap-3">
      <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-indigo-600 shadow-md">
        <Bot className="h-4 w-4 text-white" />
      </div>
      <div className="flex items-center gap-1.5 px-4 py-3 rounded-2xl rounded-bl-sm bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/60 shadow-sm">
        <span className="h-2 w-2 rounded-full bg-violet-400 animate-bounce [animation-delay:-0.3s]" />
        <span className="h-2 w-2 rounded-full bg-violet-400 animate-bounce [animation-delay:-0.15s]" />
        <span className="h-2 w-2 rounded-full bg-violet-400 animate-bounce" />
      </div>
    </div>
  );
}

export default function InterviewChat({
  messages,         // Array of { role: 'ai' | 'user', content: string, feedback?: object }
  onSendAnswer,     // (answer: string) => void
  isLoading,        // Whether AI is "thinking"
  questionCount,    // Current question number
  onEndInterview,   // () => void — called when user ends early
}) {
  const [input, setInput] = useState('');
  const bottomRef = useRef(null);
  const textareaRef = useRef(null);

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSend = () => {
    const trimmed = input.trim();
    if (!trimmed || isLoading) return;
    onSendAnswer(trimmed);
    setInput('');
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleTextareaInput = (e) => {
    setInput(e.target.value);
    // Auto-resize textarea
    e.target.style.height = 'auto';
    e.target.style.height = `${Math.min(e.target.scrollHeight, 200)}px`;
  };

  const progress = Math.min((questionCount / MAX_QUESTIONS) * 100, 100);

  return (
    <div className="flex flex-col h-full">
      {/* Progress bar header */}
      <div className="flex-shrink-0 px-4 py-3 border-b border-slate-200 dark:border-slate-700/60 bg-white/60 dark:bg-slate-900/60 backdrop-blur-sm">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-slate-600 dark:text-slate-400">
            Question {Math.min(questionCount, MAX_QUESTIONS)} of {MAX_QUESTIONS}
          </span>
          <button
            onClick={onEndInterview}
            className="flex items-center gap-1.5 text-sm text-rose-500 hover:text-rose-600 dark:hover:text-rose-400 transition-colors"
          >
            <StopCircle className="h-4 w-4" />
            End Interview
          </button>
        </div>
        <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-violet-500 to-indigo-500 transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Messages list */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin">
        {messages.map((msg, idx) => (
          <div key={idx}>
            {msg.role === 'ai' ? (
              // AI bubble
              <div className="flex items-end gap-3">
                <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-indigo-600 shadow-md">
                  <Bot className="h-4 w-4 text-white" />
                </div>
                <div className="max-w-[80%] px-4 py-3 rounded-2xl rounded-bl-sm bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/60 shadow-sm">
                  <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                </div>
              </div>
            ) : (
              // User bubble
              <div className="flex items-end gap-3 flex-row-reverse">
                <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-slate-600 to-slate-700 dark:from-slate-500 dark:to-slate-600 shadow-md">
                  <User className="h-4 w-4 text-white" />
                </div>
                <div className="max-w-[80%]">
                  <div className="px-4 py-3 rounded-2xl rounded-br-sm bg-gradient-to-br from-violet-600 to-indigo-600 shadow-md shadow-violet-500/20">
                    <p className="text-sm text-white leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                  </div>
                  {/* Feedback card below user message */}
                  {msg.feedback && (
                    <FeedbackCard
                      feedback={msg.feedback}
                      questionNumber={msg.questionNumber}
                    />
                  )}
                </div>
              </div>
            )}
          </div>
        ))}

        {/* Typing indicator */}
        {isLoading && <TypingIndicator />}

        <div ref={bottomRef} />
      </div>

      {/* Input area */}
      <div className="flex-shrink-0 p-4 border-t border-slate-200 dark:border-slate-700/60 bg-white/60 dark:bg-slate-900/60 backdrop-blur-sm">
        <div className="flex items-end gap-3">
          <div className="flex-1 relative">
            <textarea
              ref={textareaRef}
              value={input}
              onChange={handleTextareaInput}
              onKeyDown={handleKeyDown}
              placeholder="Type your answer... (Enter to send, Shift+Enter for new line)"
              rows={1}
              disabled={isLoading}
              className="w-full resize-none px-4 py-3 pr-12 rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-violet-500 dark:focus:border-violet-500 disabled:opacity-50 transition-colors text-sm leading-relaxed"
              style={{ minHeight: '50px', maxHeight: '200px' }}
            />
          </div>
          <button
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-500/30 hover:shadow-violet-500/50 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200 hover:scale-105 active:scale-95"
            aria-label="Send answer"
          >
            {isLoading ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              <Send className="h-5 w-5" />
            )}
          </button>
        </div>
        <p className="mt-2 text-center text-xs text-slate-400 dark:text-slate-500">
          Press <kbd className="px-1 py-0.5 rounded bg-slate-100 dark:bg-slate-700 text-xs font-mono">Enter</kbd> to send · <kbd className="px-1 py-0.5 rounded bg-slate-100 dark:bg-slate-700 text-xs font-mono">Shift+Enter</kbd> for new line
        </p>
      </div>
    </div>
  );
}
