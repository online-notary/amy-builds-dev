'use client'
import Sublogo1 from '@/assets/img/icons/sublogo1.svg'
import Image from 'next/image'
import Link from 'next/link'
import { Col, Container, Row } from 'react-bootstrap'
import { PORTFOLIO_IMG } from './site-config'

const projects: { name: string; img: string; wide: boolean; url?: string }[] = [
  { name: 'Brightness Financial — Website Rebuild', img: `${PORTFOLIO_IMG}0.09657145661470601.jpg`, wide: true, url: 'https://brightness-vankine-revamp.vercel.app' },
  { name: '24 Hour Realty — Real Estate Website', img: `${PORTFOLIO_IMG}0.506064853744253.jpg`, wide: false, url: 'https://24-hourrealty.com' },
  { name: 'Spenner Services — Healthcare Teams', img: `${PORTFOLIO_IMG}0.3346522312836697.jpg`, wide: false },
  { name: 'Food Ease Counseling — Malware Removal & Security Fix', img: `${PORTFOLIO_IMG}0.0658591960812458.jpg`, wide: true },
  { name: 'Notary Page — Notary Directory Web App', img: `${PORTFOLIO_IMG}0.7870212756256413.jpg`, wide: true },
]

const Portfolio = () => {
  return (
    <>
      <div id="list-item-5">
        <div className="portfolio-section-area">
          <Container>
            <Row>
              <Col lg={12}>
                <div className="portfolio-header heading1">
                  <h5 data-aos="fade-left" data-aos-duration={800}>
                    <Image src={Sublogo1} alt="" />
                    My Portfolio
                  </h5>
                  <div className="space24" />
                  <h2 data-aos="fade-left" data-aos-duration={1000}>
                    Real Customer Websites
                  </h2>
                  <div className="space24" />
                  <h2 className="head" data-aos="fade-left" data-aos-duration={1100}>
                    Real <span>Results</span>
                  </h2>
                </div>
              </Col>
              <div className="space50" />
              {projects.map((p, i) => (
                <Col lg={p.wide ? 12 : 6} md={p.wide ? 12 : 6} key={p.name} data-aos="fade-left" data-aos-duration={1000 + (i % 3) * 100}>
                  <div className={`${p.wide ? 'portfolio-boxarea' : 'portfolio-boxarea2'} click-here`}>
                    <div className="img1">
                      <Link href={p.url ?? '#list-item-5'} {...(p.url ? { target: '_blank', rel: 'noreferrer' } : {})}>
                        <Image src={p.img} alt={`${p.name} screenshot`} loading="lazy" style={{ objectPosition: 'top' }} />
                      </Link>
                    </div>
                    <div className="space24" />
                    <Link href={p.url ?? '#list-item-5'} {...(p.url ? { target: '_blank', rel: 'noreferrer' } : {})}>{p.name}</Link>
                  </div>
                </Col>
              ))}
            </Row>
          </Container>
        </div>
      </div>
    </>
  )
}

export default Portfolio
