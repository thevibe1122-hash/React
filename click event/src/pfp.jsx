
function Pfp() {
    
   const imgURL = "src/images (1).Jpeg"
   const handleClick = (e) => {e.target.style.width = "500px"}
   const handleClick2 = (e) => {e.target.style.width = "50px"}
    return(
        <div className="pfp">
            <img src={imgURL} alt="profile picture"  onClick={(e)=> handleClick2(e)} onDoubleClick={(e)=> handleClick(e)}/>
        </div>
    )
}

export default Pfp;