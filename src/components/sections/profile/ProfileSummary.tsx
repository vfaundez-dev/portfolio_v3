import type { ProfileSummaryContent } from "@/data/profile"

import styles from "./profile-summary.module.css"

interface ProfileSummaryProps {
  summary: ProfileSummaryContent
}

export function ProfileSummary({ summary }: ProfileSummaryProps) {
  return <p className={styles.text}>{summary.description}</p>
}
