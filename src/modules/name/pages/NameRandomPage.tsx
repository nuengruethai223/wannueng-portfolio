import { useState } from 'react'
import {
  buildRandomName,
  createInitialNameResult,
  defaultNamePools,
  nameFieldLabels,
  randomThaiText,
} from '../../common/functions/randomizers'
import { validateNameOptions } from '../../common/functions/validate'
import type { NameField, NameOptions, NameResult } from '../../common/types'
import { NameSwitchRow } from '../components/NameSwitchRow'

type NameRandomPageProps = {
  onBack: () => void
}

const defaultOptions: NameOptions = {
  nickname: true,
  firstname: true,
  lastname: true,
}

const optionHint: Record<NameField, string> = {
  nickname: 'NICKNAME',
  firstname: 'FIRST NAME',
  lastname: 'LAST NAME',
}

const nameFields = Object.keys(nameFieldLabels) as NameField[]
const flashCycles = 10
const flashDelayMs = 65

const wait = (ms: number): Promise<void> =>
  new Promise((resolve) => {
    window.setTimeout(resolve, ms)
  })

export function NameRandomPage({ onBack }: NameRandomPageProps) {
  const [options, setOptions] = useState<NameOptions>(defaultOptions)
  const [result, setResult] = useState<NameResult>(createInitialNameResult)
  const [isRunning, setIsRunning] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  const toggleOption = (field: NameField, checked: boolean) => {
    setOptions((prev) => ({ ...prev, [field]: checked }))
  }

  const runFlicker = async (field: NameField, finalValue: string) => {
    for (let i = 0; i < flashCycles; i += 1) {
      setResult((prev) => ({
        ...prev,
        [field]: randomThaiText(Math.max(finalValue.length, 4)),
      }))
      await wait(flashDelayMs)
    }

    setResult((prev) => ({ ...prev, [field]: finalValue }))
  }

  const handleRandomize = async () => {
    if (isRunning) {
      return
    }

    const validationError = validateNameOptions(options)

    if (validationError) {
      setErrorMessage(validationError)
      return
    }

    setErrorMessage('')
    setIsRunning(true)

    try {
      const next = buildRandomName(options, defaultNamePools)
      const activeFields = nameFields.filter((field) => options[field])

      await Promise.all(activeFields.map((field) => runFlicker(field, next[field])))
    } finally {
      setIsRunning(false)
    }
  }

  return (
    <section className="page-content">
      <button type="button" className="back-button" onClick={onBack}>
        ← กลับเมนูหลัก
      </button>

      <h2>สุ่มชื่อ</h2>
      <p className="page-subtitle">เปิด/ปิดส่วนที่ต้องการสุ่ม แล้วกดปุ่มเดียวสุ่มพร้อมกัน</p>

      <div className="name-layout">
        <article className="name-result-card">
          <span className="result-chip">ผลลัพธ์การสุ่ม</span>
          {nameFields.map((field) => (
            <div key={field} className="result-row">
              <small>{nameFieldLabels[field]}</small>
              <p>{result[field]}</p>
            </div>
          ))}
        </article>

        <aside className="name-options-card">
          <h3>ตัวเลือกการสุ่ม</h3>
          <p>เปิด/ปิดส่วนที่ต้องการให้สุ่ม</p>

          {nameFields.map((field) => (
            <NameSwitchRow
              key={field}
              label={nameFieldLabels[field]}
              hint={optionHint[field]}
              checked={options[field]}
              onChange={(checked) => toggleOption(field, checked)}
            />
          ))}

          <button
            type="button"
            className="primary-button"
            disabled={isRunning}
            onClick={handleRandomize}
          >
            {isRunning ? 'กำลังสุ่ม...' : 'สุ่มชื่อ'}
          </button>

          {errorMessage && <p className="error-text">{errorMessage}</p>}
        </aside>
      </div>
    </section>
  )
}
