import React from 'react'
import { ArrowUpRight } from 'lucide-react'

const Lefttext = () => {
  return (
    <div className="h-full flex flex-col justify-between w-1/3" >
        <div>
            <h3 className='mb-5 text-6xl font-bold'>Prospective <br /> <span>Customer</span> <br /> segmentagtion</h3>
            <p className= "text-gray-600 font-medium">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Est nesciunt necessitatibus enim et earum optio consequatur sit quam magnam voluptatem.</p>
        </div>

        <div >
          <ArrowUpRight size={55}/>
        </div>
    </div>
  )
}

export default Lefttext