import React from 'react'

export default function NotFound() {
  return (
    <div class="error-page" id="errorPage">
      <div class="container">
        <h1>404</h1>
        <h2>Page Not Found</h2>
        <p>Sorry, the page you are looking for doesn't exist or has been moved.</p>
        <a href="#home" class="btn">Back to Home</a>
      </div>
    </div>
  )
}
