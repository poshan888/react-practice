import React from 'react'

const Card = (props) => {
  console.log(`Props: ${props.userName} ${props.userProfile}`)

  return (
    <div className='card'>
      <div className='card-header'>
        <img src={props.img} alt='card-image' width={50} height={50} className='card-header-img' />
        <h3>{props.userName}</h3>
        <p>{props.userProfile}</p>
      </div>
      <div className='card-body'>
        <p className='card-body-desc'>
          It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here', making it look like readable English..
        </p>
      </div>
      <div className='card-footer'>
        <button className='btn btn-primary'>Click Me</button>
      </div>
    </div>
  )
}

export default Card