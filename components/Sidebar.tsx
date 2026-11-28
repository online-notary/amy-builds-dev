'use client'
import Hero from '@/assets/img/all-images/hero/amy-patterson.jpg'
import Download from '@/assets/img/icons/download1.svg'
import LinkedIn from '@/assets/img/icons/s-icon4.svg'
import { currentYear } from '@/helper/constants'
import Image from 'next/image'
import Link from 'next/link'
import { LINKEDIN_URL, RESUME_URL } from './site-config'

const SidebarPage = () => {
  return (
    <>
      <div className="reveal-item  rounded img1 image-anime" data-aos="reveal-item">
        <div className="reveal-animation reveal-end reveal-primary aos" data-aos="reveal-end" />
        <Image className="w-100" src={Hero} alt="Amy Patterson" />
      </div>
      <div className="space18" />
      <h3>Amy Patterson</h3>
      <div className="space16" />
      <p>Senior .NET, React &amp; SQL developer with 20+ years of experience. I keep business software running, secure and up to date.</p>
      <div className="space32" />
      <ul>
        <li>
          <Link href={LINKEDIN_URL} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="m-0">
            <Image src={LinkedIn} alt="" />
          </Link>
        </li>
      </ul>
      <div className="space44" />
      <div className="btn-area1 text-center">
        <Link href={RESUME_URL} target="_blank" rel="noreferrer" className="vl-btn1">
          Download Resume <Image src={Download} alt="" />
        </Link>
      </div>
      <div className="space30" />
      <p>© {currentYear} Amy Builds Dev. All Rights Reserved.</p>
    </>
  )
}

export default SidebarPage
