import React from 'react'
import groceryImg from '../assets/grocery-image.png'

const Hero = () => {
    return (
        <div className='flex justify-between relative' >
        <div className='text-white mt-48 px-16'>
            <h1 className='text-6xl font-semibold leading-normal'>Groceries <br /> delivery in <span className='font-medium'>15 mins</span> .</h1>
            <p className='text-2xl'>Grocery offers a wide range of products, including fresh products, meats, dairy, baked goods and non-perisahble goods.</p>
            <div className='mt-10 flex gap-9'>
                <a href="" className='bg-yellow-300 px-8 py-3 rounded-full font-medium inline-block hover:bg-transparent duration-300 '>Order Now</a>
                <a href=""className='px-4 py-2'>ownload App</a>
            </div>
        </div> 
        <div>
            <img src={groceryImg} alt="" className='w-full xl:w-1/2 bottom-0 right-20'/>
        </div>
        </div>


    )
}

export default Hero
