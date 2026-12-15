'use client'

import { useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import styles from '../home.module.css'

// Transcribed from the client's testimonial graphics in public/.
const stories = [
  {
    name: 'Patti Foltz', company: 'Rugged Enterprises, LLC',
    quote: 'Superior Cloud has been a life saver for me! They are prompt and efficient to respond and resolve any issues. They have been extremely helpful especially with QuickBooksOnline. An excellent choice for your accounting needs!',
  },
  {
    name: 'Blade and Kara Shcuett', company: 'Montana Bucks and Ducks',
    quote: 'Superior Cloud Accounting expertly cleaned up my QuickBooks and gained a deep understanding of my outfitting business. Their tailored solutions will make tax time so much easier. We highly recommend them for financial clarity and a better understanding of your business.',
  },
  {
    name: 'Talon Jack', company: 'American Electric',
    quote: 'My experience with Gary and Stephanie Helms using QuickBooks has been absolutely amazing. I have no doubt in my mind that my business is in the right hands and is heading in the right direction it needs to be. They have helped my family owned business grow and thrive giving me peace of mind knowing that my finances are in the right place. I would recommend them to anyone who wants to run a successful business.',
  },
]

export default function Testimonials() {
  const [index, setIndex] = useState(0)
  const current = stories[index]
  return (
    <section aria-label="Client testimonials" className={styles.stories}>
      <div className={`wrap ${styles.storyLayout}`}>
        <div>
          <h2 className="kicker">Client stories</h2>
          <div className={styles.controls}>
            <button aria-label="Previous testimonial" onClick={() => setIndex((index + stories.length - 1) % stories.length)}><ArrowLeft /></button>
            <button aria-label="Next testimonial" onClick={() => setIndex((index + 1) % stories.length)}><ArrowRight /></button>
          </div>
        </div>
        <div aria-live="polite" aria-atomic="true">
          <figure key={index}>
            <blockquote>“{current.quote}”</blockquote>
            <figcaption><strong>{current.name}</strong> · {current.company}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}
