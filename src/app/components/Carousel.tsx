'use client'
import useEmblaCarousel from 'embla-carousel-react'
import { PCCard } from './PCCard'
import { carouselStyles } from '../styles/carousel.css'
import { NextButton, PrevButton, usePrevNextButtons } from './EmblaCarouselArrowButton'
import { DotButton, useDotButton } from './EmblaCarouselDotButton'
import { cardContainer } from '../styles/pc-card.css'
import { portfolio } from '../data/portfolio'

const orderedProjects = [...portfolio].reverse()
const carouselProjects = portfolio.length > 1
  ? [...orderedProjects, ...orderedProjects.slice(0, 2)]
  : orderedProjects

export const Carousel = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    startIndex: Math.max(0, portfolio.length - 1),
    loop: portfolio.length > 1,
  })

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
          {carouselProjects.map((project, index) => (
            <div className={carouselStyles.slide} key={`${project.slug}-${index}`}>
              <PCCard
                className={cardContainer}
                image={project.image}
                imageAlt={project.imageAlt}
                number={project.number}
                slug={project.slug}
                style={
                  index % 3 === 0
                    ? { transform: "rotateZ(1.7deg)" }
                    : index % 3 === 1
                      ? { transform: "rotateZ(-1.7deg)" }
                      : undefined
                }
              />
            </div>
          ))}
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
