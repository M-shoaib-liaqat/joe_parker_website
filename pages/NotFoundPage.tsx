import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Phone } from 'lucide-react';
import SEO from '../components/SEO';
import { BUSINESS_INFO } from '../constants';

/** Catch-all for unknown URLs. Noindex so soft-404s never get indexed. */
const NotFoundPage: React.FC = () => (
  <>
    <SEO
      title="Page Not Found | Parker Electrical Solutions"
      description="The page you were looking for could not be found."
      noindex
    />
    <div className="bg-brand-light py-24">
      <div className="container mx-auto px-4 max-w-2xl text-center">
        <h1 className="text-4xl font-black text-brand-deep mb-4">Page not found</h1>
        <p className="text-lg text-gray-700 mb-8">
          Sorry, we couldn't find that page. You can head back to the homepage, browse the areas we cover, or call us directly.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <RouterLink to="/" className="bg-brand-orange hover:bg-orange-600 text-white px-8 py-4 rounded-xl font-bold">
            Back to Home
          </RouterLink>
          <RouterLink to="/areas" className="bg-white text-brand-deep hover:bg-gray-100 px-8 py-4 rounded-xl font-bold border border-gray-200">
            Areas We Cover
          </RouterLink>
          <a href={`tel:${BUSINESS_INFO.phone}`} className="bg-brand-deep text-white px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-2">
            <Phone size={20} /> Call Now
          </a>
        </div>
      </div>
    </div>
  </>
);

export default NotFoundPage;
