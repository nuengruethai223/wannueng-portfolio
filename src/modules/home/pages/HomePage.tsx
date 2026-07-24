import type { AppPage } from '../../common/types'
import { Button, Grid, Typography, styled } from '@mui/material'
import { MenuCard } from '../components/MenuCard'

const PageTitle = styled(Typography)({
  margin: 0,
})

type HomePageProps = {
  onSelectPage: (page: Exclude<AppPage, 'home'>) => void
}

export function HomePage({ onSelectPage }: HomePageProps) {
  return (
    <section className="page-content">
      <span className="page-pill">เลือกประเภทข้อมูลที่ต้องการสุ่ม</span>
      <PageTitle variant="h1" className="page-title">
        สุ่มข้อมูลทดสอบ
        <br />
      </PageTitle>
    
      <p className="page-subtitle">
        เครื่องมือสุ่มชื่อภาษาไทยและเลขบัตรประชาชน 13 หลักที่ผ่านการคำนวณเลขหลักตรวจสอบ
      </p>

      <Grid component="div" className="menu-grid">
        <MenuCard
          order="01 · สุ่มชื่อ"
          title="สุ่มชื่อ"
          description="สุ่มชื่อเล่น ชื่อจริง และนามสกุล เลือกได้ว่าจะสุ่มส่วนไหนบ้าง"
          accentClass="menu-card-name"
          onClick={() => onSelectPage('name')}
        />

        <MenuCard
          order="02 · เลขบัตรราชการ"
          title="สุ่มเลขบัตรประชาชน"
          description="สุ่มเลข 13 หลัก พร้อมคำนวณเลขหลักตรวจสอบให้ถูกต้อง"
          accentClass="menu-card-id"
          onClick={() => onSelectPage('thai-id')}
        />
      </Grid>
    </section>
  )
}
