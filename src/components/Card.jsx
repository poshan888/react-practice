import React from 'react'
import { MousePointerClick } from 'lucide-react'

const Card = (props) => {
  // console.log(`Props: ${props.userName} ${props.userProfile}`)

  return (
    <div className='card'>
      <div className='card-header'>
        <img src={props.userImg} alt='card-image' width={50} height={50} className='card-header-img' />
        <h3>{props.userName}</h3>
        <p>{props.userProfile}</p>
      </div>
      <div className='card-body'>
        <p className='card-body-desc'>
          {props.userDesc}
        </p>
      </div>
      <div className='card-footer'>
        <button className='btn btn-primary'>Show Profile <MousePointerClick /> </button>
      </div>
    </div>
  )
}

export default Card