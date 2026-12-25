import styles from './GitHubIcon.module.css'

const icon = `${import.meta.env.BASE_URL}main/skills/github.svg`

export default function GitHubIcon() {
    return (
        <span
            className={styles.icon}
            aria-hidden="true"
            style={{ maskImage: `url("${icon}")`, WebkitMaskImage: `url("${icon}")` }}
        />
    )
}
