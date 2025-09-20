import React from 'react'
import { useApp } from '../context/AppContext'
import { Target, TrendingUp, CheckCircle, Circle, Play } from 'lucide-react'

const SkillRoadmaps = () => {
  const { state, dispatch } = useApp()
  const { skillRoadmaps } = state

  const updateProgress = (roadmapId, newProgress) => {
    dispatch({
      type: 'UPDATE_ROADMAP_PROGRESS',
      payload: { roadmapId, progress: newProgress }
    })
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-textPrimary">Skill Roadmaps</h1>
        <p className="text-textSecondary">Personalized learning paths for career growth</p>
      </div>

      {/* Roadmap Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {skillRoadmaps.map(roadmap => (
          <div key={roadmap.id} className="lg:col-span-2">
            <RoadmapCard 
              roadmap={roadmap} 
              onUpdateProgress={(progress) => updateProgress(roadmap.id, progress)}
            />
          </div>
        ))}
        
        {/* Quick Stats */}
        <div className="space-y-4">
          <div className="card">
            <h3 className="font-semibold text-textPrimary mb-4">Progress Overview</h3>
            {skillRoadmaps.map(roadmap => (
              <div key={roadmap.id} className="mb-4 last:mb-0">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-textPrimary">{roadmap.title}</span>
                  <span className="text-textSecondary">{roadmap.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-primary h-2 rounded-full transition-all duration-300"
                    style={{ width: `${roadmap.progress}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="card">
            <h3 className="font-semibold text-textPrimary mb-3">Quick Actions</h3>
            <div className="space-y-2">
              <button className="w-full btn-primary text-left">
                🎯 Create New Roadmap
              </button>
              <button className="w-full btn-outline text-left">
                📊 View Analytics
              </button>
              <button className="w-full btn-outline text-left">
                🏆 Achievement Gallery
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const RoadmapCard = ({ roadmap, onUpdateProgress }) => {
  const completedSteps = roadmap.steps.filter(step => step.status === 'completed').length
  const totalSteps = roadmap.steps.length
  const calculatedProgress = Math.round((completedSteps / totalSteps) * 100)

  // Update progress if it's different from calculated
  React.useEffect(() => {
    if (calculatedProgress !== roadmap.progress) {
      onUpdateProgress(calculatedProgress)
    }
  }, [calculatedProgress, roadmap.progress, onUpdateProgress])

  const getStepIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-accent" />
      case 'in-progress':
        return <Play className="w-5 h-5 text-primary" />
      default:
        return <Circle className="w-5 h-5 text-gray-400" />
    }
  }

  const getStepStyle = (status) => {
    switch (status) {
      case 'completed':
        return 'border-accent bg-accent/5'
      case 'in-progress':
        return 'border-primary bg-primary/5'
      default:
        return 'border-gray-300 bg-gray-50'
    }
  }

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-textPrimary">{roadmap.title}</h2>
          <p className="text-textSecondary">{roadmap.goal}</p>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-primary">{roadmap.progress}%</div>
          <div className="text-sm text-textSecondary">Complete</div>
        </div>
      </div>

      <div className="mb-6">
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div 
            className="bg-gradient-to-r from-primary to-accent h-3 rounded-full transition-all duration-500"
            style={{ width: `${roadmap.progress}%` }}
          />
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-semibold text-textPrimary">Learning Path</h3>
        <div className="space-y-3">
          {roadmap.steps.map((step, index) => (
            <div 
              key={step.id} 
              className={`flex items-center space-x-3 p-3 rounded-lg border-2 transition-all ${getStepStyle(step.status)}`}
            >
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-white border border-current">
                <span className="text-sm font-medium">{step.sequence}</span>
              </div>
              
              {getStepIcon(step.status)}
              
              <div className="flex-1">
                <div className="font-medium text-textPrimary">{step.skill}</div>
                <div className="text-sm text-textSecondary capitalize">{step.status.replace('-', ' ')}</div>
              </div>

              {step.status === 'in-progress' && (
                <button className="btn-primary text-sm">
                  Continue
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 pt-6 border-t border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 text-sm text-textSecondary">
            <Target className="w-4 h-4" />
            <span>{completedSteps} of {totalSteps} skills completed</span>
          </div>
          <button className="btn-outline">
            View Details
          </button>
        </div>
      </div>
    </div>
  )
}

export default SkillRoadmaps