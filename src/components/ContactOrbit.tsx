import { useRef } from 'react';
import type { CSSProperties, PointerEvent } from 'react';
import { ArrowUpRight, Mail } from 'lucide-react';
import { prefersReducedMotion } from '../hooks/useReducedMotion';
import { links, whatsappLink } from '../data/portfolio';
import './ContactOrbit.css';

const channels = [
  { label: 'Correo', href: links.email, logo: '', external: false },
  { label: 'WhatsApp', href: whatsappLink(), logo: '/logos/whatsapp.webp', external: true },
  { label: 'LinkedIn', href: links.linkedin, logo: '/logos/link.webp', external: true },
  { label: 'GitHub', href: links.github, logo: '/logos/github.webp', external: true },
];

const skills = ['UX/UI', 'Odoo', 'Python', 'QA', 'IA', 'React'];

export default function ContactOrbit() {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    const node = ref.current;
    if (!node || event.pointerType === 'touch' || prefersReducedMotion()) return;
    const rect = node.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    node.style.setProperty('--tilt-x', `${((0.5 - y) * 18).toFixed(2)}deg`);
    node.style.setProperty('--tilt-y', `${((x - 0.5) * 24).toFixed(2)}deg`);
  };

  const handleLeave = () => {
    const node = ref.current;
    if (!node) return;
    node.style.setProperty('--tilt-x', '0deg');
    node.style.setProperty('--tilt-y', '0deg');
  };

  return (
    <div className="orbit" ref={ref} onPointerMove={handleMove} onPointerLeave={handleLeave}>
      <div className="orbit__glow" aria-hidden="true" />
      <div className="orbit__scene">
        <div className="orbit__ring orbit__ring--b" aria-hidden="true">
          {skills.map((skill, index) => (
            <span
              key={skill}
              className="orbit__chip"
              style={{ '--a': `${index * (360 / skills.length)}deg` } as CSSProperties}
            >
              {skill}
            </span>
          ))}
        </div>

        <div className="orbit__ring orbit__ring--a">
          {channels.map((channel, index) => (
            <a
              key={channel.label}
              className="orbit__link"
              href={channel.href}
              aria-label={channel.label}
              target={channel.external ? '_blank' : undefined}
              rel={channel.external ? 'noopener noreferrer' : undefined}
              style={{ '--a': `${index * (360 / channels.length)}deg` } as CSSProperties}
            >
              {channel.logo ? <img src={channel.logo} alt="" /> : <Mail size={22} />}
            </a>
          ))}
        </div>

        <a className="orbit__core" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
          <span>Escríbeme</span>
          <ArrowUpRight size={22} />
        </a>
      </div>
    </div>
  );
}
