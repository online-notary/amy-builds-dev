'use client'
import Home1 from '@/assets/img/icons/home1.svg'
import Home2 from '@/assets/img/icons/home2.svg'
import Home3 from '@/assets/img/icons/home3.svg'
import Home4 from '@/assets/img/icons/home4.svg'
import Home5 from '@/assets/img/icons/home5.svg'
import Home6 from '@/assets/img/icons/home6.svg'
import Home7 from '@/assets/img/icons/home7.svg'
import Image from 'next/image'
import { useEffect } from 'react'

// Highlights the menu item for the section in view (the template's markup
// expects Bootstrap's scrollspy, which isn't loaded).
const useScrollSpy = () => {
  useEffect(() => {
    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('#list-example a[href^="#"]'))
    const sections = links
      .map((a) => document.getElementById(a.hash.slice(1)))
      .filter((el): el is HTMLElement => el !== null)
    const setActive = (id: string) =>
      links.forEach((a) => a.classList.toggle('active', a.hash === `#${id}`))
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-40% 0px -55% 0px' }
    )
    sections.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}

const IconVertical = () => {
  useScrollSpy()
  return (
    <>
      <div id="list-example" className="list-group">
        <a className="list-group-item list-group-item-action active" href="#list-item-1">
          <Image src={Home1} alt="" /> <span>Home</span>
        </a>
        <a className="list-group-item list-group-item-action" href="#list-item-2">
          <Image src={Home2} alt="" /> <span>About</span>
        </a>
        <a className="list-group-item list-group-item-action" href="#list-item-3">
          <Image src={Home3} alt="" /> <span>Services</span>
        </a>
        <a className="list-group-item list-group-item-action" href="#list-item-4">
          <Image src={Home4} alt="" /> <span>Skills</span>
        </a>
        <a className="list-group-item list-group-item-action" href="#list-item-5">
          <Image src={Home5} alt="" /> <span>Portfolio</span>
        </a>
        <a className="list-group-item list-group-item-action" href="#list-item-6">
          <Image src={Home6} alt="" /> <span>Testimonials</span>
        </a>
        <a className="list-group-item list-group-item-action m-0" href="#list-item-8">
          <Image src={Home7} alt="" /> <span>Contact</span>
        </a>
      </div>
    </>
  )
}

export default IconVertical
