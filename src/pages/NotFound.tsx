import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { usePageMeta } from '../lib/seo';

export function NotFound() {
  usePageMeta({
    title: 'Page Not Found | Maharaja Hotel, Sri Ganganagar',
    description: 'The requested page could not be found on the Maharaja Hotel Sri Ganganagar website.',
    path: '/404',
  });

  return (
    <section className="py-28 sm:py-36">
      <div className="container-editorial text-center">
        <p className="eyebrow tabular-nums">404</p>
        <h1 className="mt-3 font-serif text-[clamp(2.5rem,5vw,4.2rem)] text-espresso">
          Page not found
        </h1>
        <p className="mx-auto mt-4 max-w-md text-[15px] leading-relaxed text-umber">
          The page you requested may have moved. Explore Maharaja Hotel Sri Ganganagar from the
          home page or reach our front desk directly.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3.5">
          <Link to="/" className="btn-primary">
            <span>Return Home</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link to="/contact" className="btn-outline-dark">
            Contact &amp; Inquiries
          </Link>
        </div>
      </div>
    </section>
  );
}
