import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import TeamMember from "../components/TeamMember"
import styles from "./about.module.css"

export const metadata: Metadata = {
  title: "Meet Our Team",
  description:
    "Meet the four people behind Superior Cloud Accounting and learn how they help business owners understand their finances and keep tax-ready books.",
}

export default function AboutPage() {
  return (
    <>
      <div className={`wrap ${styles.intro}`}>
        <p className="kicker">About us</p>
        <h1 className="page-title">Meet our team</h1>
        <p className="lead">
          We came to Superior Cloud Accounting from fields as different as finance, law and agriculture.
          Today, the four of us help business owners make sense of their books.
        </p>
      </div>

      <div className={`wrap ${styles.team}`}>
        <TeamMember
          name="Stephanie Helms"
          title="Co-founder · CPA"
          image="/stephanie.jpg"
          scale={1.42}
          origin="50% 46%"
          priority
          bio="Stephanie has spent 25 years in accounting and finance across the public and private sectors. She earned a bachelor’s in economics and a master’s in finance at Northern Illinois University."
        />
        <TeamMember
          name="Gary Helms"
          title="Co-founder · MBA"
          image="/gary.jpg"
          scale={1.32}
          origin="50% 54%"
          bio="Gary brings 20 years of experience in finance and accounting. He earned his MBA at Northern Illinois University and holds both a bachelor’s and a master’s degree from Utah State University."
        />
        <TeamMember
          name="Sarah Aster"
          title="Senior Accountant"
          image="/sarah.jpg"
          bio="Sarah practiced law before becoming an accountant. She joined Superior Cloud Accounting in 2022 and holds a J.D. from Golden Gate University and a degree in international trade law from the University of Paris X–Nanterre."
        />
        <TeamMember
          name="Hailey Bell"
          title="QuickBooks Online ProAdvisor"
          image="/haileybell.jpg"
          scale={1.42}
          origin="50% 32%"
          bio="A certified QuickBooks Online ProAdvisor, Hailey loves solving problems for clients. She earned a master’s in agriculture at Texas A&M, where she focused on business management and equine reproduction."
        />
      </div>

      <section id="mission" className={styles.mission}>
        <div className={`wrap reveal ${styles.missionContent}`}>
          <div>
            <p className="kicker">Our mission</p>
            <h2 className="section-title">Books you can use all year.</h2>
          </div>
          <div>
            <p className="lead">
              Our goal is to give you a clear picture of your finances every month. We keep your
              books ready for tax time and explain what’s changed so you can make decisions, build
              trust with the people who rely on your reports, and look for ways to reduce your taxes.
            </p>
            <Link id="contact" href="/contact" className="btn">
              Talk to our team <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
