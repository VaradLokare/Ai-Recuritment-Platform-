type AppHeaderProps = {
  activeStep: number
}

const steps = ['Resume', 'Interview', 'Review']

export function AppHeader({ activeStep }: AppHeaderProps) {
  return (
    <header className="app-header">
      <div className="brand-lockup">
        <span className="brand-mark">A</span>
        <div>
          <strong>ApexHire AI</strong>
          <span>Autonomous candidate interview platform</span>
        </div>
      </div>
      <nav className="stepper" aria-label="Interview progress">
        {steps.map((step, index) => (
          <span className={index <= activeStep ? 'active' : ''} key={step}>
            {step}
          </span>
        ))}
      </nav>
    </header>
  )
}
