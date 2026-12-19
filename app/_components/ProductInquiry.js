'use client';

import { useState } from 'react';
import ProductsSection from './ProductsSection';
import ValuesSection from './ValuesSection';
import ContactSection from './ContactSection';

export default function ProductInquiry() {
  const [productId, setProductId] = useState('');

  return (
    <>
      <ProductsSection onQuote={setProductId} />
      <ValuesSection />
      <ContactSection productId={productId} onProductChange={setProductId} />
    </>
  );
}
