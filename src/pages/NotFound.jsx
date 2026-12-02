import { ArrowUpRight } from 'lucide-react'
import { PageIntro } from '../components/Shared'

export default function NotFound() {
  return (
    <div className="shell inner-page">
      <PageIntro eyebrow="Page not found" title="This route isn’t on our map.">
        The page you requested could not be found. Browse our tours, inspect our fleet, or send an enquiry to
        plan your journey.
      </PageIntro>
      <div className="teaser-actions">
        <a className="button button-primary" href="/">
          Back to Home <ArrowUpRight size={18} aria-hidden="true" />
        </a>
        <a className="text-link" href="/tours/">
          Explore tours <ArrowUpRight size={16} aria-hidden="true" />
        </a>
        <a className="text-link" href="/fleet/">
          View our fleet <ArrowUpRight size={16} aria-hidden="true" />
        </a>
        <a className="text-link" href="/contact/">
          Contact us <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
    </div>
  )
}
