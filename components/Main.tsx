'use client'
import Elements1 from '@/assets/img/elements/AmyBuildsDev.png'
import Arrow from '@/assets/img/icons/arrow1.svg'
import Sublogo1 from '@/assets/img/icons/sublogo1.svg'
import Image from 'next/image'
import Link from 'next/link'
import { FaArrowRight } from 'react-icons/fa6'
import { BOOKING_URL } from './site-config'

const Main = () => {
  return (
    <>
      <div id="list-item-1">
        <div className="hero-heading-area heading1">
          <h5 data-aos="fade-left" data-aos-duration={800}>
            <Image src={Sublogo1} alt="" />
            Hi, I’m Amy, Senior .NET Developer
          </h5>
          <div className="space24" />
          <h1 data-aos="fade-left" data-aos-duration={900}>
            Keeping Business
          </h1>
          <div className="space24" />
          <h1 className="head" data-aos="fade-left" data-aos-duration={1000}>
            Software <span>Running</span>
          </h1>
          <div className="space24" />
          <p data-aos="fade-left" data-aos-duration={1100}>
            20+ years building and supporting the apps companies depend on, including hospitals, law firms and financial services companies. I fix what’s broken, upgrade what’s outdated, and stay on so it doesn’t happen again.
          </p>
          <div className="arrow" data-aos="fade-left" data-aos-duration={1200}>
            <Link href="#list-item-3" aria-label="See services">
              <Image src={Elements1} alt="" className="elements1 keyframe5" />
              <Image src={Arrow} alt="" className="arrow1" />
            </Link>
            <div className="images">
              <p>
                Running .NET 8 or 9? Both reached <br /> end of support on Nov 10, 2026.
              </p>
            </div>
          </div>
          <div className="space32" />
          <div className="main-btn-area" data-aos="fade-up" data-aos-duration={1200}>
            <Link href={BOOKING_URL} target="_blank" rel="noreferrer">
              Book a Free 20-Minute Call
              <span>
                <FaArrowRight className="fa-solid" />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}

export default Main
