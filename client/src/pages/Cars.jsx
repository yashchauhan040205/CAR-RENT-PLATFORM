import React from 'react';
import Title from '../components/Title';
import { useState } from 'react';
import { assets, dummyCarData } from '../assets/assets';

const Cars = () => {

  const [input, setInput] = useState("");

  return (
    <div>
      <div className='flex flex-col items-center py-20 bg-light max-md:px-4'>
        <Title 
          title='Available Cars' 
          subtitle='Browse our selection of premium vehicles available for your next adventure.' 
        />

        <div className='flex items-center bg-white px-4 mt-6 max-w-140 w-full h-12
        rounded-full shadow'>
          <img src={assets.search_icon} alt="" className='w-4.5 h-4.5 mr-2' />
          <input onClick={(e) => setInput(e.target.value)}  value={input} type="text" placeholder='Search by make, model, or features' 
          className='w-full h-full outline-none text-gray-500' />

          <img src={assets.filter_icon} alt="" className='w-4.5 h-4.5 mr-2' />
        </div>

      </div>
      <div className='px-6 md:px-16 lg:px-24 xl:px-32 mt-16'>
        <p> Showing {dummyCarData.length} cars</p>

        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3  gap-8 mt-4
        xl-px-20 max-w-7xl mx-auto'>
          {dummyCarData.map((car) => (
            <div key={car._id} className='bg-white rounded-xl shadow-md p-4 flex flex-col gap-4'>
              <img src={car.image} alt={car.name} className='w-full h-40 object-cover rounded-lg mb-2' /> 
              <h2 className='text-xl font-semibold'>{car.brand} {car.model}</h2>
              <p className='text-gray-500'>{car.category} . {car.year}</p>
              <p className='text-gray-800 font-bold text-lg'>{import.meta.env.VITE_CURRENCY}{car.pricePerDay} per day</p>
            </div>
          ))} 
        </div>
      </div>
    </div>
  );
};

export default Cars;
