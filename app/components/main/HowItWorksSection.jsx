import React from 'react'
import { FaMagic } from 'react-icons/fa'

const HowItWorksSection = () => {
  return (
    <div className="w-full py-24 px-4 sm:px-6 lg:px-8 col-center gap-16">
      <h2 className="text-3xl sm:text-5xl text-white text-center font-bold max-w-2xl">
        Turn ideas into reality in seconds
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 w-full max-w-6xl mx-auto">
        {/* Card 1 */}
        <div className="flex flex-col justify-between gap-6 p-5 bg-white/10 rounded-xl min-h-[420px] transition-all sm:min-h-[400px] max-[640px]:min-h-[460px]">
          <div>
            <h3 className="text-sm text-white/70 font-bold">Enter your idea here</h3>
            <p className="text-xs rounded-md mt-2 p-2 text-white/60 bg-white/20">
              Write a story about hardship of man
            </p>
          </div>

          <div>
            <h3 className="text-sm text-white font-bold">Select Genre</h3>
            <div className="flex justify-between mt-2 gap-2 w-full">
              {['Funny', 'Realistic', 'Lullaby'].map((item, i) => (
                <div
                  className="bg-white/20 text-xs sm:text-sm px-2 py-1 rounded-md text-white/60 flex-1 text-center"
                  key={i}
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm text-white/70 font-bold">Max words</h3>
            <p className="text-xs rounded-md mt-2 p-2 text-white/60 bg-white/20">500 words</p>
          </div>

          <div>
            <h3 className="text-sm font-bold text-white">1. Write & Outline your idea</h3>
            <p className="text-white/40 text-xs mt-1">
              Start by creating a script by adding a prompt about your idea
            </p>
          </div>
        </div>

        {/* Card 2 */}
        <div className="flex flex-col justify-between gap-6 p-5 bg-white/10 rounded-xl min-h-[420px] transition-all sm:min-h-[400px] max-[640px]:min-h-[460px]">
          <div>
            <h3 className="text-sm text-white/70 font-bold">Convert it to Audio</h3>
            <p className="text-xs rounded-md mt-2 p-2 text-white/60 bg-white/20">Enter the format</p>
          </div>
          <div>
            <h3 className="text-sm text-white/70 font-bold">Convert it to Video</h3>
            <p className="text-xs rounded-md mt-2 p-2 text-white/60 bg-white/20">Enter the format</p>
          </div>

          <div>
            <h3 className="text-sm text-white/70 font-bold">Max Size</h3>
            <p className="text-xs rounded-md mt-2 p-2 text-white/60 bg-white/20">100 - 200 MB</p>
          </div>

          <div>
            <h3 className="text-sm font-bold text-white">2. Customize and give your requirements</h3>
            <p className="text-white/40 text-xs mt-1">
              And then boom — the AI will create it instantly
            </p>
          </div>
        </div>

        {/* Card 3 */}
        <div className="flex flex-col justify-between gap-6 p-5 bg-white/10 rounded-xl min-h-[420px] transition-all sm:min-h-[400px] max-[640px]:min-h-[460px]">
          <div className='w-full flex justify-center'>

            <div className='aspect-square w-[70%] bg-white/10 rounded-full center p-4'>
              <div className='w-full aspect-square bg-white/10 rounded-full center p-4'>
                <div className='w-full aspect-square bg-white/10 rounded-full center p-4'>
                  <div className='w-[60%] bg-white aspect-square rounded-full center'>
                    <FaMagic className='text-green-500 text-2xl sm:text-3xl md:text-4xl' />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold text-white">3. Finish and export</h3>
            <p className="text-white/40 text-xs mt-1">
              Click the export button — your video is ready!
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HowItWorksSection
