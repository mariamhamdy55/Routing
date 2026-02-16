import React, { useEffect } from 'react'

export default function About() {
  useEffect(() => {
    document.title = "About"
  }, [])
  return (
    <>
      <div className="about">
        <div className="container p-5 my-lg-5 d-flex flex-column justify-content-center align-items-center gap-2 text-white text-center">
          <h1 className='pt-5 text-uppercase fw-bold'>about component</h1>
          <div className='starIcon'>
            <i class="fa-solid fa-star"></i>
          </div>
          <div className="aboutContent d-flex flex-column flex-lg-row align-items-start gap-lg-4 py-3">
            <div>
              <p className='text-start'>Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>
            </div>
            <div>
              <p className='text-start'>Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
