import type { NameField, NameOptions, NameResult } from '../types'
import { computeThaiIdChecksum } from './validate'

export type NamePools = Record<NameField, string[]>

const nicknamePool = [
    'แบงค์',
    'ฟ้า',
    'พีท',
    'ออม',
    'เจ',
    'เนย',
    'บีม',
    'มินต์',
    'ไนซ์',
    'พีค',
    'ไอซ์',
    'พลอย',
]

const firstNamePool = [
    'กิตติพงศ์',
    'ณัฐวุฒิ',
    'ชุติมา',
    'วรากร',
    'ภัทรพล',
    'พิมพ์ชนก',
    'ธนภัทร',
    'ญาณิศา',
    'ณัฐชา',
    'ธนวัฒน์',
    'ศศิกานต์',
    'ภูริภัทร์',
]

const lastNamePool = [
    'บุญช่วย',
    'แซ่ตัน',
    'พูนสวัสดิ์',
    'ถาวรศิลป์',
    'วีระกุล',
    'อนันตกุล',
    'ปัญญาพงศ์',
    'สวัสดิ์รัตน์',
    'อัครเดช',
    'ชูเกียรติ',
    'ภักดีธรรม',
    'รัตนบงกช',
]

export const defaultNamePools: NamePools = {
    nickname: nicknamePool,
    firstname: firstNamePool,
    lastname: lastNamePool,
}

const thaiGlyphs =
    'กขฃคฅฆงจฉชซฌญฎฏฐฑฒณดตถทธนบปผฝพฟภมยรลวศษสหฬอฮฤฤๅ'

const pickRandom = (items: string[]): string =>
    items[Math.floor(Math.random() * items.length)]

const randomDigit = (): number => Math.floor(Math.random() * 10)

const createBlankResult = (): NameResult => ({
    nickname: '-',
    firstname:'-',
    lastname: '-',
})

export const createInitialNameResult = (): NameResult => createBlankResult()

export const buildRandomName = (
  options: NameOptions,
  pools: NamePools = defaultNamePools,
): NameResult => {
    const next = createBlankResult()

    if (options.nickname) {
        next.nickname = pickRandom(pools.nickname)
    }

    if (options.firstname) {
        next.firstname = pickRandom(pools.firstname)
    }

    if (options.lastname) {
        next.lastname = pickRandom(pools.lastname)
    }

    return next
}

export const randomThaiText = (length: number): string =>
    Array.from({ length }, () => pickRandom(Array.from(thaiGlyphs))).join('')

export const createRandomThaiIdDigits = (): number[] => {
    const firstTwelve = Array.from({ length: 12 }, randomDigit)

    if (firstTwelve[0] === 0) {
        firstTwelve[0] = Math.floor(Math.random() * 8) + 1
    }

    const checksum = computeThaiIdChecksum(firstTwelve)
    return [...firstTwelve, checksum]
}

export const createIdSlots = (): string[] => Array.from({ length: 13 }, () => '0')

export const nameFieldLabels: Record<NameField, string> = {
    nickname: 'ชื่อเล่น',
    firstname: 'ชื่อจริง',
    lastname: 'นามสกุล',
}
