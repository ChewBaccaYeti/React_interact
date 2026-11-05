import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

import Banner from './components/Banner/Banner'
import Cards from './components/Cards/Cards'
import Greeting from './components/Greeting/Greeting'
import List from './components/List/List'
import MyComponent from './components/MyComponent/MyComponent'
import Student from './components/Student/Student'

// errors indicated because of .jsx files format, ignore them, Vencho!
import ArrayOfObjectsUpdate from './components/ArrayOfObjectsUpdate/ArrayOfObjectsUpdate.jsx'
import ArrayStateUpdate from './components/ArrayStateUpdate/ArrayStateUpdate.jsx'
import Button from './components/Button/Button.jsx'
import ColorPicker from './components/ColorPicker/ColorPicker.jsx'
import ComponentIndex from './components/NestedContext/ComponentIndex.jsx'
import DigitalClocks from './components/DigitalClocks/DigitalClocks.jsx'
import OnChangeComponent from './components/OnChangeComponent/OnChangeComponent.jsx'
import RefComponent from './components/ReferenceComponent/ReferenceComponent.jsx'
import StopWatch from './components/StopWatch/StopWatch.jsx'
import ToDoList from './components/ToDoList/ToDoList.jsx'
import UpdaterFunc from './components/UpdaterFunc/UpdaterFunc.jsx'

import { fruits, vegetables } from './store/store'

function App() {
  const [count, setCount] = useState(0)
  const [logged, setLogged] = useState(false)

  const updateLogin = () => {
    setLogged(!logged)
  }

  return (
    <>
      <section id='center'>
        <div className='hero'>
          <img src={heroImg} className='base' width='170' height='179' alt='' />
          <img src={reactLogo} className='framework' alt='React logo' />
          <img src={viteLogo} className='vite' alt='Vite logo' />
        </div>
        <div>
          <h1>Get started</h1>
          {/* <p>
            Edit <code>src/App.tsx</code> and save to test <code>HMR</code>
          </p> */}

          {/* ==================== //! Maintain here */} 
          <Banner />
          <Button />

          <Cards />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <Student name='SpongeBob' age={30} isStudent={true} />
            <Student name='Squidward' age={50} isStudent={false} />
            <Student name='Patrick' age={36} isStudent={false} />
            <Student name='Sandy' age={28} isStudent={true} />
            <Student />
          </div>

          <Greeting isLoggedIn={logged} onToggleLogin={updateLogin} username='Venedykt' /> {/*//? Switcher */}

          {/*//? Same logic */}
          <div className='flex flex-col justify-center items-center gap-2 text-gray-800'>
            {fruits.length > 0 ? <List items={fruits} category='Fruits' /> : null}
            {vegetables.length > 0 && <List items={vegetables} category='Vegetables' />}
          </div>

          <MyComponent />
          <ArrayStateUpdate />
          <ArrayOfObjectsUpdate />
          <OnChangeComponent />

          <UpdaterFunc />
          <ColorPicker />

          <ToDoList />
          <DigitalClocks />
          <StopWatch />
          <ComponentIndex />
          <RefComponent />
          {/*//! End of maintain ==================== */}
        </div>
        <button
          type='button'
          className='counter'
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
      </section>

      <div className='ticks'></div>

      <section id='next-steps'>
        <div id='docs'>
          <svg className='icon' role='presentation' aria-hidden='true'>
            <use href='/icons.svg#documentation-icon'></use>
          </svg>
          <h2>Documentation</h2>
          <p>Your questions, answered</p>
          <ul>
            <li>
              <a href='https://vite.dev/' target='_blank'>
                <img className='logo' src={viteLogo} alt='' />
                Explore Vite
              </a>
            </li>
            <li>
              <a href='https://react.dev/' target='_blank'>
                <img className='button-icon' src={reactLogo} alt='' />
                Learn more
              </a>
            </li>
          </ul>
        </div>
        <div id='social'>
          <svg className='icon' role='presentation' aria-hidden='true'>
            <use href='/icons.svg#social-icon'></use>
          </svg>
          <h2>Connect with us</h2>
          <p>Join the Vite community</p>
          <ul>
            <li>
              <a href='https://github.com/vitejs/vite' target='_blank'>
                <svg
                  className='button-icon'
                  role='presentation'
                  aria-hidden='true'
                >
                  <use href='/icons.svg#github-icon'></use>
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a href='https://chat.vite.dev/' target='_blank'>
                <svg
                  className='button-icon'
                  role='presentation'
                  aria-hidden='true'
                >
                  <use href='/icons.svg#discord-icon'></use>
                </svg>
                Discord
              </a>
            </li>
            <li>
              <a href='https://x.com/vite_js' target='_blank'>
                <svg
                  className='button-icon'
                  role='presentation'
                  aria-hidden='true'
                >
                  <use href='/icons.svg#x-icon'></use>
                </svg>
                X.com
              </a>
            </li>
            <li>
              <a href='https://bsky.app/profile/vite.dev' target='_blank'>
                <svg
                  className='button-icon'
                  role='presentation'
                  aria-hidden='true'
                >
                  <use href='/icons.svg#bluesky-icon'></use>
                </svg>
                Bluesky
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div className='ticks'></div>
      <section id='spacer'></section>
    </>
  )
}

export default App
