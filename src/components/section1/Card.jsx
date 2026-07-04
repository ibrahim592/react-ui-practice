import React from 'react'
import { ArrowRight } from 'lucide-react'

const Card = (props) => {
  const { user, index } = props

  return (
    <div className="h-full shrink-0 overflow-hidden relative w-1/3 bg-red-600 rounded-4xl">
      <img className="h-full w-full object-cover" src={user.img} alt={user.tag} />
      <div className="absolute top-0 h-full flex flex-col justify-between w-full p-3 left-0">
        <h2 className="bg-white rounded-full h-8 w-8 flex justify-center items-center text-2xl font-bold">
          {index + 1}
        </h2>
        <div className="p-3">
          <p className="text-white mb-5 leading-normal">
            {user.intro || 'A supportive experience tailored to every need.'}
          </p>
          <div className="flex justify-between items-center">
            <button
              style={{ backgroundColor: user.color }}
              className="text-white font-semibold px-6 py-2 rounded-full"
            >
              {user.tag}
            </button>
            <button className="bg-blue-600 text-white font-semibold p-2 rounded-full">
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Card