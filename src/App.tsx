import { useState } from 'react'


function App() {
  const [count, setCount] = useState(0)

  return (
    <main>
      <section className='grid max-w-3xl m-auto'>
        <h1 className='text-3xl m-auto font-bold tracking-tight'>FireRed Pokedex</h1>
        <input type="text" id="busca-pokemon" className='m-auto text-white bg-gray-500'/>
        <img src="src\assets\hero.png" alt="Imagem pokemon" />
      </section>
    </main>
  )
}

export default App
