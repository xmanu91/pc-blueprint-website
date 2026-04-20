import { Header } from './components/Header'
import { TextAnimation } from './components/TextAnimation';
import { topSection, homeTitle, pcImageStyle, portfolioSection, sectionTitleContainer, sectionTitle, sectionSubtitle, cardCarousel, planCardContainer, planSection, topContainer } from './styles/home.css'
import Image from 'next/image';
import { DivAnimation } from './components/DivAnimation';
import { PlanCard } from './components/PlanCard';
import { plans } from './data/plans';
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
      <Carousel/>
    </section>
    <section className={planSection} id="le-labo">
       <div className={sectionTitleContainer}>
        <h2 className={sectionSubtitle}>Le Labo</h2>
        <TextAnimation className={sectionTitle} speed={0.005}>Choisis  le  plan  adapté  à  ton  projet</TextAnimation>
      </div>
      <div className={planCardContainer}>
          {plans.map((plan) => <PlanCard {...plan} key={plan.id}/>)}
      </div>
    </section>
    <Footer/>
  </>
}