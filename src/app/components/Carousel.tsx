'use client'
import useEmblaCarousel from 'embla-carousel-react'
import { PCCard } from './PCCard'
import { carouselStyles } from '../styles/carousel.css'
import { NextButton, PrevButton, usePrevNextButtons } from './EmblaCarouselArrowButton'
import { DotButton, useDotButton } from './EmblaCarouselDotButton'
import { cardContainer } from '../styles/pc-card.css'

export const Carousel = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ startIndex: 2, loop: true})

  const { selectedIndex, scrollSnaps, onDotButtonClick } = useDotButton(emblaApi)

  const {
    prevBtnDisabled,
    nextBtnDisabled,
    onPrevButtonClick,
    onNextButtonClick
  } = usePrevNextButtons(emblaApi)
  
  return (
    <div className={carouselStyles.root}>
      <div className={carouselStyles.viewport} ref={emblaRef}>
        <div className={carouselStyles.container}>
          <div className={carouselStyles.slide}>
            <PCCard className={cardContainer} image='/PC3.png' number={3} style={{transform: "rotateZ(1.7deg)"}}/>
          </div>
          <div className={carouselStyles.slide}>
            <PCCard className={cardContainer} image='/PC2.png' number={2} style={{transform: "rotateZ(-1.7deg)"}}/>
          </div>
          <div className={carouselStyles.slide}>
            <PCCard className={cardContainer} image='/PC1.png' number={1}/>
          </div>
          <div className={carouselStyles.slide}>
            <PCCard className={cardContainer} image='/PC3.png' number={3} style={{transform: "rotateZ(1.7deg)"}}/>
          </div>
          <div className={carouselStyles.slide}>
            <PCCard className={cardContainer} image='/PC2.png' number={2} style={{transform: "rotateZ(-1.7deg)"}}/>
          </div>
        </div>
      </div>

      <div className={carouselStyles.buttons}>
        <PrevButton 
          onClick={onPrevButtonClick} 
          disabled={prevBtnDisabled} 
        />

        <div className={carouselStyles.dots}>
          {scrollSnaps.map((_, index) => (
            <DotButton
              key={index}
              onClick={() => onDotButtonClick(index)}
              className={carouselStyles.dot}
              // Utilisation du data-attribute pour le style "selected"
              data-selected={index === selectedIndex}
            />
          ))}
        </div>

        <NextButton 
          onClick={onNextButtonClick} 
          disabled={nextBtnDisabled} 
        />
      </div>
    </div>
  )
}