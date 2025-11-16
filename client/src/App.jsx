import React, { useEffect } from 'react'

const App = () => {
  const [message, setMessage] = React.useState('')
  useEffect(() => {
    fetch('http://localhost:4000/api/message')
      .then((response) => response.json())
      .then((data) => setMessage(data.message))
      .catch((error) => console.error('Error fetching message:', error))
  }, [])

  return (
    <section className='flex flex-col items-center min-h-screen justify-center  bg-gray-100'>
      <h1>Welcome to the Docker Code</h1>
      <h2>Data - {message} </h2>
    </section>
  )
}

export default App
