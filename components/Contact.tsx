import React from 'react';
import { Button } from './Button'; 

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-wood-200">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="bg-white p-10 rounded-2xl shadow-xl text-center">
          <h2 className="text-3xl font-serif font-bold text-wood-900 mb-8">お問い合わせ</h2>
          <Button type="button" className="px-12">送信する</Button>
        </div>
      </div>
    </section>
  );
};