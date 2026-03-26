import React from 'react';
import { motion } from 'framer-motion';

export const Skeleton: React.FC = () => {
  return (
    <div className="w-full h-full bg-white/5 relative overflow-hidden">
      <motion.div
        initial={{ x: '-100%' }}
        animate={{ x: '100%' }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
      />
    </div>
  );
};

export const ProductSkeleton: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="aspect-[3/4] w-full">
        <Skeleton />
      </div>
      <div className="space-y-2">
        <div className="h-4 w-3/4">
          <Skeleton />
        </div>
        <div className="h-3 w-1/2">
          <Skeleton />
        </div>
      </div>
    </div>
  );
};
