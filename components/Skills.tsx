'use client'
import Sublogo1 from '@/assets/img/icons/sublogo1.svg'
import Image from 'next/image'
import { Col, Container, Row } from 'react-bootstrap'
import CountUp from 'react-countup'
import type { IconType } from 'react-icons'
import { FaDatabase, FaMicrosoft } from 'react-icons/fa6'
import { SiDotnet, SiReact, SiSupabase, SiTypescript } from 'react-icons/si'

const skills: { name: string; value: number; Icon: IconType }[] = [
  { name: 'C# / .NET Core', value: 95, Icon: SiDotnet },
  { name: 'SQL Server / T-SQL', value: 94, Icon: FaDatabase },
  { name: 'ASP.NET MVC / Web API', value: 93, Icon: FaMicrosoft },
  { name: 'JavaScript / TypeScript', value: 92, Icon: SiTypescript },
  { name: 'React / Next.js', value: 90, Icon: SiReact },
  { name: 'Supabase', value: 85, Icon: SiSupabase },
]

const Skills = () => {
  return (
    <>
      <div id="list-item-4">
        <div className="skill-section-area">
          <Container>
            <Row>
              <Col lg={12}>
                <div className="skill-header heading1">
                  <h5 data-aos="fade-left" data-aos-duration={800}>
                    <Image src={Sublogo1} alt="" />
                    My Skill
                  </h5>
                  <div className="space24" />
                  <h2 data-aos="fade-left" data-aos-duration={1000}>
                    The Technologies
                  </h2>
                  <div className="space24" />
                  <h2 className="head" data-aos="fade-left" data-aos-duration={1100}>
                    I Build <span>With</span>
                  </h2>
                </div>
                <div className="space80" />
                <Row>
                  {skills.map(({ name, value, Icon }, i) => (
                    <Col lg={4} md={6} key={name} data-aos="zoom-out" data-aos-duration={900 + i * 100}>
                      <div className="skill-boxarea">
                        <div className="icons">
                          <Icon size={40} aria-hidden="true" />
                        </div>
                        <div className="space24" />
                        <h3>
                          <span className="counter">
                            <CountUp duration={3} start={0} end={value} enableScrollSpy scrollSpyOnce />
                          </span>
                          %
                        </h3>
                        <div className="space16" />
                        <p>{name}</p>
                      </div>
                    </Col>
                  ))}
                </Row>
              </Col>
            </Row>
          </Container>
        </div>
      </div>
    </>
  )
}

export default Skills
