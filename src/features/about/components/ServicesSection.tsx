import Reveal from '@/components/ui/Reveal';
import ServiceCard from '@/features/about/components/ServiceCard';

const SERVICES = [
  {
    title: 'Frontend development',
    tags: ['UI/UX Design', 'Design to Code'],
    description: 'I work with HTML/CSS, Framer and WordPress.',
    image: '/service-illustration.svg',
    imageAlt: 'A smartphone website design surrounded by floating interface cards.',
  },
];

export default function ServicesSection() {
  const singleService = SERVICES.length === 1;

  return (
    <Reveal className="mt-8 grid grid-cols-1 justify-items-center gap-6 md:grid-cols-2 lg:grid-cols-3">
      {SERVICES.map((service) => (
        <div
          key={service.title}
          className={singleService ? 'md:col-span-2 lg:col-span-3' : undefined}
        >
          <ServiceCard {...service} />
        </div>
      ))}
    </Reveal>
  );
}
