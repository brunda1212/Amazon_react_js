import React from 'react'

const searchbar = () => {
  return (
    <div>
      <div style={{paddingTop:"5px",marginTop:"5px",}}className="Search_bar">
          <input style={{borderColor:"white",border:"gray",backgroundColor:"white",padding:"5px",height:"5vh",width:"50vw",borderRadius:"5px"}} placeholder='Search For Product' type="search"/>
         </div>
    </div>
  )
}

export default searchbar
