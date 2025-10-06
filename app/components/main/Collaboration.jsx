import React from 'react';
import Image from 'next/image';
import GrowingLine from '../Reusable/GrowingLine';

const logos = [
    '/Collaboration/discord.png',
    '/Collaboration/figma.png',
    '/Collaboration/framer.png',
    '/Collaboration/notion.png',
    '/Collaboration/photoshop.png',
    '/Collaboration/protopie.png',
    '/Collaboration/raindrop.png',
    '/Collaboration/slack.png',
];

const Collaboration = () => {
    return (
        <section className="w-full col-center py-24 gap-24 px-10 relative">

            <h3 className='text-4xl sm:text-5xl w-[80%] sm:w-[70%] md:w-[60%] mx-auto font-bold text-center text-white'>Our <span className='bg-gradient-to-r from-green-500 via-green-500 to-yellow-500 text-transparent bg-clip-text'>Collaboration</span></h3>

           <div className="relative w-full max-w-[1300px] h-[300px] sm:h-[400px] md:h-[500px] flex justify-center items-center  z-20 mx-auto">

                {/* Main box  */}
                <div className="sm:w-24 w-16 aspect-square rounded-full z-50 bg-white relative  overflow-hidden">
                    <Image src="/Logo.png" alt="Logo" fill className="object-contain scale-90" />
                </div>

                {/* Top Left  */}
                <div className='absolute top-0 h-[48%] overflow-hidden flex justify-start items-start  left-[20%] w-[30%]'>
                    <div className="sm:w-18 w-10 aspect-square rounded-full bg-white relative  overflow-hidden">
                        <Image src={logos[0]} alt="Logo" fill className="object-contain scale-90" />
                    </div>

                    <div className="absolute w-[90%] sm:[height:calc(100%-72px)] [height:calc(100%-40px)] overflow-hidden rounded-bl-4xl pb-1.5 pl-1.5 bg-green-500 bottom-0 left-4 sm:left-8">
                        <div className='w-[99%] [height:calc(100%-6px)]  left-1.5 bottom-1.5 bg-[#06031B] rounded-bl-4xl z-10 absolute top-0  '></div>
                    </div>

                </div>

                {/* Top Right  */}
                <div className='absolute top-0 h-[48%] overflow-hidden flex justify-end items-start  right-[20%] w-[30%]'>
                    <div className="sm:w-18 w-10 aspect-square rounded-full bg-white relative  overflow-hidden">
                        <Image src={logos[1]} alt="Logo" fill className="object-contain scale-90" />
                    </div>

                    <div className="absolute w-[90%] sm:[height:calc(100%-72px)] [height:calc(100%-40px)] overflow-hidden rounded-br-4xl bg-green-500 pb-1.5 pr-1.5 bottom-0 right-4 sm:right-8">
                        <div className='w-[98.5%] [height:calc(100%-6px)] right-1.5 bottom-1.5 bg-[#06031B] rounded-br-4xl z-10 absolute top-0  '></div>
                    </div>

                </div>

                {/* Bottom Right  */}
                <div className='absolute bottom-0 h-[48%] overflow-hidden flex justify-end items-end  right-[20%] w-[30%]'>
                    <div className="sm:w-18 w-10 aspect-square rounded-full bg-white relative  overflow-hidden">
                        <Image src={logos[2]} alt="Logo" fill className="object-contain scale-90" />
                    </div>

                    <div className="absolute w-[90%] sm:[height:calc(100%-72px)] [height:calc(100%-40px)] overflow-hidden rounded-tr-4xl bg-yellow-500 pt-1.5 pr-1.5 top-0 right-4 sm:right-8">
                        <div className='w-[98.5%] h-[96.5%]  right-1.5 top-1.5 bg-[#06031B] rounded-tr-4xl z-10 absolute bottom-0  '></div>
                    </div>

                </div>

                {/* Bottom Left  */}
                <div className='absolute bottom-0 h-[48%] overflow-hidden flex justify-start items-end  left-[20%] w-[30%]'>
                    <div className="w-10 sm:w-18 aspect-square rounded-full bg-white relative  overflow-hidden">
                        <Image src={logos[3]} alt="Logo" fill className="object-contain scale-90" />
                    </div>

                    <div className="absolute w-[90%] sm:[height:calc(100%-72px)] [height:calc(100%-40px)] bg-yellow-500 overflow-hidden rounded-tl-4xl pt-1.5 pl-1.5 top-0 left-4 sm:left-8">
                        <div className='w-[99%] h-[96.5%]  left-1.5 top-1.5 bg-[#06031B] rounded-tl-4xl z-10 absolute bottom-0  '></div>
                    </div>

                </div>

                {/* Left center  */}
                <div className='w-1/2 absolute left-0 top-1/2 flex items-center -translate-y-1/2'>
                    <div className="sm:w-18 w-10 aspect-square rounded-full bg-white relative  overflow-hidden">
                        <Image src={logos[4]} alt="Logo" fill className="object-contain scale-80" />
                    </div>

                    <div className='bg-purple-500 [width:calc(100%-72px)] h-1.5'></div>
                </div>

                {/* Left center  */}
                <div className='w-1/2 absolute right-0 top-1/2 flex  items-center -translate-y-1/2'>
                    <div className='bg-purple-500 [width:calc(100%-40px)] sm:[width:calc(100%-72px)] h-1.5'></div>
                    <div className="sm:w-18 w-10 aspect-square rounded-full bg-white relative  overflow-hidden">
                        <Image src={logos[5]} alt="Logo" fill className="object-contain scale-80" />
                    </div>
                </div>
            </div>
                 <GrowingLine top="10%" duration='5s' left='20px' height='90%' />
                 <GrowingLine top="20%" duration='5s' left='40px' height='80%' />
        </section>
    );
};

export default Collaboration;
