type IdDigitDisplayProps = {
  digits: string[]
  activeIndex: number | null
}

const dividerIndexes = new Set([0, 4, 9, 11])

export function IdDigitDisplay({ digits, activeIndex }: IdDigitDisplayProps) {
  return (
    <div className="id-digit-grid" aria-live="polite">
      {digits.map((digit, index) => (
        <div key={`${index}-${digit}`} className="id-digit-wrap">
          <span className={`id-digit-box ${activeIndex === index ? 'is-spinning' : ''}`}>
            {digit}
          </span>
          {dividerIndexes.has(index) && <span className="id-divider">-</span>}
        </div>
      ))}
    </div>
  )
}
