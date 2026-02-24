'use client'
import useEmblaCarousel from 'embla-carousel-react'
import { PCCard } from './PCCard'

export const Carousel = () => {
  const [emblaRef] = useEmblaCarousel()

  return (
    <div className="embla">
      <div className="embla__viewport" ref={emblaRef}>
        <div className="embla__container">
            <PCCard className="embla__slide"  image='/PC2.png' number={2} style={{transform: "rotateZ(-1.7deg)"}}/>
            <PCCard className="embla__slide" image='/PC1.png' number={1}/>
            <PCCard className="embla__slide" image='/PC3.png' number={3} style={{transform: "rotateZ(1.7deg)"}}/>
        </div>
      </div>

      <button className="embla__prev">Scroll to prev</button>
      <button className="embla__next">Scroll to next</button>
    </div>
  )
}