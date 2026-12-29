import { Link } from 'react-router-dom';
import { ArrowRight, Instagram, Linkedin, Twitter, Youtube } from 'lucide-react';
import Logo from './Logo';

const stats = [
  { value: '100+', label: 'Premium Properties' },
  { value: '50+', label: 'Happy Investors' },
  { value: '10+', label: 'Prime Locations' },
];

const links = [
  { label: 'About Us', to: '/#about' },
  { label: 'Properties', to: '/properties' },
  { label: 'Contact', to: '/#contact' },
  { label: 'Privacy Policy', to: '/privacy' },
  { label: 'Terms & Conditions', to: '/terms' },
];

const socials = [
  { icon: Instagram, label: 'Instagram' },
  { icon: Linkedin, label: 'LinkedIn' },
  { icon: Twitter, label: 'X' },
  { icon: Youtube, label: 'YouTube' },
];

export default function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-navy-deep text-white">
      <div className="absolute inset-0 -z-10">
        <img
          src="/images/dubai-skyline-dusk.jpg"
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="h-full w-full object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-deep via-navy-deep/85 to-navy-deep/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-transparent to-navy-deep/70" />
      </div>

      <div className="shell py-14 sm:py-16">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div>
            <Logo tone="light" />
            <p className="mt-6 text-[12px] uppercase tracking-[0.18em] text-gold">
              Smarter Technology. Better Investments.
            </p>
            <p className="mt-4 max-w-[400px] text-[13px] leading-[1.8] text-white/60">
              Let BrightNexa help you find the right property with AI-driven insights, 3D tours and
              personalized recommendations.
            </p>
            <Link
              to="/properties"
              className="mt-7 inline-flex items-center gap-2 rounded-md bg-gold px-5 py-3 text-[12.5px] font-medium text-navy-deep transition-all duration-300 hover:bg-[#c9a659] hover:shadow-lift"
            >
              Explore Properties
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.8} />
            </Link>
          </div>

          <div className="flex flex-col justify-center">
            <div className="grid grid-cols-2 gap-y-8 sm:grid-cols-4 sm:divide-x sm:divide-white/12">
              {stats.map((stat) => (
                <div key={stat.label} className="sm:px-5 sm:first:pl-0">
                  <p className="text-[26px] font-medium tracking-[-0.02em] text-white">{stat.value}</p>
                  <p className="mt-1 text-[11px] text-white/55">{stat.label}</p>
                </div>
              ))}
              <div className="sm:px-5">
                <p className="text-[15px] font-medium leading-[1.35] tracking-[-0.01em] text-white">
                  Your Next
                  <br />
                  Investment Awaits.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-6 border-t border-white/12 pt-6 lg:flex-row lg:items-center lg:justify-between">
          <nav className="flex flex-wrap items-center gap-x-7 gap-y-3" aria-label="Footer">
            {links.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                className="text-[12px] text-white/60 transition-colors duration-300 hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {socials.map((social) => (
              <a
                key={social.label}
                href="#"
                aria-label={social.label}
                className="grid h-8 w-8 place-items-center rounded-full border border-white/15 text-white/70 transition-all duration-300 hover:border-gold/60 hover:text-gold"
              >
                <social.icon className="h-3.5 w-3.5" strokeWidth={1.5} />
              </a>
            ))}
          </div>
        </div>

        <p className="mt-6 text-[11px] text-white/40">
          © {new Date().getFullYear()} BrightNexa AI System. All rights reserved. Dubai, United Arab
          Emirates.
        </p>
      </div>
    </footer>
  );
}
