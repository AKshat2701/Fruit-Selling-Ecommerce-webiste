import React from "react" ; 
import Fruit1 from "../../assets/fruits/apple.png"
import Fruit2 from "../../assets/fruits/orange.png"
import Fruit3 from "../../assets/fruits/avocado.png"
import Fruit4 from "../../assets/fruits/cherry.png"
import { motion } from "framer-motion"
import { FadeLeft } from "../../utility/animation";


const MenuData = [
    {
        id : 1, 
        title : "Fresh Red Apples",
        link : "/",
        price : "₹59.00",
        img : Fruit1,
        delay: 0.3
    },
    {
        id : 2 ,
        title : "Fresh Oranges",
        link : "/",
        price : "₹49.00",
        img : Fruit2,
        delay: 0.4
    },
    {
        id : 3 , 
        title : "Fresh Avocados",
        link : "/",
        price : "₹89.00",
        img : Fruit3,
        delay: 0.5
    },
    {
        id : 4 , 
        title : "Fresh Cherries",
        link : "/",
        price : "₹89.99",
        img : Fruit4,
        delay: 0.7
    }
]

const Menu = () => 
{
    return (
        <section>
            <div className="container pt-12">
                <h1 
                className="text-2xl font-bold text-left pb-10">Our Menu</h1>

                <div
                
                className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                    {
                        MenuData.map((menu) => (
                            <motion.div 
                            key={menu.id}
                            variants={FadeLeft(menu.delay)}
                            initial="hidden"
                            whileInView={"visible"}
                            whileHover={{scale: 1.1 }}
                            className="bg-white rounded-3xl px-4 py-2 shadow-[0_0_22px_0_rgba(0,0,0,0.15)] flex flex-row justify-around items-center gap-3">
                                <img src={menu.img} alt="" className="w-15 mb-4 scale-110 transform -translate-y-6"/>

                                <div>
                                    <h1 className="text-lg font-semibold">{menu.title}</h1>
                                    <p className="text-lg font-semibold text-secondary">{menu.price}</p>
                                </div>
                            </motion.div>
                        ))
                    }
                </div>

            </div>
        </section>
    )
}

export default Menu ; 