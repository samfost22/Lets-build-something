'use client';

import Link from 'next/link';
import { AdventureCategory } from '@/types/chat';

interface CategoryCardProps {
  category: AdventureCategory;
  label: string;
  icon: React.ReactNode;
  image: string;
  tripCount: number;
}

export default function CategoryCard({
  category,
  label,
  icon,
  image,
  tripCount,
}: CategoryCardProps) {
  return (
    <Link href={`/browse?category=${category}`}>
      <div className="group relative aspect-[4/3] rounded-xl overflow-hidden cursor-pointer">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-300 group-hover:scale-110"
          style={{ backgroundImage: `url(${image})` }}
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

        {/* Content */}
        <div className="absolute inset-0 p-4 flex flex-col justify-end">
          <div className="flex items-center gap-2 text-white">
            <span className="w-6 h-6">{icon}</span>
            <h3 className="text-body-lg font-semibold">{label}</h3>
          </div>
          <p className="text-small text-white/80 mt-1">
            {tripCount} adventures
          </p>
        </div>
      </div>
    </Link>
  );
}
