'use client'
import Home2 from '@/assets/img/icons/home2.svg'
import Home3 from '@/assets/img/icons/home3.svg'
import Home4 from '@/assets/img/icons/home4.svg'
import Home5 from '@/assets/img/icons/home5.svg'
import LinkedIn from '@/assets/img/icons/s-icon4.svg'
import Sublogo1 from '@/assets/img/icons/sublogo1.svg'
import Image from 'next/image'
import Link from 'next/link'
import { Col, Row } from 'react-bootstrap'
import { BOOKING_URL, LINKEDIN_URL } from './site-config'

const strengths = [
  { icon: Home2, title: '.NET & C# Development', text: 'Building and extending business applications with C#, ASP.NET MVC, Web API and Entity Framework.' },
  { icon: Home3, title: 'App Support & Maintenance', text: 'Keeping existing apps healthy: bug fixes, security updates and fast answers when something breaks.' },
  { icon: Home4, title: 'Upgrades & Modernization', text: 'Moving older .NET apps to supported versions and adding modern React front ends.' },
  { icon: Home5, title: 'SQL Server & Data', text: 'Database design, T-SQL, stored procedures, SSRS reporting and performance tuning.' },
]

const About = () => {
  return (
    <>
      <div id="list-item-2">
        <div className="about-section-area">
          <div className="heading1">
            <h5 data-aos="fade-left" data-aos-duration={800}>
              <Image src={Sublogo1} alt="" />
              About Me
            </h5>
            <div className="space24" />
            <h1 data-aos="fade-left" data-aos-duration={1000}>
              Software That
            </h1>
            <div className="space24" />
            <h1 className="head" data-aos="fade-left" data-aos-duration={1100}>
              Keeps <span>Working</span>
            </h1>
          </div>
          <div className="space60" />
          <div className="about-boxarea">
            <Row>
              <Col lg={12} data-aos="fade-left" data-aos-duration={1200}>
                <div className="about-main-boxes">
                  <h4>Amy Patterson</h4>
                  <div className="space24" />
                  <p>
                    I wanted to be a nurse, but as a single mom with two young sons, I couldn’t make daytime clinicals work. Technology classes fit my schedule. I went to school at night while my boys were asleep.
                  </p>
                  <div className="space16" />
                  <p>
                    I got my start in programming by building Microsoft Access applications with VBA. Stepping through the code one line at a time taught me how to follow the logic, see where things went wrong, and figure out why. That experience shaped how I understand and work with .NET today.
                  </p>
                  <div className="space16" />
                  <p>
                    Over the past 20 years, I’ve helped many hospitals build and support software, drawing on my medical training to understand how their teams work. I’ve also worked with a gas compression company, a movie theater chain, a law firm, a real estate firm, and a financial services company.
                  </p>
                  <div className="space16" />
                  <p>
                    In every technology job I’ve held, someone has needed a better way to keep track of something. Nobody wants to chase down a million spreadsheets to find out whether an invoice was paid or a request was approved. I enjoy building software that makes those answers easy to find.
                  </p>
                  <div className="space16" />
                  <p>
                    If you have an idea for your business, I’d love to hear it. I’m easy to talk to and easy to work with. Tell me what you have in mind, and I’ll walk you through your options in plain English so we can turn your idea into something you can use.
                  </p>
                </div>
              </Col>
              {strengths.map((s, i) => (
                <Col lg={6} md={6} key={s.title} data-aos="fade-up" data-aos-duration={900 + i * 100}>
                  <div className="about-boxes2">
                    <Image src={s.icon} alt="" />
                    <div className="content-area">
                      <h4>{s.title}</h4>
                      <div className="space16" />
                      <p>{s.text}</p>
                    </div>
                  </div>
                </Col>
              ))}
              <div className="space20" />
              <Col lg={6} md={6}>
                <h3>Experience</h3>
                <div className="space32" />
                <div className="about-others-box" data-aos="zoom-in" data-aos-duration={900}>
                  <Link href="#list-item-6">20+ Years</Link>
                  <div className="space16" />
                  <h4>
                    <Link href="#list-item-6">Enterprise .NET &amp; SharePoint Developer</Link>
                  </h4>
                  <div className="space16" />
                  <p>Including hospitals, law firms and financial services companies</p>
                  <div className="space32" />
                  <Link href="#list-item-3">Today</Link>
                  <div className="space16" />
                  <h4>
                    <Link href="#list-item-3">Founder, Amy Builds Dev</Link>
                  </h4>
                  <div className="space16" />
                  <p>Support, upgrades and custom builds for growing businesses</p>
                </div>
              </Col>
              <Col lg={6} md={6}>
                <h3>Work With Me</h3>
                <div className="space32" />
                <div className="about-others-box" data-aos="zoom-in" data-aos-duration={1000}>
                  <Link href={BOOKING_URL} target="_blank" rel="noreferrer">Free 20-minute call</Link>
                  <div className="space16" />
                  <h4>
                    <Link href={BOOKING_URL} target="_blank" rel="noreferrer">Tell me what’s going on</Link>
                  </h4>
                  <div className="space16" />
                  <p>You’ll get a straight answer about what it takes to fix it, even if the answer is that you don’t need me.</p>
                </div>
                <div className="about-others-box text-center" data-aos="zoom-in" data-aos-duration={1100}>
                  <h4>Stay With Me</h4>
                  <div className="space18" />
                  <ul>
                    <li>
                      <Link href={LINKEDIN_URL} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="m-0">
                        <Image src={LinkedIn} alt="" />
                      </Link>
                    </li>
                  </ul>
                </div>
              </Col>
              <div className="space20" />
            </Row>
          </div>
        </div>
      </div>
    </>
  )
}

export default About
