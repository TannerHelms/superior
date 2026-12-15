import Image from "next/image"
import styles from "../about/about.module.css"

interface TeamMemberProps {
  name: string
  title: string
  image: string
  bio: string
  scale?: number
  origin?: string
  priority?: boolean
}

export default function TeamMember({ name, title, image, bio, scale = 1, origin, priority }: TeamMemberProps) {
  return (
    <article className="reveal">
      <div className={styles.portrait}>
        <Image
          src={image}
          alt={name}
          fill
          priority={priority}
          sizes="(max-width: 639px) 100vw, (max-width: 1079px) 50vw, (max-width: 1319px) 25vw, 282px"
          style={{ transform: `scale(${scale})`, transformOrigin: origin }}
        />
      </div>
      <h2 className={styles.name}>{name}</h2>
      <p className={styles.role}>{title}</p>
      <p className={styles.bio}>{bio}</p>
    </article>
  )
}
