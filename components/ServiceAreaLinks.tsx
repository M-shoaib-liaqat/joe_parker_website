import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import { TOWNS, TOWN_ORDER } from '../data/towns';

interface ServiceAreaLinksProps {
  /** Lower-case service name used in the link text, e.g. "EICR certificates" */
  service: string;
}

/**
 * Cross-links a service page to every town landing page with descriptive anchors
 * ("Electrician in Chelmsford"), so link equity flows service <-> town.
 */
const ServiceAreaLinks: React.FC<ServiceAreaLinksProps> = ({ service }) => (
  <div className="bg-gray-50 border border-gray-100 rounded-2xl p-6 mb-10">
    <h2 className="text-2xl font-bold text-brand-deep mb-2">Where We Provide {service.charAt(0).toUpperCase() + service.slice(1)}</h2>
    <p className="text-base text-gray-600 mb-4">
      We cover {service} across Essex and East London. Choose your area to see how we work locally:
    </p>
    <ul className="grid grid-cols-2 md:grid-cols-3 gap-2">
      {TOWN_ORDER.map((name) => (
        <li key={name}>
          <RouterLink to={TOWNS[name].slug} className="flex items-center gap-2 text-sm font-semibold text-brand-electric hover:underline">
            <MapPin size={14} className="shrink-0" /> Electrician in {name}
          </RouterLink>
        </li>
      ))}
    </ul>
  </div>
);

export default ServiceAreaLinks;
