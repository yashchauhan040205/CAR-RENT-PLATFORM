import React, { use } from 'react'
import Title from './Title'
import { assets, dummyCarData } from '../assets/assets'
import CarCard from './CarCard'
import { useNavigate } from 'react-router-dom'

const FeaturedSecation = () => {

    const navigate =  useNavigate();


  return (
    <div className='flex flex-col items-center py-24 px-6 md:px-16
    lg:px-24 xl:px-32'>

    <div>
        <Title title='Fetured vehicles' subtitle='Explore our
        selection of premium vehicles available for your next
        adventure.' />
    </div>

    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-16 w-full max-w-6xl'>
    {
        dummyCarData.slice(0,6).map((car) => (
            <div key={car._id} className='flex justify-center w-full'>
                <CarCard car={car}/>
            </div>
        ))  
    }
    </div>

    <button onClick={() => { navigate('/cars')
        scrollTo(0,0)
    }}
     className='flex items-center justify-center gap-2 px-6 py-2 border border-borderColor hover:bg-gray-50 rounded-md mt-18 cursor-pointer'>
        Explore all Cars <img src={assets.arrow_icon} alt="arrow" />
    </button>


    </div>
  )
}

export default FeaturedSecation