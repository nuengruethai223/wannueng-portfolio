import type { NameOptions } from '../types'

export const hasAtLeastOneNameOption = (options: NameOptions): boolean =>
  Object.values(options).some(Boolean)

export const validateNameOptions = (options: NameOptions): string | null => {
  if (!hasAtLeastOneNameOption(options)) {
    return 'กรุณาเปิดอย่างน้อย 1 ตัวเลือกก่อนสุ่มชื่อ'
  }

  return null
}

export const computeThaiIdChecksum = (firstTwelveDigits: number[]): number => {
  if (firstTwelveDigits.length !== 12) {
    throw new Error('ต้องมี 12 หลักแรกสำหรับคำนวณ checksum')
  }

  const sum = firstTwelveDigits.reduce((acc, digit, index) => {
    if (!Number.isInteger(digit) || digit < 0 || digit > 9) {
      throw new Error('ข้อมูลตัวเลขไม่ถูกต้องสำหรับคำนวณ checksum')
    }

    const weight = 13 - (index + 1)
    return acc + digit * weight
  }, 0)

  return (11 - (sum % 11)) % 10
}

export const isValidThaiCitizenId = (id: string): boolean => {
  const onlyDigits = id.replace(/\D/g, '')

  if (!/^\d{13}$/.test(onlyDigits)) {
    return false
  }

  const digits = onlyDigits.split('').map(Number)
  const expectedChecksum = computeThaiIdChecksum(digits.slice(0, 12))

  return digits[12] === expectedChecksum
}

export const formatThaiCitizenId = (digits: number[]): string => {
  if (digits.length !== 13) {
    return ''
  }

  return `${digits[0]}-${digits.slice(1, 5).join('')}-${digits
    .slice(5, 10)
    .join('')}-${digits.slice(10, 12).join('')}-${digits[12]}`
}
