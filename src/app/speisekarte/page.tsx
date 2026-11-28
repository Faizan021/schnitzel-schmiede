import React from 'react';
import { MenuSection } from '@/components/menu/MenuSection';
import { MenuPageHeader } from '@/components/menu/MenuPageHeader';

export const metadata = {
  title: 'Speisekarte | Schnitzel Schmiede Mönchengladbach',
  description:
    'Entdecken Sie unsere handpanierten Schnitzel, Burger, Loaded Fries und hausgemachten Saucen. Regionale Spezialitäten & Veggie-Optionen. Online bestellen über Google oder telefonisch.',
};

export default function SpeisekartePage() {
  return (
    <div className="py-8 sm:py-12">
      <MenuPageHeader />
      <MenuSection />
    </div>
  );
}
