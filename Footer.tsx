import React from 'react';
import { siteConfig } from '../../config/siteConfig';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-primary text-slate-400 py-16">
      <div className="max-w-screen-2xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand Col */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-serif font-bold text-white mb-4">{siteConfig.brand.logoText}</h3>
            <p className="max-w-sm mb-6">
              Experience the pinnacle of care and luxury. We are dedicated to bringing out your inner radiance through tailored treatments.
            </p>
          </div>

          {/* Links Cols */}
          {siteConfig.footer.columns.map((col) => (
            <div key={col.title}>
              <h4 className="text-white font-medium mb-4">{col.title}</h4>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="hover:text-accent transition-colors text-sm">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-slate-800 mt-12 pt-8 text-sm flex flex-col md:flex-row justify-between items-center">
          <p>{siteConfig.footer.copyright}</p>
          <p className="mt-2 md:mt-0">Designed for Excellence.</p>
        </div>
      </div>
    </footer>
  );
};