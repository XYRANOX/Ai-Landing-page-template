import React from 'react';
import AnimatedLine from './For Main/AnimatedLine';

const BackgroundEffects = () => {
  return (
    <>
      {/* Animated Lines */}
      <AnimatedLine height='h-[250px]' background='bg-purple-500' position='top-24 left-24' />
      <AnimatedLine height='h-[250px]' background='bg-purple-500' position='top-36 left-36' />
      <AnimatedLine height='h-[250px]' background='bg-purple-500' position='top-48 left-48' />
      <AnimatedLine height='h-[500px]' background='bg-purple-500' position='top-24 right-24' />
      <AnimatedLine height='h-[500px]' background='bg-purple-500' position='top-36 right-36' />

      {/* Blurred Circle */}
      <div className='absolute left-1/2 -translate-x-1/2 w-[40%] aspect-square -top-1/3 rounded-full blur-3xl opacity-50 bg-purple-500'></div>

      {/* Grid Overlay */}
      <div className='w-full absolute top-0 left-0'>
        <img src="/grid.svg" alt="grid" className='w-full h-full object-cover' />
      </div>
    </>
  );
};

export default BackgroundEffects;
