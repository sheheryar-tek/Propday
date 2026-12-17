import { PageHead } from '../components/PageHead'
import { SvgSprite } from '../components/SvgSprite'
import { HomeMain } from './home/HomeMain'
import { homeMeta } from './home/meta'
import '../styles/home.css'

export function HomePage() {
  return (
    <>
      <PageHead scope="pd-home" bodyId="top" {...homeMeta} />
      <SvgSprite />
      <HomeMain />
    </>
  )
}
