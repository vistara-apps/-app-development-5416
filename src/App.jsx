import React, { useState } from 'react'
import { AppProvider } from './context/AppContext'
import AppShell from './components/AppShell'
import Dashboard from './components/Dashboard'
import TaskManager from './components/TaskManager'
import LearningModules from './components/LearningModules'
import SkillRoadmaps from './components/SkillRoadmaps'

function App() {
  const [activeView, setActiveView] = useState('dashboard')

  const renderView = () => {
    switch (activeView) {
      case 'tasks':
        return <TaskManager />
      case 'learning':
        return <LearningModules />
      case 'roadmaps':
        return <SkillRoadmaps />
      default:
        return <Dashboard />
    }
  }

  return (
    <AppProvider>
      <AppShell activeView={activeView} setActiveView={setActiveView}>
        {renderView()}
      </AppShell>
    </AppProvider>
  )
}

export default App