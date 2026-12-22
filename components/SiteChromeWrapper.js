import SiteChromeClient from '@/components/SiteChrome'
import { getSiteContact, getSiteSocials } from '@/lib/site'

export default async function SiteChromeWrapper({ children }) {
  const [contact, socials] = await Promise.all([getSiteContact(), getSiteSocials()])

  return <SiteChromeClient contact={contact} socials={socials}>{children}</SiteChromeClient>
}