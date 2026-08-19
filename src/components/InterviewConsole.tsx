import { useState } from 'react'
import type { InterviewAnswer, InterviewQuestion } from '../types/interview'

type SpeechRecognitionInstance = {
  lang: string
  interimResults: boolean
  onresult: (event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void
  onend: () => void
  start: () => void
}

type SpeechRecognitionConstructor = new () => SpeechRecognitionInstance

type InterviewConsoleProps = {
  questions: InterviewQuestion[]
  activeQuestion: number
  answers: InterviewAnswer[]
  onAnswerChange: (questionId: number, answer: string) => void
  onActiveQuestionChange: (index: number) => void
  onFinish: () => void
}

export function InterviewConsole({
  questions,
  activeQuestion,
  answers,
  onAnswerChange,
  onActiveQuestionChange,
  onFinish,
}: InterviewConsoleProps) {
  const [isListening, setIsListening] = useState(false)
  const question = questions[activeQuestion]
  const answer = answers.find((item) => item.questionId === question.id)?.answer ?? ''
  const answeredCount = answers.filter((item) => item.answer.trim().length > 0).length

  const listenToAnswer = () => {
    const speechWindow = window as typeof window & { SpeechRecognition?: SpeechRecognitionConstructor; webkitSpeechRecognition?: SpeechRecognitionConstructor }
    const SpeechRecognition = speechWindow.SpeechRecognition ?? speechWindow.webkitSpeechRecognition
    if (!SpeechRecognition) return

    const recognition = new SpeechRecognition()
    recognition.lang = 'en-US'
    recognition.interimResults = false
    setIsListening(true)
    recognition.onresult = (event) => {
      const transcript = Array.from(event.results).map((result) => result[0].transcript).join(' ')
      onAnswerChange(question.id, `${answer}${answer ? ' ' : ''}${transcript}`)
    }
    recognition.onend = () => setIsListening(false)
    recognition.start()
  }

  return (
    <section className="panel interview-panel">
      <div className="interview-room-header">
        <div className="panel-heading">
          <span className="eyebrow">Step 2 · Live assessment</span>
          <h2>AI interview room</h2>
          <p>The interview adapts to resume skills and records each answer for final analysis.</p>
        </div>
        <div className="interview-progress-card">
          <strong>{answeredCount}/{questions.length}</strong>
          <span>answered</span>
          <div><i style={{ width: `${(answeredCount / questions.length) * 100}%` }} /></div>
        </div>
      </div>

      <div className="interview-grid">
        <aside className="question-list">
          <div className="question-list-heading"><span>Interview plan</span><strong>{questions.length} questions</strong></div>
          {questions.map((item, index) => (
            <button
              className={`${index === activeQuestion ? 'active' : ''} ${answers.some((answerItem) => answerItem.questionId === item.id && answerItem.answer.trim()) ? 'answered' : ''}`}
              key={item.id}
              type="button"
              onClick={() => onActiveQuestionChange(index)}
            >
              <b>{index + 1}</b>
              <span><small>{item.category}</small><strong>Question {item.id}</strong></span>
              <i aria-hidden="true" />
            </button>
          ))}
        </aside>

        <div className="question-stage">
          <div className="question-stage-topline"><span>Question {activeQuestion + 1} of {questions.length}</span><span>{question.category} evaluation</span></div>
          <div className="ai-message">
            <span className="ai-message-label"><i /> AI interviewer asks</span>
            <h3>{question.prompt}</h3>
            <p>Evaluation focus: {question.focus}</p>
          </div>
          <label>
            <span className="answer-label"><span>Your answer</span><small>Be specific and use real examples</small></span>
            <textarea
              value={answer}
              onChange={(event) => onAnswerChange(question.id, event.target.value)}
              placeholder="Type the candidate's answer here..."
            />
          </label>
          <div className="voice-answer-row">
            <button type="button" className={isListening ? 'listening' : ''} onClick={listenToAnswer}>
              {isListening ? 'Listening...' : 'Use microphone'}
            </button>
            <span>{isListening ? 'Speak clearly. Your answer will be added here.' : 'You can type or answer with your voice.'}</span>
          </div>
          <div className="interview-actions">
            <button className="previous-question" type="button" onClick={() => onActiveQuestionChange(Math.max(activeQuestion - 1, 0))} disabled={activeQuestion === 0}>Previous</button>
            <button
              className="next-question"
              type="button"
              onClick={() => onActiveQuestionChange(Math.min(activeQuestion + 1, questions.length - 1))}
              disabled={activeQuestion === questions.length - 1}
            >
              Next question
            </button>
            <button className="primary-button analyze-button" type="button" onClick={onFinish} disabled={answeredCount === 0}>
              Analyze interview
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
