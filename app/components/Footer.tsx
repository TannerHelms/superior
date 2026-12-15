import Link from 'next/link'
import Brand from './Brand'

export default function Footer() {
  return (
    <footer className="siteFooter">
      <div className="wrap">
        <div className="footerColumns">
          <div>
            <Brand light />
            <p>Virtual accounting firm based in Eagle, Idaho.</p>
          </div>
          <nav aria-label="Footer">
            <Link href="/services">Services</Link>
            <Link href="/about">About us</Link>
            <Link href="/contact">Contact</Link>
          </nav>
          <address>
            <a href="tel:+12086080931">(208) 608-0931</a>
            <a href="mailto:admin@superiorcloudaccounting.com">admin@superiorcloudaccounting.com</a>
          </address>
        </div>
        <div className="copyright">© {new Date().getFullYear()} Superior Cloud Accounting</div>
      </div>
    </footer>
  )
}
