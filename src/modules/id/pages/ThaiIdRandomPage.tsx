import { useState } from 'react'
import {
  createIdSlots,
  createRandomThaiIdDigits,
} from '../../common/functions/randomizers'
import {
  formatThaiCitizenId,
  isValidThaiCitizenId,
} from '../../common/functions/validate'
import { IdDigitDisplay } from '../components/IdDigitDisplay'

type ThaiIdRandomPageProps = {
  onBack: () => void
}

const wait = (ms: number): Promise<void> =>
  new Promise((resolve) => {
    window.setTimeout(resolve, ms)
  })

const randomDigitText = (): string => String(Math.floor(Math.random() * 10))

export function ThaiIdRandomPage({ onBack }: ThaiIdRandomPageProps) {
  const [digitSlots, setDigitSlots] = useState<string[]>(createIdSlots)
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const [latestId, setLatestId] = useState('')
  const [isRunning, setIsRunning] = useState(false)
  const [copyState, setCopyState] = useState('')

  const animateDigits = async (finalDigits: number[]) => {
    for (let index = 0; index < finalDigits.length; index += 1) {
      setActiveIndex(index)

      for (let spin = 0; spin < 8; spin += 1) {
        setDigitSlots((prev) => {
          const next = [...prev]
          next[index] = randomDigitText()
          return next
        })
        await wait(35)
      }

      setDigitSlots((prev) => {
        const next = [...prev]
        next[index] = String(finalDigits[index])
        return next
      })

      await wait(45)
    }

    setActiveIndex(null)
  }

  const handleGenerate = async () => {
    if (isRunning) {
      return
    }

    setCopyState('')
    setIsRunning(true)

    const finalDigits = createRandomThaiIdDigits()
    await animateDigits(finalDigits)

    const formatted = formatThaiCitizenId(finalDigits)
    const plain = finalDigits.join('')
    const isValid = isValidThaiCitizenId(plain)

    setLatestId(formatted)
    setCopyState(isValid ? 'ผ่านสูตร checksum มาตรฐาน' : 'ผลลัพธ์ผิดรูปแบบ')
    setIsRunning(false)
  }

  const handleCopy = async () => {
    if (!latestId) {
      setCopyState('ยังไม่มีเลขให้คัดลอก')
      return
    }

    try {
      await navigator.clipboard.writeText(latestId)
      setCopyState('คัดลอกเรียบร้อยแล้ว')
    } catch {
      setCopyState('คัดลอกไม่สำเร็จ กรุณาลองใหม่')
    }
  }

  return (
    <section className="page-content">
      <button type="button" className="back-button" onClick={onBack}>
        ← กลับเมนูหลัก
      </button>

      <h2>สุ่มเลขบัตรประชาชน</h2>
      <p className="page-subtitle">
        สุ่มเลข 13 หลักแบบ 1-4-5-2-1 และคำนวณเลขหลักตรวจสอบให้ถูกต้องตามมาตรฐาน
      </p>

      <article className="id-card">
        <header>
          <small>เลขประจำตัวประชาชน</small>
          <h3>Identification Number</h3>
        </header>

        <IdDigitDisplay digits={digitSlots} activeIndex={activeIndex} />

        <p className="id-note">รูปแบบ: X-XXXX-XXXXX-XX-X (หลักสุดท้ายคือ checksum)</p>

        <div className="button-row">
          <button
            type="button"
            className="primary-button"
            disabled={isRunning}
            onClick={handleGenerate}
          >
            {isRunning ? 'กำลังสุ่ม...' : 'สุ่มเลขบัตร'}
          </button>

          <button type="button" className="ghost-button" onClick={handleCopy}>
            คัดลอกเลข
          </button>
        </div>

        <p className="status-text">{copyState || 'สร้างขึ้นเพื่อใช้ทดสอบระบบเท่านั้น เลขที่ได้ไม่ใช่บุคคลจริง'}</p>
      </article>
    </section>
  )
}
