/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  MessageSquare, 
  GraduationCap, 
  Utensils, 
  Cloud, 
  Home, 
  Gamepad2, 
  ChevronRight,
  Star,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Mic,
  MicOff,
  PenTool,
  RefreshCw,
  ListChecks,
  Trophy,
  XCircle
} from 'lucide-react';
import { Level, Topic, LearningData, Feedback } from './types';
import { initialData } from './data';
import { generateLearningData, evaluatePractice } from './services/gemini';

const LEVELS: Level[] = ['A1', 'A2', 'B1'];
const TOPICS: Topic[] = ['Daily life', 'Food', 'Weather', 'School', 'Hobbies', 'Daily Routine'];

const TOPIC_ICONS: Record<Topic, any> = {
  'Daily life': Home,
  'Food': Utensils,
  'Weather': Cloud,
  'School': GraduationCap,
  'Hobbies': Gamepad2,
  'Daily Routine': RefreshCw
};

export default function App() {
  const [level, setLevel] = useState<Level>('A1');
  const [topic, setTopic] = useState<Topic>('Food');
  const [activeTab, setActiveTab] = useState<'learn' | 'practice' | 'quiz'>('learn');
  const [data, setData] = useState<LearningData | null>(initialData[0]);
  const [loading, setLoading] = useState(false);
  const [evaluating, setEvaluating] = useState(false);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const recognitionRef = useRef<any>(null);
  
  // Practice state
  const [selectedQuestion, setSelectedQuestion] = useState<string>('');
  const [speakingAnswer, setSpeakingAnswer] = useState('');
  const [writingAnswer, setWritingAnswer] = useState('');

  // Quiz state
  const [currentQuizIdx, setCurrentQuizIdx] = useState(0);
  const [selectedQuizAnswer, setSelectedQuizAnswer] = useState<string | null>(null);
  const [showQuizExplanation, setShowQuizExplanation] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const playSound = (type: 'correct' | 'incorrect') => {
    const audio = new Audio(
      type === 'correct' 
        ? 'https://cdn.pixabay.com/audio/2021/08/04/audio_bbd1614906.mp3' 
        : 'https://cdn.pixabay.com/audio/2022/03/10/audio_c3527e30c2.mp3'
    );
    audio.play().catch(e => console.error("Audio play failed", e));
  };

  const handleQuizAnswer = (answer: string) => {
    if (selectedQuizAnswer || !data?.quiz) return;
    
    setSelectedQuizAnswer(answer);
    setShowQuizExplanation(true);
    
    if (answer === data.quiz[currentQuizIdx].correctAnswer) {
      setQuizScore(prev => prev + 1);
      playSound('correct');
    } else {
      playSound('incorrect');
    }
  };

  const nextQuizQuestion = () => {
    if (!data?.quiz) return;
    if (currentQuizIdx < data.quiz.length - 1) {
      setCurrentQuizIdx(prev => prev + 1);
      setSelectedQuizAnswer(null);
      setShowQuizExplanation(false);
    } else {
      setQuizFinished(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuizIdx(0);
    setSelectedQuizAnswer(null);
    setShowQuizExplanation(false);
    setQuizScore(0);
    setQuizFinished(false);
  };

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const result = await generateLearningData(level, topic);
        setData(result);
        if (result.questions.length > 0) {
          setSelectedQuestion(result.questions[0]);
        }
      } catch (error) {
        console.error("Failed to fetch data", error);
      } finally {
        setLoading(false);
      }
    };

    // Check if we have initial data for this combination
    const existingInitial = initialData.find(d => d.level === level && d.topic === topic);
    
    if (existingInitial) {
      setData(existingInitial);
      setSelectedQuestion(existingInitial.questions[0]);
    } else {
      fetchData();
    }
  }, [level, topic]);

  const handleEvaluate = async () => {
    if (!speakingAnswer || !writingAnswer) return;
    setEvaluating(true);
    try {
      const questionToEvaluate = data?.speakingTask?.question || selectedQuestion;
      const result = await evaluatePractice(questionToEvaluate, speakingAnswer, writingAnswer);
      setFeedback(result);
    } catch (error) {
      console.error("Evaluation failed", error);
    } finally {
      setEvaluating(false);
    }
  };

  const resetPractice = () => {
    setSpeakingAnswer('');
    setWritingAnswer('');
    setFeedback(null);
  };

  const toggleRecording = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
      console.error("Speech recognition is not supported in this browser.");
      return;
    }

    if (isRecording) {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      setIsRecording(true);
    };

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setSpeakingAnswer(prev => prev + (prev ? ' ' : '') + transcript);
    };

    recognition.onerror = (event: any) => {
      console.error("Speech recognition error", event.error);
      setIsRecording(false);
    };

    recognition.onend = () => {
      setIsRecording(false);
    };

    recognitionRef.current = recognition;
    recognition.start();
  };

  return (
    <div className="min-h-screen bg-brand-light text-[#2D2D2D] font-sans">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-white/90 backdrop-blur-md border-b border-brand/10 px-6 py-4 shadow-sm">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="bg-linear-to-br from-brand to-brand-dark p-2 rounded-xl shadow-md">
              <BookOpen className="text-white w-6 h-6" />
            </div>
            <h1 className="text-2xl font-serif font-bold tracking-tight text-brand-dark">LingoLift</h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex bg-white/50 p-1 rounded-xl border border-brand/10">
              {LEVELS.map((l) => (
                <button
                  key={l}
                  onClick={() => setLevel(l)}
                  className={`px-4 py-1.5 rounded-lg text-sm font-bold transition-all ${
                    level === l 
                      ? 'bg-brand text-white shadow-md' 
                      : 'text-brand/60 hover:text-brand hover:bg-brand/5'
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>

            <div className="h-6 w-px bg-brand/10 hidden md:block" />

            <div className="flex flex-wrap gap-2">
              {TOPICS.map((t) => {
                const Icon = TOPIC_ICONS[t];
                return (
                  <button
                    key={t}
                    onClick={() => setTopic(t)}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-sm font-bold transition-all ${
                      topic === t
                        ? 'bg-accent text-white shadow-md'
                        : 'bg-white/50 text-brand/60 hover:bg-brand/10 border border-brand/5'
                    }`}
                  >
                    <Icon size={16} />
                    {t}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8">
        {/* Tabs */}
        <div className="flex items-center justify-center gap-8 border-b border-brand/10 mb-12">
          <button
            onClick={() => setActiveTab('learn')}
            className={`pb-4 text-lg font-bold transition-all relative ${
              activeTab === 'learn' ? 'text-brand' : 'text-brand/40'
            }`}
          >
            Learn & Explore
            {activeTab === 'learn' && (
              <motion.div layoutId="tab" className="absolute bottom-0 left-0 right-0 h-1 bg-brand rounded-t-full" />
            )}
          </button>
          <button
            onClick={() => setActiveTab('practice')}
            className={`pb-4 text-lg font-bold transition-all relative ${
              activeTab === 'practice' ? 'text-brand' : 'text-brand/40'
            }`}
          >
            Daily Practice
            {activeTab === 'practice' && (
              <motion.div layoutId="tab" className="absolute bottom-0 left-0 right-0 h-1 bg-brand rounded-t-full" />
            )}
          </button>
          <button
            onClick={() => {
              setActiveTab('quiz');
              resetQuiz();
            }}
            className={`pb-4 text-lg font-bold transition-all relative ${
              activeTab === 'quiz' ? 'text-brand' : 'text-brand/40'
            }`}
          >
            Quiz
            {activeTab === 'quiz' && (
              <motion.div layoutId="tab" className="absolute bottom-0 left-0 right-0 h-1 bg-brand rounded-t-full" />
            )}
          </button>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-6">
            <div className="relative">
              <div className="w-16 h-16 border-4 border-brand/20 border-t-brand rounded-full animate-spin" />
              <div className="absolute inset-0 flex items-center justify-center">
                <BookOpen className="text-brand w-6 h-6 animate-pulse" />
              </div>
            </div>
            <p className="text-brand font-bold text-xl animate-pulse">Preparing your lesson...</p>
          </div>
        ) : (
          <AnimatePresence mode="wait">
            {activeTab === 'learn' ? (
              <motion.div
                key="learn"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="grid grid-cols-1 lg:grid-cols-3 gap-8"
              >
                {/* Vocabulary */}
                <section className="lg:col-span-2 space-y-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Star className="text-accent" size={20} />
                    <h2 className="text-xl font-serif font-bold">Vocabulary</h2>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {data?.vocabulary.map((vocab, idx) => (
                      <div key={idx} className="bg-white p-5 rounded-2xl border border-brand/10 hover:border-brand hover:shadow-lg hover:shadow-brand/5 transition-all group">
                        <div className="flex justify-between items-start mb-1">
                          <div>
                            <h3 className="text-lg font-bold text-brand-dark">{vocab.word}</h3>
                            {vocab.ipa && <span className="text-xs text-brand/50 font-mono">{vocab.ipa}</span>}
                          </div>
                          {vocab.audioUrl && (
                            <button 
                              onClick={() => {
                                const audio = new Audio(vocab.audioUrl);
                                audio.play();
                              }}
                              className="p-2 rounded-xl bg-brand-light text-brand hover:bg-brand hover:text-white transition-all shadow-sm"
                            >
                              <Mic size={14} />
                            </button>
                          )}
                        </div>
                        <p className="text-sm text-brand/60 mb-3 italic">{vocab.meaning}</p>
                        <div className="bg-brand-light/50 p-3 rounded-xl text-sm text-[#4A4A4A] border border-brand/5">
                          "{vocab.example}"
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="pt-8">
                    <div className="flex items-center gap-2 mb-6">
                      <MessageSquare className="text-brand" size={20} />
                      <h2 className="text-xl font-serif font-bold">Idea Support</h2>
                    </div>
                    <div className="space-y-3">
                      {data?.ideas.map((idea, idx) => (
                        <div key={idx} className="flex items-start gap-3 p-4 bg-white/80 backdrop-blur-sm rounded-2xl border border-brand/10 shadow-sm hover:shadow-md transition-all">
                          <div className="mt-1 bg-linear-to-br from-brand to-brand-dark text-white text-[10px] font-bold w-5 h-5 rounded-lg flex items-center justify-center flex-shrink-0 shadow-sm">
                            {idx + 1}
                          </div>
                          <p className="text-brand-dark/80 font-medium">{idea}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </section>

                {/* Questions */}
                <aside className="space-y-6">
                  <div className="bg-white/60 backdrop-blur-md p-6 rounded-3xl sticky top-28 border border-brand/10 shadow-sm">
                    <h2 className="text-xl font-serif font-bold mb-4 text-brand-dark">Practice Questions</h2>
                    <p className="text-sm text-brand/60 mb-6">Try answering these questions to improve your speaking and writing.</p>
                    <div className="space-y-4">
                      {data?.questions.map((q, idx) => (
                        <button
                          key={idx}
                          onClick={() => {
                            setSelectedQuestion(q);
                            setActiveTab('practice');
                            resetPractice();
                          }}
                          className="w-full text-left p-4 bg-white rounded-2xl border border-brand/5 hover:border-brand hover:shadow-md transition-all group flex items-center justify-between"
                        >
                          <span className="text-sm font-bold text-brand-dark/70 group-hover:text-brand">{q}</span>
                          <ChevronRight size={16} className="text-brand/30 group-hover:text-brand" />
                        </button>
                      ))}
                    </div>
                  </div>
                </aside>
              </motion.div>
            ) : activeTab === 'practice' ? (
              <motion.div
                key="practice"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="max-w-3xl mx-auto space-y-8"
              >
                {/* Question Selector */}
                <div className="bg-linear-to-br from-brand to-brand-dark text-white p-8 rounded-[2rem] shadow-xl relative overflow-hidden">
                  <div className="relative z-10">
                    <span className="text-xs font-bold uppercase tracking-widest opacity-70 mb-2 block">Current Question</span>
                    <h2 className="text-2xl font-serif font-bold mb-6 leading-tight">{selectedQuestion || "Select a question from the Learn tab"}</h2>
                    <div className="flex gap-3">
                      <button 
                        onClick={() => {
                          const idx = data?.questions.indexOf(selectedQuestion) ?? 0;
                          const nextIdx = (idx + 1) % (data?.questions.length ?? 1);
                          setSelectedQuestion(data?.questions[nextIdx] ?? '');
                          resetPractice();
                        }}
                        className="text-xs font-bold bg-white/20 hover:bg-white/30 px-4 py-2 rounded-xl transition-all flex items-center gap-2 backdrop-blur-sm"
                      >
                        <RefreshCw size={14} /> Next Question
                      </button>
                      {(data?.speakingTask?.sampleAnswer || data?.writingTask?.sampleAnswer) && (
                        <button 
                          onClick={() => {
                            if (data.speakingTask) setSpeakingAnswer(data.speakingTask.sampleAnswer);
                            if (data.writingTask) setWritingAnswer(data.writingTask.sampleAnswer);
                          }}
                          className="text-xs font-bold bg-highlight text-brand-dark hover:bg-highlight/90 px-4 py-2 rounded-xl transition-all flex items-center gap-2 shadow-lg"
                        >
                          <Star size={14} /> Use Sample Answer
                        </button>
                      )}
                    </div>
                  </div>
                  <div className="absolute -right-10 -bottom-10 opacity-10">
                    <MessageSquare size={240} />
                  </div>
                </div>

                {/* Inputs */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <label className="flex items-center gap-2 text-sm font-bold text-brand">
                        <Mic size={16} /> Speaking Answer
                      </label>
                      <button
                        onClick={toggleRecording}
                        className={`flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold transition-all ${
                          isRecording 
                            ? 'bg-red-500 text-white animate-pulse' 
                            : 'bg-brand text-white hover:bg-brand-dark'
                        }`}
                      >
                        {isRecording ? <><MicOff size={12} /> Stop Recording</> : <><Mic size={12} /> Start Speaking</>}
                      </button>
                    </div>
                    <textarea
                      value={speakingAnswer}
                      onChange={(e) => setSpeakingAnswer(e.target.value)}
                      placeholder="Click 'Start Speaking' or type what you would say..."
                      className="w-full h-40 p-4 rounded-2xl border border-[#E5E5E5] focus:ring-2 focus:ring-brand focus:border-transparent outline-none resize-none bg-white transition-all"
                    />
                    <p className="text-[10px] text-[#8E8E8E]">
                      {isRecording ? "Listening... Speak clearly into your microphone." : "Tip: Use the 'Start Speaking' button to practice your pronunciation."}
                    </p>
                  </div>
                  <div className="space-y-3">
                    <label className="flex items-center gap-2 text-sm font-bold text-brand">
                      <PenTool size={16} /> Writing Answer
                    </label>
                    <textarea
                      value={writingAnswer}
                      onChange={(e) => setWritingAnswer(e.target.value)}
                      placeholder={data?.writingTask?.instruction || "Write your answer here..."}
                      className="w-full h-40 p-4 rounded-2xl border border-[#E5E5E5] focus:ring-2 focus:ring-brand focus:border-transparent outline-none resize-none bg-white transition-all"
                    />
                    {data?.writingTask?.instruction && (
                      <p className="text-[10px] text-[#8E8E8E]">
                        Instruction: {data.writingTask.instruction}
                      </p>
                    )}
                  </div>
                </div>

                <button
                  onClick={handleEvaluate}
                  disabled={evaluating || !speakingAnswer || !writingAnswer}
                  className={`w-full py-4 rounded-2xl font-bold text-lg shadow-md transition-all flex items-center justify-center gap-2 ${
                    evaluating || !speakingAnswer || !writingAnswer
                      ? 'bg-[#E5E5E5] text-[#8E8E8E] cursor-not-allowed'
                      : 'bg-brand text-white hover:bg-brand-dark hover:shadow-lg active:scale-[0.98]'
                  }`}
                >
                  {evaluating ? (
                    <>
                      <Loader2 className="animate-spin" size={20} />
                      Evaluating...
                    </>
                  ) : (
                    <>
                      <CheckCircle2 size={20} />
                      Get Feedback
                    </>
                  )}
                </button>

                {/* Feedback Display */}
                {feedback && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="space-y-8 pt-4"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Speaking Feedback */}
                      <div className="bg-white p-6 rounded-3xl border border-brand/10 shadow-xl space-y-6">
                        <div className="flex items-center justify-between">
                          <h3 className="font-bold text-brand flex items-center gap-2">
                            <Mic size={18} /> Speaking Feedback
                          </h3>
                          <div className="flex gap-1">
                            {[1, 2, 3].map((_, i) => (
                              <div key={i} className="w-2 h-2 rounded-full bg-accent animate-pulse" style={{ animationDelay: `${i * 0.2}s` }} />
                            ))}
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-3 gap-2">
                          <div className="text-center p-3 bg-brand-light/50 rounded-2xl border border-brand/5">
                            <div className="text-[10px] font-bold uppercase text-brand/40 mb-1">Pron.</div>
                            <div className="font-bold text-brand-dark">{feedback.speaking.pronunciation}/10</div>
                          </div>
                          <div className="text-center p-3 bg-brand-light/50 rounded-2xl border border-brand/5">
                            <div className="text-[10px] font-bold uppercase text-brand/40 mb-1">Fluency</div>
                            <div className="font-bold text-brand-dark">{feedback.speaking.fluency}/10</div>
                          </div>
                          <div className="text-center p-3 bg-brand-light/50 rounded-2xl border border-brand/5">
                            <div className="text-[10px] font-bold uppercase text-brand/40 mb-1">Grammar</div>
                            <div className="font-bold text-brand-dark">{feedback.speaking.grammar}/10</div>
                          </div>
                        </div>

                        <div className="space-y-4">
                          <div className="p-4 bg-brand-light/30 rounded-2xl border border-dashed border-brand/20">
                            <p className="text-sm text-brand-dark/70 italic font-medium">"{feedback.speaking.feedback}"</p>
                          </div>
                          <div className="p-4 bg-white rounded-2xl border-2 border-brand/10 border-dashed">
                            <span className="text-[10px] font-bold uppercase text-brand/50 mb-1 block">Improved Answer</span>
                            <p className="text-sm text-brand font-bold leading-relaxed">{feedback.speaking.improvedAnswer}</p>
                          </div>
                        </div>
                      </div>

                      {/* Writing Feedback */}
                      <div className="bg-white p-6 rounded-3xl border border-brand/10 shadow-xl space-y-6">
                        <h3 className="font-bold text-brand flex items-center gap-2">
                          <PenTool size={18} /> Writing Feedback
                        </h3>
                        
                        <div className="space-y-4">
                          <div className="p-4 bg-brand-light/50 rounded-2xl border border-brand/10">
                            <span className="text-[10px] font-bold uppercase text-brand/50 mb-1 block">Mistakes</span>
                            <p className="text-sm text-brand-dark/80 font-medium">{feedback.writing.mistakesExplanation}</p>
                          </div>
                          
                          <div>
                            <span className="text-[10px] font-bold uppercase text-brand/50 mb-1 block">Better Vocabulary</span>
                            <div className="flex flex-wrap gap-2">
                              {feedback.writing.betterVocabulary.map((v, i) => (
                                <span key={i} className="px-3 py-1.5 bg-brand text-white text-xs font-bold rounded-xl shadow-sm">
                                  {v}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div className="p-4 bg-white rounded-2xl border-2 border-brand/10 border-dashed">
                            <span className="text-[10px] font-bold uppercase text-brand/50 mb-1 block">Improved Version</span>
                            <p className="text-sm text-brand font-bold leading-relaxed">{feedback.writing.improvedVersion}</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-center">
                      <button 
                        onClick={resetPractice}
                        className="text-sm text-[#8E8E8E] hover:text-brand flex items-center gap-2 transition-colors"
                      >
                        <RefreshCw size={14} /> Try another answer
                      </button>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="quiz"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="max-w-2xl mx-auto"
              >
                {!data?.quiz ? (
                  <div className="text-center py-20 bg-white rounded-3xl border border-[#E5E5E5]">
                    <AlertCircle className="w-12 h-12 text-[#8E8E8E] mx-auto mb-4" />
                    <p className="text-[#8E8E8E]">No quiz available for this topic yet.</p>
                  </div>
                ) : quizFinished ? (
                  <div className="bg-white p-10 rounded-3xl border border-brand/10 text-center shadow-xl">
                    <div className="w-24 h-24 bg-highlight/20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
                      <Trophy className="text-highlight w-12 h-12" />
                    </div>
                    <h2 className="text-3xl font-serif font-bold mb-2 text-brand-dark">Quiz Completed!</h2>
                    <p className="text-brand/60 mb-8 font-medium">You scored <span className="text-brand font-bold text-xl">{quizScore}</span> out of {data.quiz.length}</p>
                    <div className="flex flex-col gap-3">
                      <button 
                        onClick={resetQuiz}
                        className="w-full py-4 bg-brand text-white rounded-2xl font-bold hover:bg-brand-dark transition-all shadow-lg hover:shadow-brand/30"
                      >
                        Try Again
                      </button>
                      <button 
                        onClick={() => setActiveTab('learn')}
                        className="w-full py-4 bg-brand-light text-brand-dark rounded-2xl font-bold hover:bg-brand/10 transition-all"
                      >
                        Back to Lessons
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold text-[#8E8E8E] uppercase tracking-widest">
                        Question {currentQuizIdx + 1} of {data.quiz.length}
                      </span>
                      <div className="flex gap-1">
                        {data.quiz.map((_, i) => (
                          <div 
                            key={i} 
                            className={`h-1.5 rounded-full transition-all ${
                              i === currentQuizIdx ? 'w-8 bg-brand' : i < currentQuizIdx ? 'w-4 bg-brand/30' : 'w-4 bg-[#E5E5E5]'
                            }`} 
                          />
                        ))}
                      </div>
                    </div>

                    <div className="bg-white p-8 rounded-3xl border border-brand/10 shadow-lg">
                      <h3 className="text-xl font-bold mb-8 leading-relaxed text-brand-dark">
                        {data.quiz[currentQuizIdx].question}
                      </h3>
                      
                      <div className="space-y-3">
                        {data.quiz[currentQuizIdx].options.map((option, idx) => {
                          const isSelected = selectedQuizAnswer === option;
                          const isCorrect = option === data.quiz![currentQuizIdx].correctAnswer;
                          const showResult = selectedQuizAnswer !== null;
                          
                          let buttonClass = "w-full text-left p-4 rounded-2xl border-2 transition-all flex items-center justify-between font-bold ";
                          if (!showResult) {
                            buttonClass += isSelected 
                              ? "border-brand bg-brand-light text-brand shadow-md" 
                              : "border-brand/5 bg-brand-light/20 text-brand-dark/70 hover:border-brand/20 hover:bg-brand-light/40";
                          } else if (isCorrect) {
                            buttonClass += "border-green-500 bg-green-50 text-green-700 shadow-md";
                          } else if (isSelected && !isCorrect) {
                            buttonClass += "border-accent bg-accent/5 text-accent shadow-md";
                          } else {
                            buttonClass += "border-brand/5 bg-brand-light/10 text-brand-dark/30 opacity-50";
                          }

                          return (
                            <button
                              key={idx}
                              onClick={() => handleQuizAnswer(option)}
                              disabled={showResult}
                              className={buttonClass}
                            >
                              <span>{option}</span>
                              {showResult && isCorrect && <CheckCircle2 size={20} className="text-green-500" />}
                              {showResult && isSelected && !isCorrect && <XCircle size={20} className="text-accent" />}
                            </button>
                          );
                        })}
                      </div>

                      <AnimatePresence>
                        {showQuizExplanation && (
                          <motion.div 
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            className="mt-8 pt-8 border-t border-brand/10"
                          >
                            <div className={`p-5 rounded-2xl mb-6 border shadow-sm ${
                              selectedQuizAnswer === data.quiz[currentQuizIdx].correctAnswer 
                                ? 'bg-green-50 text-green-800 border-green-100' 
                                : 'bg-accent/5 text-accent border-accent/10'
                            }`}>
                              <div className="flex items-center gap-2 mb-2 font-bold text-sm">
                                <AlertCircle size={16} />
                                {selectedQuizAnswer === data.quiz[currentQuizIdx].correctAnswer ? 'Chính xác!' : 'Chưa đúng rồi!'}
                              </div>
                              <p className="text-sm leading-relaxed font-medium">
                                {data.quiz[currentQuizIdx].explanation}
                              </p>
                            </div>
                            
                            <button 
                              onClick={nextQuizQuestion}
                              className="w-full py-4 bg-brand text-white rounded-2xl font-bold hover:bg-brand-dark transition-all shadow-lg shadow-brand/20 flex items-center justify-center gap-2"
                            >
                              {currentQuizIdx === data.quiz.length - 1 ? 'Finish Quiz' : 'Next Question'}
                              <ChevronRight size={18} />
                            </button>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </main>

      <footer className="mt-20 border-t border-brand/10 py-12 px-6 bg-white/50 backdrop-blur-md">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 opacity-50">
            <BookOpen size={20} className="text-brand" />
            <span className="font-serif font-bold text-brand-dark">LingoLift</span>
          </div>
          <p className="text-sm text-brand/60 font-medium">Built for A1-B1 English learners. Keep practicing every day!</p>
          <div className="flex gap-6 text-brand/40 text-sm font-bold">
            <span className="hover:text-brand cursor-pointer transition-colors">Privacy</span>
            <span className="hover:text-brand cursor-pointer transition-colors">Terms</span>
            <span className="hover:text-brand cursor-pointer transition-colors">Support</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
