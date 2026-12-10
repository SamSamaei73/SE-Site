import GlassyCarousel from '@/components/ui/glassy-coverflow-carousel';

const items = [
  { id: 'van-low-roof', title: 'Cargo Van, Low Roof', subtitle: 'About 2,600 lb payload', image: '/assets/home/equipment/quote/van-low-roof.webp' },
  { id: 'van-extended', title: 'Extended Sprinter Van', subtitle: 'About 4,500 lb payload', image: '/assets/home/equipment/quote/van-extended.webp' },
  { id: 'truck-medium', title: 'Straight Truck, 17 to 20 ft', subtitle: 'About 7,000 lb payload', image: '/assets/home/equipment/quote/truck-medium.webp' },
];

export default function GlassyCarouselDemo() {
  return <GlassyCarousel label="Marketplace vehicle options" items={items} interval={5000} autoPlay />;
}
