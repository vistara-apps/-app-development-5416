import React from 'react'
import { Play, Clock, CheckCircle, FileText, Monitor } from 'lucide-react'

const LearningModuleCard = ({ module, compact = false, onComplete }) => {
  const getContentIcon = (type) => {
    switch (type) {
      case 'video':
        return <Play className="w-4 h-4" />
      case 'article':
        return <FileText className="w-4 h-4" />
      case 'interactive':
        return <Monitor className="w-4 h-4" />
      default:
        return <FileText className="w-4 h-4" />
    }
  }

  const getContentColor = (type) => {
    switch (type) {
      case 'video':
        return 'text-red-500 bg-red-50'
      case 'article':
        return 'text-blue-500 bg-blue-50'
      case 'interactive':
        return 'text-purple-500 bg-purple-50'
      default:
        return 'text-gray-500 bg-gray-50'
    }
  }

  if (compact) {
    return (
      <div className={`border border-border rounded-lg p-3 ${module.completed ? 'opacity-60' : ''}`}>
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <h4 className="font-medium text-textPrimary text-sm mb-1">{module.title}</h4>
            <div className="flex items-center space-x-2 text-xs text-textSecondary">
              <span className={`px-2 py-1 rounded-full ${getContentColor(module.contentType)}`}>
                {getContentIcon(module.contentType)}
              </span>
              <div className="flex items-center space-x-1">
                <Clock className="w-3 h-3" />
                <span>{module.durationMinutes}m</span>
              </div>
            </div>
          </div>
          {module.completed ? (
            <CheckCircle className="w-5 h-5 text-accent" />
          ) : (
            <button
              onClick={onComplete}
              className="btn-outline text-xs px-2 py-1"
            >
              Start
            </button>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className={`card hover:shadow-lg transition-shadow ${module.completed ? 'opacity-80' : ''}`}>
      <div className="flex items-start justify-between mb-3">
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getContentColor(module.contentType)}`}>
          {getContentIcon(module.contentType)}
          <span className="ml-1 capitalize">{module.contentType}</span>
        </span>
        {module.completed && <CheckCircle className="w-5 h-5 text-accent" />}
      </div>

      <h3 className="font-semibold text-textPrimary mb-2">{module.title}</h3>
      <p className="text-textSecondary text-sm mb-4">{module.description}</p>

      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4 text-sm text-textSecondary">
          <div className="flex items-center space-x-1">
            <Clock className="w-4 h-4" />
            <span>{module.durationMinutes} min</span>
          </div>
          <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs">
            {module.skill}
          </span>
        </div>

        {!module.completed ? (
          <button
            onClick={onComplete}
            className="btn-primary text-sm"
          >
            Start Learning
          </button>
        ) : (
          <span className="text-accent text-sm font-medium">Completed ✓</span>
        )}
      </div>
    </div>
  )
}

export default LearningModuleCard