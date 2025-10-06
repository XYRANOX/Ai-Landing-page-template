import React from 'react'
import { RiStarFill } from "react-icons/ri";
import { BsFillPatchCheckFill } from "react-icons/bs"
import { FaUserAlt } from "react-icons/fa"
import Button from '../Reusable/Button';
import { BsStars } from "react-icons/bs"
import { IoIosArrowDown } from "react-icons/io"
import { IoAdd } from "react-icons/io5"
import { BsSendFill } from "react-icons/bs"
import { IoCopy } from "react-icons/io5"
import { TbCircuitChangeover } from "react-icons/tb"
import { FiDownload } from "react-icons/fi"
import { FaWandMagicSparkles } from "react-icons/fa6";
import { FaMicrophone } from "react-icons/fa"
import { RxCross2 } from "react-icons/rx"
import { FaPlay } from "react-icons/fa"
import Image from 'next/image';
import AnimatedLine from '../For Main/AnimatedLine';

const StartSection = () => {
    return (
        <div id='start' className=' text-white relative pt-10 pb-10 overflow-hidden flex flex-col items-center gap-8' >

            {/* Top Text and button */}

            <div className='flex gap-3  items-center text-sm px-3 z-20 py-1 xl:mt-10 rounded-lg animate-fadeInTop bg-gradient-to-r from-green-500 to-yellow-500  '>
                <div><RiStarFill /></div>
                <div>More Than Your Average AI</div>
            </div>

            <h2 className='text-3xl xl:text-5xl font-bold max-w-[350px] sm:max-w-sm md:max-w-md lg:max-w-lg xl:max-w-xl 2xl:max-w-2xl z-10 text-center animate-fadeInTop '>
                Transform your ideas into seamless user interaction with the new AI
            </h2>

            <p className='w-[340px] sm:w-[55%] md:w-[50%] lg:w-[45%] z-10 xl:w-[40%] lg:mt-4 text-center text-white/70 animate-fadeInTop'>Currently used by many developers and enterprenuers to make their work easy. </p>

            <Button title='start now' href='#contact' filledButton classes='mt-5 z-10 animate-fadeInTop' />

            {/* Side box of verification and users */}

            <div className='w-full mt-18 sm:hidden z-20  2xl:block block'>

                <div className='w-[250px] bg-white/10 border ml-16 xl:ml-10 2xl:ml-16 sm:ml-[7%] -rotate-12 border-white/20 px-5 py-4 rounded-md animate-fadeInLeft'>
                    <div className='text-[50px] mb-9 text-green-500'><BsFillPatchCheckFill /></div>
                    <h3 className='text-lg mb-1 font-bold'>Verified By Developers</h3>
                    <p className=' text-sm text-white/60'>Verified by many of the senior developers in the Ai Field</p>
                </div>

                <div className='w-[200px] flex 2xl:mt-10  mt-10 rotate-12 sm:mr-[5%] lg:mr-[5%] xl:mr-[3%] 2xl:mr-[5%]  bg-white/10 border mr-10 border-white/20 rounded-full p-1 items-center justify-start gap-4 ml-auto animate-fadeInRight'>
                    <div className='rounded-full bg-green-500 text-sm w-10 center aspect-square'><FaUserAlt /></div>
                    <div className='col'>
                        <h4 className='text-md font-bold'>120000+</h4>
                        <p className='text-sm -mt-1 text-green-500'>Active Users</p>
                    </div>
                </div>

            </div>

            {/* Bento Grid with Ai Demo */}

            <div className='flex flex-col md:flex-row gap-2 z-20 md:w-[700px] lg:w-[800px] w-[350px] 2xl:-mt-[250px] mt-18 xl:mt-10 animate-fadeInBottom px-5 sm:px-0'>

                {/* Text into voice grid */}

                <div className='flex w-full md:w-[32%] gap-2' >

                    <div className='md:w-full w-[90%] border border-white/10 rounded-lg col justify-between gap-10 md:gap-5 px-3 py-5 bg-white/10'>
                        <div className=' center gap-2'>
                            <div className='text-green-500'><BsStars /></div>
                            <p className='text-md font-bold'>Turn Your Text Into Voice</p>
                        </div>

                        <div className='col gap-3'>
                            <h3 className='text-white/90 text-md'>Select video type</h3>
                            <div className='w-full px-3 py-1.5 between rounded-md bg-white/20'>
                                <p className='text-white/70 text-sm'> I want explainer video</p>
                                <div><IoIosArrowDown /></div>
                            </div>
                        </div>

                        <div className='col gap-3'>
                            <h3 className='text-white/90 text-md'>Write your prompt</h3>
                            <div className='w-full px-3 py-1.5 rounded-md bg-white/20'>
                                <p className='text-white/70 text-sm'> Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt, dolores.</p>
                            </div>
                        </div>

                        <div className='w-full bg-gradient-to-r from-green-500 to-yellow-500  text-white mt-2 py-2 center rounded-md uppercase text-sm font-bold'>
                            Generate
                        </div>

                    </div>

                    <div className='min-w-[60px] md:hidden bg-white/10 px-2 py-3 rounded-full justify-between col-center'>
                        <div className='w-full bg-white/20 center aspect-square rounded-full text-xl'><IoCopy /></div>
                        <div className='w-full bg-white/20 center aspect-square rounded-full text-xl'><TbCircuitChangeover /></div>
                        <div className='w-full bg-white/20 center aspect-square rounded-full text-xl'><FiDownload /></div>
                        <div className='w-full bg-white/20 center aspect-square rounded-full text-xl'><FaWandMagicSparkles /></div>
                        <div className='w-full bg-white/20 center aspect-square rounded-full text-xl'><FaMicrophone /></div>
                        <div className='w-full bg-white/20 center aspect-square rounded-full text-xl'><RxCross2 /></div>
                    </div>

                </div>

                {/* Middle Grid */}

                <div className='w-full md:w-[64%] col gap-2 '>

                    {/* Upper Grid */}

                    <div className='md:h-[60%] h-[200px] bg-white/10 col p-2 rounded-md w-full'>
                        <div className='h-full col gap-2 p-3'>
                            <div className='rounded-full px-3 py-1 bg-gradient-to-r from-green-500 to-yellow-500  text-sm ml-auto'>
                                Hi!
                            </div>
                            <div className=' mr-auto flex gap-2 '>
                                <p className='bg-white/30 text-white/80 px-3 text-sm rounded-full py-1'>Hello! How can I help you ?</p>
                            </div>
                        </div>
                        <div className='rounded-md bg-white/20 pl-2 pr-4  py-2 between'>
                            <div className='center gap-2 text-xl text-white'>
                                <IoAdd />
                                <p className='text-white/30 text-sm'>Ask Anything from me</p>
                            </div>
                            <div className='text-white '>
                                <BsSendFill />
                            </div>
                        </div>
                    </div>

                    {/* Lower Grid */}

                    <div className='h-[40%] rounded-md bg-white/10 center w-full'>
                        <div className='text-2xl'><FaPlay /></div>
                        <div className='w-[80%]'>
                            <Image src='/voicetrack.png' alt='Voice Track' width={1000} height={1000} className='w-full h-full object-cover' />
                        </div>
                    </div>
                </div>

                {/* Some Icons Grid */}

                <div className='xl:w-[8%] hidden md:flex w-[60px] bg-white/10 px-2 py-3 rounded-full gap-4 justify-between col-center'>
                    <div className='w-full bg-white/20 center aspect-square rounded-full text-xl'><IoCopy /></div>
                    <div className='w-full bg-white/20 center aspect-square rounded-full text-xl'><TbCircuitChangeover /></div>
                    <div className='w-full bg-white/20 center aspect-square rounded-full text-xl'><FiDownload /></div>
                    <div className='w-full bg-white/20 center aspect-square rounded-full text-xl'><FaWandMagicSparkles /></div>
                    <div className='w-full bg-white/20 center aspect-square rounded-full text-xl'><FaMicrophone /></div>
                    <div className='w-full bg-white/20 center aspect-square rounded-full text-xl'><RxCross2 /></div>
                </div>
            </div>

            {/* Animating Lines */}

            <AnimatedLine height='h-[250px] md:block hidden' background='bg-purple-500' position='top-24 left-24' />
            <AnimatedLine height='h-[250px] md:block hidden' background='bg-green-500' position='top-36 left-36' />
            <AnimatedLine height='h-[250px] md:block hidden' background='bg-yellow-500' position='top-48 left-48' />
            <AnimatedLine height='h-[500px] md:block hidden' background='bg-purple-500' position='top-24 right-12 lg:right-24' />
            <AnimatedLine height='h-[500px] md:block hidden' background='bg-green-500' position='top-36 right-24 lg:right-36' />

            <div className='absolute left-1/2 -translate-x-1/2 w-[40%] aspect-square -top-1/3 rounded-full blur-3xl opacity-50 bg-gradient-to-r from-green-500 to-yellow-500 '>
            </div>

            <div className='w-[100%] absolute top-0 left-0'>
                <Image src="/grid.svg" alt='grid' width={1000} height={1000} className='size-full object-cover' />
            </div>

        </div>
    )
}

export default StartSection