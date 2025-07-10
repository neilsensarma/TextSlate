import React from 'react'
//used for showing each of our conversation, will reroute us to the conversation of choice
type Props = {}

const PersonCard = (props: Props) => {
  return (
    <div className ="finalCard">
        <div className="imageWrapper">
            <img src="https://picsum.photos/200/300" alt="user profile" className="profileImage"/>
        </div>
        <div className = "textWrapper">
            <div className = "title">
                <p className="Label12">User Name</p>
                <p>Date</p>
            </div>
            <div>
                <p> this is some text that represents the most recent conversation...</p>
            </div>
        </div>
    </div>

    
    
  )
}

export default PersonCard;

