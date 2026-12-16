import { DraftNotice } from '../components/DraftNotice'
import { PageHead } from '../components/PageHead'
import { SvgSprite } from '../components/SvgSprite'
import { useHashScroll } from '../hooks/useHashScroll'
import { HomeMain } from './home/HomeMain'
import { homeMeta } from './home/meta'
import '../styles/home.css'

export function HomePage() {
  useHashScroll()
  return (
    <>
      <PageHead scope="pd-home" {...homeMeta} />
      <SvgSprite />
      <DraftNotice />
      <HomeMain />
    </>
  )
}
