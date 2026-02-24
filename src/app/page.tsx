import { Header } from './components/Header'
import { TextAnimation } from './components/TextAnimation';
import { topSection, homeTitle, pcImageStyle, portfolioSection, sectionTitleContainer, sectionTitle, sectionSubtitle, cardCarousel, planCardContainer, planSection, topContainer } from './styles/home.css'
import Image from 'next/image';
import { DivAnimation } from './components/DivAnimation';
import { PCCard } from './components/PCCard';
import { PlanCard } from './components/PlanCard';
import { Footer } from './components/Footer';
import { css } from '../../styled-system/css/css';
import { Carousel } from './components/Carousel';

 
export default function Home() {
  return <>
    <Header/>
    <section className={topSection}>
      <div className={topContainer}>
        <TextAnimation className={homeTitle} speed={0.02}>
          Construis ton PC
        </TextAnimation>
        <DivAnimation className={pcImageStyle} initial={{ opacity: 0, y: 523 }} animate={{ opacity: 1, y: 223 }} transition={{ duration: 0.4, delay: 0.4, type: "spring", bounce: 0.10 }}>
          <Image
              src="/PC-image.png"
              alt="Image de build pc"
              width={660}
              height={646}
              className={css({
                      width: {base: "319px", md: "660px", '2xl': "890px"},
                      height: {base: "312px", md: "646px", '2xl': "869px"},
                      marginTop: {base: "30px", md: "0px", '2xl': "100px"},
                  })}
            />
        </DivAnimation>
      </div>
    </section>
    <section className={portfolioSection} id="portfolio">
      <div className={sectionTitleContainer}>
        <h2 className={sectionSubtitle}>Notre Portfolio</h2>
        <TextAnimation className={sectionTitle} speed={0.01}>Découvre ton futur PC</TextAnimation>
      </div>
      <div className={cardCarousel}>
        <PCCard image='/PC2.png' number={2} style={{transform: "rotateZ(-1.7deg)"}}/>
        <PCCard image='/PC1.png' number={1}/>
        <PCCard image='/PC3.png' number={3} style={{transform: "rotateZ(1.7deg)"}}/>
      </div>
    </section>
    <section className={planSection} id="le-labo">
       <div className={sectionTitleContainer}>
        <h2 className={sectionSubtitle}>Le Labo</h2>
        <TextAnimation className={sectionTitle} speed={0.005}>Choisis  le  plan  adapté  à  ton  projet</TextAnimation>
      </div>
      <div className={planCardContainer}>
        <PlanCard icon="pc-enceinte" color='light' title='Montage PC' advantages={['Assemblage complet et minutieux des composants.', 'Cable Management premium']} price={49.99}/>
        <PlanCard icon="windows" color='dark' title='Montage PC + Windows' advantages={['Assemblage complet et minutieux des composants.', 'Cable Management premium', 'Installation de Windows (version d\'essai ou clé fournie).']} price={69.99}/>
        <PlanCard icon="screen"  color='light' title='Montage PC VIP' advantages={['Assemblage complet et minutieux des composants.', 'Cable Management premium', 'Installation de Windows (version d\'essai ou clé fournie).', 'Mise à jour du BIOS et paramétrage carte mère.', 'Optimisation windows (tests de stabilité et de température inclus)']} price={99.99}/>
      </div>
    </section>
    <Footer/>
  </>
}