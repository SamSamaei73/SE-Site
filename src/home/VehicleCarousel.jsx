import GlassyCarousel from '@/components/ui/glassy-coverflow-carousel';
import './vehicle-carousel.css';

export default function VehicleCarousel({ vehicles }) {
  const items = vehicles.map(vehicle => ({
    id: vehicle.id,
    title: vehicle.title,
    subtitle: vehicle.floor,
    description: vehicle.payload,
    image: '/assets/home/equipment/quote/' + vehicle.id + '.webp',
  }));

  return <GlassyCarousel items={items} label="Marketplace vehicle options" autoPlay interval={5000} />;
}
