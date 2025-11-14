import React from 'react'
import './App.css'
import CommentsPanel from './components/CommentsPanel'

function App() {
  return (
    <div className='App' style={{ padding: 24 }}>
      <header className='App-header'>
        <h1>Projrct — Tasks & Comments</h1>
      </header>

      <main>
        <CommentsPanel />
      </main>
    </div>
  )
}

export default App
