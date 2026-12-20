'use client';

import React, { useCallback, useState } from 'react';
import { Preloader } from '@/components/ui/Preloader';
import { KiranaExperience } from '@/components/three/KiranaExperience';
import { ProductInfoSection } from '@/components/sections/ProductInfoSection';
import { ShopSection } from '@/components/sections/ShopSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { ReviewsSection } from '@/components/sections/ReviewsSection';
import { FaqSection } from '@/components/sections/FaqSection';

export default function HomePage() {
  const [sceneReady, setSceneReady] = useState(false);

  const handleSceneReady = useCallback(() => {
    setSceneReady(true);
  }, []);

  return (
    <>
      <Preloader ready={sceneReady} />
      <KiranaExperience onSceneReady={handleSceneReady} />
      <ProductInfoSection />
      <ShopSection />
      <AboutSection />
      <ReviewsSection />
      <FaqSection />
    </>
  );
}
