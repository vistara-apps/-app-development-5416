import React, { createContext, useContext, useReducer, useEffect } from 'react'

const AppContext = createContext()

const initialState = {
  user: {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    subscriptionTier: 'premium'
  },
  tasks: [
    {
      id: '1',
      title: 'Learn React Hooks',
      description: 'Master useState, useEffect, and custom hooks for better component state management',
      dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
      priorityScore: 95,
      status: 'pending',
      skills: ['React', 'JavaScript'],
      contextualLinks: [
        { id: '1', url: 'https://react.dev/reference/react', title: 'React Documentation', type: 'documentation' }
      ]
    },
    {
      id: '2',
      title: 'Build Portfolio Website',
      description: 'Create a responsive portfolio to showcase projects and skills',
      dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      priorityScore: 85,
      status: 'pending',
      skills: ['HTML', 'CSS', 'JavaScript'],
      contextualLinks: []
    },
    {
      id: '3',
      title: 'Study Data Structures',
      description: 'Review arrays, linked lists, trees, and graphs for technical interviews',
      dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
      priorityScore: 75,
      status: 'pending',
      skills: ['Algorithms', 'Computer Science'],
      contextualLinks: []
    }
  ],
  learningModules: [
    {
      id: '1',
      title: 'React Hooks Fundamentals',
      contentType: 'video',
      durationMinutes: 15,
      skill: 'React',
      description: 'Learn the basics of useState and useEffect',
      completed: false
    },
    {
      id: '2',
      title: 'CSS Grid Layout',
      contentType: 'article',
      durationMinutes: 10,
      skill: 'CSS',
      description: 'Master CSS Grid for responsive layouts',
      completed: true
    },
    {
      id: '3',
      title: 'JavaScript ES6 Features',
      contentType: 'interactive',
      durationMinutes: 20,
      skill: 'JavaScript',
      description: 'Arrow functions, destructuring, and more',
      completed: false
    }
  ],
  skillRoadmaps: [
    {
      id: '1',
      title: 'Frontend Developer',
      goal: 'Become a proficient frontend developer',
      progress: 60,
      steps: [
        { id: '1', skill: 'HTML', status: 'completed', sequence: 1 },
        { id: '2', skill: 'CSS', status: 'completed', sequence: 2 },
        { id: '3', skill: 'JavaScript', status: 'in-progress', sequence: 3 },
        { id: '4', skill: 'React', status: 'pending', sequence: 4 },
        { id: '5', skill: 'TypeScript', status: 'pending', sequence: 5 }
      ]
    }
  ]
}

function appReducer(state, action) {
  switch (action.type) {
    case 'ADD_TASK':
      return {
        ...state,
        tasks: [...state.tasks, { ...action.payload, id: Date.now().toString() }]
      }
    case 'UPDATE_TASK':
      return {
        ...state,
        tasks: state.tasks.map(task => 
          task.id === action.payload.id ? { ...task, ...action.payload } : task
        )
      }
    case 'DELETE_TASK':
      return {
        ...state,
        tasks: state.tasks.filter(task => task.id !== action.payload)
      }
    case 'COMPLETE_MODULE':
      return {
        ...state,
        learningModules: state.learningModules.map(module =>
          module.id === action.payload ? { ...module, completed: true } : module
        )
      }
    case 'UPDATE_ROADMAP_PROGRESS':
      return {
        ...state,
        skillRoadmaps: state.skillRoadmaps.map(roadmap =>
          roadmap.id === action.payload.roadmapId 
            ? { ...roadmap, progress: action.payload.progress }
            : roadmap
        )
      }
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  // Auto-save to localStorage
  useEffect(() => {
    localStorage.setItem('synergyflow-data', JSON.stringify(state))
  }, [state])

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('synergyflow-data')
    if (saved) {
      try {
        const parsedState = JSON.parse(saved)
        // Merge with initial state to ensure all required fields exist
        Object.keys(parsedState).forEach(key => {
          if (key in initialState) {
            dispatch({ type: 'LOAD_DATA', payload: { key, data: parsedState[key] } })
          }
        })
      } catch (error) {
        console.error('Failed to load saved data:', error)
      }
    }
  }, [])

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}