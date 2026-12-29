import React from 'react'
import BannerPng from "../../assets/banner-bg.jpg"
import { motion } from "framer-motion"
import { FadeLeft } from "../../utility/animation"

const bgStyle = {
    backgroundImage: `url(${BannerPng})`,
    backgroundPosition : "center",
    backgroundSize : "cover",
    backgroundRepeat : "no-repeat",
   
}

const Banner3 = () => {
  return (
    <section className="container mb-12">

            <div
            style={bgStyle}
            className="container grid grid-cols-1 md:grid-cols-2 space-y-6 md:space-y-0 py-14 rounded-3xl">
                {/* Blank Div Image  */}
                <div>

                </div>  

                {/* Brand Info  */}
                <div className="flex flex-col justify-center">
                    <div className="text-center md:text-left space-y-4 lg:max-w-100">
                        <motion.h1
                        variants={FadeLeft(0.5)}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{once : true}}
                        className="text-3xl lg:text-6xl font-bold uppercase">Get Fresh Fruits Today</motion.h1>

                        <motion.p
                        variants={FadeLeft(0.7)}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{once : true }}
                        >
                            Enjoy the goodness of fresh, naturally grown fruits delivered straight to your doorstep. Explore our wide selection of delicious and nutritious fruits, carefully picked to bring you the best quality at affordable prices. Make healthy choices every day with freshness you can trust.
                        </motion.p>
                        

                        {/* Button section  */}
                        <motion.div
                        variants={FadeLeft(0.9)}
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

export default Banner3
