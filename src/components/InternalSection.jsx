// src/components/InternalSection.jsx

import img1 from '../assets/images/blogs/bg.png';
import img2 from '../assets/images/blogs/stor3.jpg';
import img3 from '../assets/images/contactback.jpg';

import Snobi1 from '../assets/images/blogdetail/snobi1.jpg';
import Snobi2 from '../assets/images/blogdetail/snobi2.jpg';
import Snobi3 from '../assets/images/blogdetail/snobi3.jpg';
import Snobi4 from '../assets/images/blogdetail/snobi4.jpg';
import Artha2 from '../assets/images/blogdetail/arthaa2.jpg';
import Artha3 from '../assets/images/blogdetail/arthaa3.jpg';

import { Link } from 'react-router-dom';

const internals = [
  {
    id: '3',
    label: '',
    text: "2025 Interior Design Trends:<br />What's In, What's Out, and What's Next",
    image: img1,
    alt: "2025 interior design trends",
  },
  {
    id: '4',
    label: '',
    text: 'Parametric Design: The Future of Creative Architecture',
    image: img2,
    alt: 'Parametric architecture design',
  },
  {
    id: '5',
    label: '',
    text: 'Common On-Site Challenges and How Professionals Solve Them (2025 Guide)',
    image: img3,
    alt: 'Construction site challenges',
  },
  {
    id: '6',
    label: '',
    text: 'The End of the Perfect Home: Why Indian Interiors Are Becoming More Personal',
    image: Snobi1,
    alt: 'Personal and expressive Indian interiors',
  },
  {
    id: '7',
    label: '',
    text: 'Beyond Green Buildings: What Does Climate-Responsive Architecture Actually Look Like in India?',
    image: Artha2,
    alt: 'Climate-responsive architecture',
  },
  {
    id: '8',
    label: '',
    text: "Why We're Moving Away From Minimalism and What Comes Next",
    image: Snobi2,
    alt: 'Warm contemporary interior design',
  },
  {
    id: '9',
    label: '',
    text: 'Designing for How You Live, Not How Your Home Looks on Instagram',
    image: Artha3,
    alt: 'A home designed around everyday life',
  },
  {
    id: '10',
    label: '',
    text: 'Materials That Age Well: Why Longevity Is Becoming the New Luxury',
    image: Snobi3,
    alt: 'Natural materials and timeless interiors',
  },
];

export default function InternalSection() {
  return (
    <section className="bg-[#FFF6ED] py-6 sm:py-8 md:py-10 md:-mb-32">
      <div className="max-w-[85rem] mx-auto px-4 sm:px-6 md:px-8">
        <h2 className="text-5xl sm:text-8xl md:text-10xl lg:text-[12rem] font-medium tracking-tight text-black font-inter mb-8 sm:mb-12">
          INTERNAL
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-6">
          {internals.map((item) => (
            <Link
              key={item.id}
              to={`/blog/${item.id}`}
              className="flex flex-col items-center w-full max-w-[400px] mx-auto hover:opacity-90 transition-opacity"
            >
              <div className="bg-white rounded-t-[20px] w-full p-4 sm:p-6 flex flex-col h-[160px]">
                <span className="text-xs sm:text-sm font-inter font-medium text-black/70 tracking-wide mb-2">
                  {item.label}
                </span>
                <span
                  className="text-lg sm:text-xl font-inter font-normal text-black leading-tight flex-1"
                  dangerouslySetInnerHTML={{ __html: item.text }}
                />
              </div>

              <img
                src={item.image}
                alt={item.alt}
                className="w-full h-32 sm:h-64 object-cover rounded-b-[20px]"
                draggable={false}
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
