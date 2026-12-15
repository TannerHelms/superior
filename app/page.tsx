import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, ArrowUpRight, BadgeCheck, BookOpen, BookOpenCheck, Files, GraduationCap, Languages, MessagesSquare, ReceiptText, ShieldCheck, UsersRound } from 'lucide-react'
import FinancialPreview from './components/FinancialPreview'
import Testimonials from './components/Testimonials'
import styles from './home.module.css'

const services = [
  [BookOpen, 'Monthly accounting', 'accounting'],
  [Files, 'Bookkeeping cleanup', 'cleanup'],
  [ReceiptText, 'Tax preparation', 'tax'],
  [MessagesSquare, 'Financial advisory', 'advisory'],
  [GraduationCap, 'QuickBooks training', 'training'],
  [Languages, 'Multilingual support', 'languages'],
] as const

export default function Home() {
  return (
    <>
      <section className={styles.hero}>
        <div className={`wrap ${styles.heroLayout}`}>
          <div className={styles.heroContent}>
            <p className="kicker">Small business accounting</p>
            <h1>Clear books.<br /><em>Peace of mind.</em></h1>
            <p className="lead">We handle your bookkeeping, taxes, and QuickBooks Online so you can focus on running your business.</p>
            <div className={styles.actions}>
              <Link href="/contact" className="btn">Book a consultation <ArrowUpRight size={19} aria-hidden="true" /></Link>
              <Link href="/services" className={styles.textLink}>Explore services <ArrowRight size={18} aria-hidden="true" /></Link>
            </div>
            <ul className={styles.seals} aria-label="Team credentials">
              <li><Image src="/mba.png" alt="MBA — Master of Business Administration" width={78} height={78} unoptimized priority /></li>
              <li><Image src="/cpa.png" alt="CPA — Certified Public Accountant" width={88} height={88} unoptimized priority /></li>
              <li><Image src="/qb.png" alt="QuickBooks Advanced Certification" width={78} height={78} unoptimized priority /></li>
            </ul>
          </div>
          <FinancialPreview />
        </div>
      </section>

      <div className={styles.credentials}>
        <ul className="wrap">
          <li><ShieldCheck aria-hidden="true" /> CPA-led team</li>
          <li><BadgeCheck aria-hidden="true" /> QuickBooks Online ProAdvisor</li>
          <li><UsersRound aria-hidden="true" /> Dedicated bookkeeper</li>
        </ul>
      </div>

      <section id="services" className={`wrap ${styles.split}`}>
        <div className="reveal">
          <p className="kicker">Our services</p>
          <h2 className="section-title">What do your books need?</h2>
          <p className="lead">Get caught up, hand off your monthly books, or learn to manage them yourself.</p>
          <p className={styles.price}><BookOpenCheck size={21} aria-hidden="true" /> Base plans from $300 per month</p>
        </div>
        <div className={`reveal ${styles.catalog}`}>
          {services.map(([Icon, title, id]) => (
            <Link key={id} href={`/services#${id}`}>
              <Icon aria-hidden="true" strokeWidth={1.5} />{title}<ArrowUpRight aria-hidden="true" size={20} />
            </Link>
          ))}
        </div>
      </section>

      <section id="mission" className={styles.team}>
        <div className={`wrap ${styles.split}`}>
          <Image className="reveal" src="/photos-1.jpg" alt="Co-founders Stephanie and Gary Helms" width={600} height={600} sizes="(max-width: 760px) 90vw, (max-width: 1350px) 40vw, 525px" />
          <div className="reveal">
            <p className="kicker">About Superior Cloud</p>
            <h2 className="section-title">Meet the people behind the numbers.</h2>
            <p className="lead">We’re Stephanie and Gary Helms, co-founders of Superior Cloud Accounting. From Eagle, Idaho, we help small business owners understand where their money goes each month.</p>
            <p className="lead">When you have a question about cash flow or an expense that looks off, you can talk it through with our team.</p>
            <Link href="/about" className={styles.textLink}>Meet our team <ArrowRight size={18} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
      <Testimonials />
      <section id="contact" className={`wrap ${styles.next}`}>
        <h2 className="section-title">Let’s talk about your books.</h2>
        <Link href="/contact" className="btn">Get in touch <ArrowUpRight size={19} aria-hidden="true" /></Link>
      </section>
    </>
  )
}
