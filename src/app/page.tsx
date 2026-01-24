import { Header } from './components/Header'
import { TextAniamation } from './components/TextAnimation';
import { topSection, homeTitle, pcImageStyle, portfolioSection } from './styles/home.css'
import Image from 'next/image';
import { DivAnimation } from './components/DivAnimation';
 
export default function Home() {
  return <>
    <Header/>
    <section className={topSection}>
      <TextAniamation className={homeTitle}>
        Construis ton PC
      </TextAniamation>
      <DivAnimation className={pcImageStyle} initial={{ opacity: 0, y: 523 }} animate={{ opacity: 1, y: 223 }} transition={{ duration: 0.4, delay: 0.4, type: "spring", bounce: 0.10 }}>
         <Image
            src="/PC-image.png"
            alt="Image de build pc"
            width={660}
            height={646}
          />
      </DivAnimation>
    </section>
    <section className={portfolioSection}>
      {/* Autres sections du site */}
    </section>
  </>
}