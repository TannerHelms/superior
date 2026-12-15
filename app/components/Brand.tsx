import Image from 'next/image'
import Link from 'next/link'

export default function Brand({ light = false }: { light?: boolean }) {
  return (
    <Link className="brand" href="/">
      <Image
        src={light ? '/superior-logo-light.png' : '/superior-logo.png'}
        alt="Superior Cloud Accounting"
        width={220}
        height={60}
        priority={!light}
        unoptimized
      />
    </Link>
  )
}
