import { useState } from 'react'
import { TextField } from '@mui/material'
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

const customInputStorageKey = 'name-random-custom-input-v1'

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

const createEmptyCustomInput = (): Record<NameField, string> => ({
  nickname: '',
  firstname: '',
  lastname: '',
})

const readCustomInputStorage = (): Record<NameField, string> => {
  if (typeof window === 'undefined') {
    return createEmptyCustomInput()
  }

  try {
    const raw = window.localStorage.getItem(customInputStorageKey)
    if (!raw) {
      return createEmptyCustomInput()
    }

    const parsed = JSON.parse(raw) as Partial<Record<NameField, unknown>>
    const fallback = createEmptyCustomInput()

    return {
      nickname:
        typeof parsed.nickname === 'string' ? parsed.nickname : fallback.nickname,
      firstname:
        typeof parsed.firstname === 'string'
          ? parsed.firstname
          : fallback.firstname,
      lastname:
        typeof parsed.lastname === 'string' ? parsed.lastname : fallback.lastname,
    }
  } catch {
    return createEmptyCustomInput()
  }
}

const wait = (ms: number): Promise<void> =>
  new Promise((resolve) => {
    window.setTimeout(resolve, ms)
  })

export function NameRandomPage({ onBack }: NameRandomPageProps) {
  const [options, setOptions] = useState<NameOptions>(defaultOptions)
  const [customInput, setCustomInput] = useState<Record<NameField, string>>(
    readCustomInputStorage,
  )
  const [result, setResult] = useState<NameResult>(createInitialNameResult)
  const [isRunning, setIsRunning] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [saveMessage, setSaveMessage] = useState('')

  const toggleOption = (field: NameField, checked: boolean) => {
    setOptions((prev) => ({ ...prev, [field]: checked }))
  }

  const updateCustomInput = (field: NameField, value: string) => {
    setCustomInput((prev) => ({ ...prev, [field]: value }))
  }

  const parseCustomPool = (raw: string): string[] =>
    raw
      .split(/[,\n]/)
      .map((item) => item.trim())
      .filter(Boolean)

  const handleSaveCustomInput = () => {
    try {
      window.localStorage.setItem(customInputStorageKey, JSON.stringify(customInput))
      setSaveMessage('บันทึกข้อมูลเรียบร้อยแล้ว')
    } catch {
      setSaveMessage('บันทึกไม่สำเร็จ กรุณาลองใหม่')
    }
  }

  const runFlicker = async (field: NameField, finalValue: string) => {
    const flashCycles = 10

    for (let i = 0; i < flashCycles; i += 1) {
      setResult((prev) => ({
        ...prev,
        [field]: randomThaiText(Math.max(finalValue.length, 4)),
      }))
      await wait(65)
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

    const customPools = {
      nickname: parseCustomPool(customInput.nickname),
      firstname: parseCustomPool(customInput.firstname),
      lastname: parseCustomPool(customInput.lastname),
    }

    const next = buildRandomName(options, {
      nickname:
        customPools.nickname.length > 0
          ? customPools.nickname
          : defaultNamePools.nickname,
      firstname:
        customPools.firstname.length > 0
          ? customPools.firstname
          : defaultNamePools.firstname,
      lastname:
        customPools.lastname.length > 0
          ? customPools.lastname
          : defaultNamePools.lastname,
    })
    const activeFields = (Object.keys(options) as NameField[]).filter(
      (field) => options[field],
    )

    await Promise.all(activeFields.map((field) => runFlicker(field, next[field])))

    setIsRunning(false)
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
          {(Object.keys(nameFieldLabels) as NameField[]).map((field) => (
            <div key={field} className="result-row">
              <small>{nameFieldLabels[field]}</small>
              <p>{result[field]}</p>
            </div>
          ))}
        </article>

        <aside className="name-options-card">
          <h3>ตัวเลือกการสุ่ม</h3>
          <p>เปิด/ปิดส่วนที่ต้องการให้สุ่ม</p>

          {(Object.keys(nameFieldLabels) as NameField[]).map((field) => (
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

      {/* <article className="name-input-card">
        <p className="name-input-title">ข้อมูลชื่อแบบกำหนดเอง</p>
        <p className="name-input-desc">คั่นหลายค่าด้วย , หรือขึ้นบรรทัดใหม่ แล้วกดบันทึก</p>

        <div className="name-input-grid">
          {(Object.keys(nameFieldLabels) as NameField[]).map((field) => (
            <TextField
              key={field}
              label={nameFieldLabels[field]}
              value={customInput[field]}
              onChange={(event) => updateCustomInput(field, event.target.value)}
              fullWidth
              size="small"
              margin="dense"
              placeholder={`เช่น ${nameFieldLabels[field]} A, ${nameFieldLabels[field]} B`}
            />
          ))}
        </div>

        <div className="name-input-actions">
          <button type="button" className="ghost-button" onClick={handleSaveCustomInput}>
            บันทึก
          </button>
          <span className="save-text">{saveMessage || 'ค่าจะถูกจำข้ามการรีเฟรชหน้า'}</span>
        </div>
      </article> */}
    </section>
  )
}
