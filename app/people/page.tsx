import { PeoplePage } from '@/components/site/SitePages'
import { PublicFrame } from '@/components/site/PublicFrame'

export const metadata = { title: 'Team' }

export default function Page() {
  return (
    <PublicFrame>
      <PeoplePage />
    </PublicFrame>
  )
}
