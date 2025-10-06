'use client'
import Image from 'next/image';
import React from 'react';
import { FaPlay } from 'react-icons/fa';
import { useInView } from '@/app/hooks/useInView';

const Services = () => {
  const [videoRef, videoInView] = useInView();
  const [photoRef, photoInView] = useInView();
  const [bragRef, bragInView] = useInView();

  return (
    <section className="w-full py-24 px-4 col-center gap-24 sm:px-6 lg:px-8">
      <h2 className="text-4xl sm:text-5xl text-center font-bold text-white mb-16">
        Our Services
      </h2>

      <div className='flex flex-col gap-6 justify-center'>
        <div className='flex flex-col md:flex-row gap-6'>
          {/* Video Generation Card */}
          <div
            ref={videoRef}
            className={`p-4 bg-white/10 col-center gap-10 rounded-2xl max-w-md sm:max-w-lg min-h-[400px] transition-all duration-700 ${
              videoInView ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
            }`}
          >
            <div className='col gap-6 mt-10 px-6'>
              <h4 className='text-3xl text-white'>Video Generation</h4>
              <p className='text-white/70 max-w-[500px]'>The world's most powerful AI photo and video art generation engine. What will you create?</p>
            </div>
            <div className='w-full h-[200px] md:h-[250px] lg:h-[400px] relative rounded-2xl bg-[#06031B] overflow-hidden'>
              <Image src='/Service/service-3.png' alt='service' fill className='object-contain' />
              <div className='absolute top-10 left-10 py-1 px-4 w-[250px] rounded-md bg-purple-500'>
                <p className='text-white uppercase font-semibold'>Video Generated!</p>
                <p className='text-white/70 text-xs ml-full uppercase'>Just Now</p>
                <div className='absolute w-10 aspect-square rounded-md right-4 -bottom-4 bg-white/70'>
                  <Image src="/Logo.png" alt='Logo' fill className='object-cover scale-75' />
                </div>
              </div>
              <div className='absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-2 w-[90%]'>
                <div className='text-2xl text-white'><FaPlay /></div>
                <div className='h-0.5 flex-1 bg-white'></div>
              </div>
            </div>
          </div>

          {/* Photo Editing Card */}
          <div
            ref={photoRef}
            className={`relative col bg-white/10 justify-end pb-16 gap-10 border border-white/20 rounded-2xl overflow-hidden max-w-md sm:max-w-lg min-h-[400px] transition-transform duration-700 ${
              photoInView ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            }`}
          >
            <div className='absolute top-0 left-0 w-full h-full'>
              <Image src="/Service/service-2.png" alt='Photo' fill className='object-cover opacity-80' />
            </div>
            <div className='col gap-6 mt-10 z-10 px-6'>
              <h4 className='text-3xl text-white'>Photo Editing</h4>
              <p className='text-white/70 max-w-[500px]'>
                Automatically enhance your photos using our AI app's photo editing feature. Try it now!
              </p>
            </div>
          </div>
        </div>

        {/* Bragging Card */}
        <div
          ref={bragRef}
          className={`w-full p-4 border h-[400px] relative rounded-xl border-white/20 overflow-hidden transition-transform duration-700 ${
            bragInView ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <Image src='/Service/service-1.png' alt='Image' fill className='object-cover' />
          <div className='absolute top-0 left-0 w-full h-full flex flex-col justify-center items-center text-center gap-4 px-6'>
            <h3 className='text-4xl sm:text-5xl font-bold text-white'>Smartest AI</h3>
            <p className='text-white/70 max-w-[500px]'>Brainwave unlocks the potential of AI-powered applications</p>
            <div className='flex flex-wrap justify-center gap-4 mt-4'>
              <span className='bg-white/20 text-white px-4 py-2 rounded-full text-sm'>Photo Generating</span>
              <span className='bg-white/20 text-white px-4 py-2 rounded-full text-sm'>Photo Enhance</span>
              <span className='bg-white/20 text-white px-4 py-2 rounded-full text-sm'>Seamless Integration</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
