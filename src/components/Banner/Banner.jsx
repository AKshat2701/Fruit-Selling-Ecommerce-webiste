import React from "react"
import BannerPng from "../../assets/fruits-splash.png"
import { motion } from "framer-motion"
import { FadeLeft, FadeUp } from "../../utility/animation"

const Banner = () => 
{
    return (
        <section className="bg-secondary/10">

            <div className="container grid grid-cols-1 md:grid-cols-2 space-y-6 md:space-y-0 py-14">
                {/* Banner Image  */}
                 <div className="flex justify-center items-center">
                    <motion.img
                    initial={{opacity : 0 , scale : 0.5}}
                    whileInView={{opacity : 1, scale : 1}}
                    transition={{type : "spring", stiffness : 100, delay : 0.2 }}
                    viewport={{once : true}}
                    src={BannerPng} alt="" className="w-75 md:max-w-100 h-full object-cover drop-shadow"/>
                </div>

                {/* Brand Info  */}
                <div className="flex flex-col justify-center">
                    <div className="text-center md:text-left space-y-4 lg:max-w-100">
                        <motion.h1
                        variants={FadeUp(0.5)}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{once : true}}
                        className="text-3xl lg:text-6xl font-bold uppercase">Brand Info</motion.h1>

                        <motion.p
                        variants={FadeUp(0.7)}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{once : true }}
                        >
                            We are committed to bringing nature's freshness straight to your doorstep. Our brand offers a wide selection of fresh, organic, and naturally grown fruits at affordable prices. We believe everyone deserves access to healthy, high-quality produce without paying a premium. From carefully selected farms to your home, we ensure freshness, quality, and great taste in every bite..
                        </motion.p>
                        <motion.p
                        variants={FadeUp(0.9)}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{once : true }}
                        >
                            Our mission is to make healthy eating simple and accessible for everyone. We carefully select our fruits to ensure quality, freshness, and natural goodness in every delivery. With a focus on customer satisfaction and fair pricing, we aim to make every shopping experience fresh, easy, and enjoyable.
                        </motion.p>

                        {/* Button section  */}
                        <motion.div
                        variants={FadeUp(1.1)}
                        initial="hidden"
                        animate="visible"
                        className='flex justify-center md:justify-start'>
                            <button className='primary-btn '>
                                Learn More
                            </button>
                        </motion.div>
                    </div>
                </div>
                
            </div>

        </section>
    )
}


export default Banner ; 