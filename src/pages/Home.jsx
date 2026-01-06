import React from 'react'
import WavyBackgroundDemo from '../Animation/Wavy.jsx';
import CanvasRevealEffectDemo from '../Animation/Revel.jsx';
import ThreeDCardDemo from '@/Animation/Dcard.jsx';
import Essence from '@/UI/Homeelement.jsx';
import Focus from '@/Animation/Card.jsx';
import TextSequence from '@/UI/Homeanimation.jsx';
import { Macbook } from '@/UI/Mac.jsx';
import Sca from '@/UI/Scale.jsx';
import { InfiniteMovingCardsDemo } from '@/UI/Svg.jsx';
import { Globehome } from '@/UI/Homemap.jsx';




const Home = () => {
  return (
    <div>
      <WavyBackgroundDemo  />
      <Essence  />
      <Focus />
      
     
      <Macbook />
       
      < Sca />

      <InfiniteMovingCardsDemo />

      <Globehome />
      <Focus />
    
    </div>
  )
}

export default Home