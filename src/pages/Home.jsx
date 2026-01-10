import React from 'react'
import WavyBackgroundDemo from '../Animation/Wavy.jsx';
import CanvasRevealEffectDemo from '../Animation/Revel.jsx';
import ThreeDCardDemo from '@/Animation/Dcard.jsx';
import { Essence, Scrollitem } from '@/UI/Homeelement.jsx';
import Focus from '@/Animation/Card.jsx';
import TextSequence from '@/UI/Homeanimation.jsx';
import { Macbook } from '@/UI/Mac.jsx';
import Sca from '@/UI/Scale.jsx';
import { InfiniteMovingCardsDemo } from '@/UI/Svg.jsx';
import { Globehome } from '@/UI/Homemap.jsx';
import { AppleCards } from '@/Animation/Applec.jsx';
import { CardSpot } from '@/Animation/Spotcard.jsx';
import { HeroScroll } from '@/Animation/Containerscroll.jsx';
import { ParallaxDemo } from '@/Animation/Heroparalax.jsx';





const Home = () => {
  return (
    <div>
      <WavyBackgroundDemo  />
      <Essence />
      
      
      <Scrollitem />
      
     
      <Macbook />

       
      
      <h1 className='mx-auto text-center text-5xl py-10 bg-black text-white font-bold border-b-4 rounded-xl'> OUR TECH STACK</h1>
      <InfiniteMovingCardsDemo />

      <Globehome />
      <HeroScroll />
       <ParallaxDemo />
      
    
    </div>
  )
}

export default Home