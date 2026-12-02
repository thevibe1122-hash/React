import profilePic from './assets/Pfp.jpg'
function Card() {
    
    return(
       <div className="card"> 
            <img alt='profile picture' src={profilePic}></img>  
            <h2>The Vibe</h2>
            <p>IT student, web developer and video game enthusiast</p>
       </div>

    );
}

export default Card