'use client'
import Sublog1 from '@/assets/img/icons/sublogo1.svg'
import Image from 'next/image'
import { Col, Container, Row } from 'react-bootstrap'

const services = [
  {
    title: 'Monthly App Support — from $1,500/month',
    text: 'I keep your business app running, patched and fixed fast: bug fixes and small improvements, security and framework updates, SQL Server performance tuning, and a developer who already knows your system.',
  },
  {
    title: '.NET Upgrade Health Check — $2,500 fixed',
    text: '.NET 8 and .NET 9 reached end of support on November 10, 2026. I review your code, packages and database, rank the security risks, and give you a written upgrade plan to .NET 10 with a fixed-price quote.',
  },
  {
    title: 'Custom Builds — fixed-price projects',
    text: 'Client portals, dashboards, reporting and internal tools built to fit how you work, with React front ends on .NET or Supabase and integrations with the tools you already use.',
  },
  {
    title: 'Website Rescue & Security Fixes',
    text: 'Hacked site, broken plugin or a page that suddenly stopped working? I find the cause, clean it up and close the hole so it doesn’t happen again.',
  },
]

const Service = () => {
  return (
    <>
      <div id="list-item-3">
        <div className="service-section-area">
          <Container>
            <Row>
              <Col lg={12}>
                <div className="service-header heading1">
                  <h5 data-aos="fade-left" data-aos-duration={800}>
                    <Image src={Sublog1} alt="" />
                    My Services
                  </h5>
                  <div className="space24" />
                  <h2 data-aos="fade-left" data-aos-duration={1000}>
                    How I Can
                  </h2>
                  <div className="space24" />
                  <h2 className="head" data-aos="fade-left" data-aos-duration={1100}>
                    Help <span>Your Business</span>
                  </h2>
                  <div className="space50" />
                  {services.map((s, i) => (
                    <div key={s.title}>
                      <div className="div" data-aos="fade-left" data-aos-duration={900 + i * 100}>
                        <div className="service-main-boxes">
                          <h4>{s.title}</h4>
                          <div className="space24" />
                          <p>{s.text}</p>
                        </div>
                      </div>
                      {i < services.length - 1 && <div className="space30" />}
                    </div>
                  ))}
                </div>
              </Col>
            </Row>
          </Container>
        </div>
      </div>
    </>
  )
}

export default Service
