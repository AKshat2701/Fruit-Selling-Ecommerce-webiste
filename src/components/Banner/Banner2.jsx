import React from "react"
import BannerPng from "../../assets/fruit-plate2.png"
import { motion } from "framer-motion"
import { FadeLeft, FadeUp } from "../../utility/animation"

const Banner2 = () => 
{
    return (
        <section>

            <div className="container grid grid-cols-1 md:grid-cols-2 space-y-6 md:space-y-0 py-14 md:py-24">
                {/* Banner Image  */}
                

                {/* Brand Info  */}
                <div className="flex flex-col justify-center">
                    <div className="text-center md:text-left space-y-4 lg:max-w-100">
                        <motion.h1
                        variants={FadeUp(0.5)}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{once : true}}
                        className="text-3xl lg:text-6xl font-bold uppercase">Online Fruit Store</motion.h1>

                        <motion.p
                        variants={FadeUp(0.7)}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{once : true }}
                        >
                            Discover a convenient way to shop for your favourite fruits from the comfort of your home. Our online fruit store brings you a wide variety of fresh, organic, and handpicked fruits at affordable prices, ensuring quality and freshness with every order.
                        </motion.p>
                        <motion.p
                        variants={FadeUp(0.9)}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{once : true }}
                        >
                            We make healthy shopping easier with a simple ordering experience, carefully selected produce, and reliable home delivery. Enjoy nature's goodness delivered straight to your doorstep.
                        </motion.p>

                        {/* Button section  */}
                        <motion.div
                        variants={FadeUp(1.1)}
                        initial="hidden"
                        animate="visible"
                        className='flex justify-center md:justify-start'>
                            <button className='primary-btn '>
                                Download App
                            </button>
                        </motion.div>
                    </div>
                </div>

                 <div className="flex justify-center items-center">
                    <motion.img
                    initial={{opacity : 0 , x : 200 , rotate : 75}}
                    whileInView={{opacity : 1, x : 0, rotate : 0}}
                    transition={{ duration: 1, delay : 0.2}}
                    viewport={{once : true}}
                    src={BannerPng} alt="" className="w-87.5 md:max-w-125 h-full object-cover drop-shadow"/>
                </div>
                
            </div>

        </section>
    )
}


export default Banner2 ; 