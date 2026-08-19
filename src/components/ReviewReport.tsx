import type { InterviewQuestion, InterviewReview } from '../types/interview'

type ReviewReportProps = {
  review: InterviewReview
  questions: InterviewQuestion[]
  onRestart: () => void
}

export function ReviewReport({ review, questions, onRestart }: ReviewReportProps) {
  return (
    <section className="panel review-panel">
      <div className="review-summary">
        <div>
          <span className="eyebrow">Step 3</span>
          <h2>AI interview review</h2>
          <p>{review.summary}</p>
        </div>
        <div className="score-card">
          <strong>{review.overallScore}</strong>
          <span>{review.recommendation}</span>
        </div>
      </div>

      <div className="review-grid">
        <article>
          <h3>Strengths</h3>
          <ul>
            {review.strengths.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
        <article>
          <h3>Improvements</h3>
          <ul>
            {review.improvements.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      </div>

      <div className="question-feedback">
        <h3>Question-by-question feedback</h3>
        {review.questionReviews.map((item) => {
          const question = questions.find((questionItem) => questionItem.id === item.questionId)

          return (
            <article key={item.questionId}>
              <div>
                <span>Question {item.questionId}</span>
                <strong>{question?.category}</strong>
              </div>
              <p>{item.feedback}</p>
              <b>{item.score}/100</b>
            </article>
          )
        })}
      </div>

      <button className="primary-button" type="button" onClick={onRestart}>
        Start new interview
      </button>
    </section>
  )
}
