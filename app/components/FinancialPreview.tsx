'use client'

import { useState } from 'react'
import { ArrowUpRight, Check, ChartLine, ReceiptText, Table2 } from 'lucide-react'
import styles from './FinancialPreview.module.css'

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const balances = [11800, 16320, 14150, 24740, 23200, 32100, 27840, 29800, 39600, 36850, 42900, 48260]
const last = balances.length - 1
const change = ((balances[last] / balances[last - 1] - 1) * 100).toFixed(1)
const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })
const x = (i: number) => 100 * i / last
const y = (i: number) => 100 - 100 * balances[i] / 50000
const line = balances.map((_, i) => `${i === 0 ? 'M' : 'L'}${x(i)} ${y(i)}`).join(' ')

function BalanceChart() {
  const [active, setActive] = useState<number | null>(null)
  const index = active ?? last
  return (
    <div className={styles.chart}>
      <div className={styles.plot}>
        <div aria-hidden="true">
          {['$50k', '$25k', '$0'].map((label, i) => (
            <span key={label} className={styles.gridLine} style={{ top: `${i * 50}%` }}>{label}</span>
          ))}
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className={styles.area}>
            <defs>
              <linearGradient id="balance-fill" x1="0" x2="0" y1="0" y2="1">
                <stop stopColor="currentColor" stopOpacity=".24" />
                <stop offset="1" stopColor="currentColor" stopOpacity=".015" />
              </linearGradient>
            </defs>
            <path d={`${line} L100 100 H0 Z`} fill="url(#balance-fill)" />
            <path d={line} fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
          </svg>
          {[0, 3, 6, 9, 11].map(i => <span key={i} className={styles.month} style={{ left: `${x(i)}%` }}>{months[i]}</span>)}
          <span className={styles.marker} style={{ left: `${x(index)}%`, top: `${y(index)}%` }} />
          {active !== null && <>
            <span className={styles.crosshair} style={{ left: `${x(index)}%` }} />
            <span className={styles.tip} style={{ left: `clamp(53px, ${x(index)}%, 100% - 53px)`, top: `${y(index)}%` }}>
              <b>{usd.format(balances[index])}</b> {months[index]}
            </span>
          </>}
        </div>
        <input type="range" min={0} max={last} value={index} aria-label="Sample monthly cash balance"
          aria-valuetext={`${months[index]}: ${usd.format(balances[index])}`}
          onChange={event => setActive(event.currentTarget.valueAsNumber)}
          onPointerMove={event => {
            if (event.pointerType !== 'mouse') return
            const { left, width } = event.currentTarget.getBoundingClientRect()
            setActive(Math.max(0, Math.min(last, Math.round((event.clientX - left) * last / width))))
          }}
          onPointerLeave={event => { if (event.pointerType === 'mouse') setActive(null) }}
          onFocus={() => setActive(index)} onBlur={() => setActive(null)}
          onKeyDown={event => { if (event.key === 'Escape') setActive(null) }} />
      </div>
    </div>
  )
}

export default function FinancialPreview() {
  const [showTable, setShowTable] = useState(false)
  return (
    <div className={styles.preview} role="group" aria-label="Illustrative year-end bookkeeping report">
      <svg className={styles.ribbon} viewBox="0 0 900 650" aria-hidden="true" fill="none" stroke="currentColor">
        {Array.from({ length: 32 }, (_, i) => (
          <path key={i} d={`M0 ${430 + i * 8} C300 ${620 + i * 5} 480 ${30 - i * 3} 900 ${180 - i * 6}`} />
        ))}
      </svg>
      <div className={styles.card}>
        <p className={styles.label}>December cash balance</p>
        <div className={styles.amount}>
          <strong>{usd.format(balances[last])}</strong>
          <span><ArrowUpRight size={15} aria-hidden="true" /> {change}%</span>
          <small>vs Nov</small>
        </div>
        {showTable ? (
          <div className={styles.tables}>
            {[0, 6].map(start => (
              <table key={start} aria-label={`Sample cash balances, ${months[start]} to ${months[start + 5]}`}>
                <tbody>{months.slice(start, start + 6).map((month, i) => (
                  <tr key={month}><th scope="row">{month}</th><td>{usd.format(balances[start + i])}</td></tr>
                ))}</tbody>
              </table>
            ))}
          </div>
        ) : <BalanceChart />}
        <button type="button" className={styles.switch} onClick={() => setShowTable(!showTable)}>
          {showTable ? <ChartLine size={15} aria-hidden="true" /> : <Table2 size={15} aria-hidden="true" />}
          {showTable ? 'View chart' : 'Sample data'}
        </button>
      </div>
      <div className={`${styles.note} ${styles.invoice}`}>
        <span><ReceiptText size={21} aria-hidden="true" /></span>
        <p>Invoice paid<strong>+$2,450.00</strong></p>
      </div>
      <div className={`${styles.note} ${styles.books}`}>
        <span><Check size={20} strokeWidth={2.5} aria-hidden="true" /></span>
        <p>December close<strong>Books reconciled</strong></p>
      </div>
    </div>
  )
}
