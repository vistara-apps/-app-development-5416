import React from 'react'
import { Calendar, Flag, ExternalLink, CheckCircle, Trash2 } from 'lucide-react'
import { format, isToday, isTomorrow } from 'date-fns'

const TaskItem = ({ 
  task, 
  showPriority = false, 
  showActions = false, 
  onComplete, 
  onDelete 
}) => {
  const getPriorityColor = (score) => {
    if (score >= 90) return 'text-red-500 bg-red-50'
    if (score >= 70) return 'text-orange-500 bg-orange-50'
    return 'text-green-500 bg-green-50'
  }

  const getPriorityLabel = (score) => {
    if (score >= 90) return 'High'
    if (score >= 70) return 'Medium'
    return 'Low'
  }

  const formatDueDate = (date) => {
    if (isToday(date)) return 'Today'
    if (isTomorrow(date)) return 'Tomorrow'
    return format(date, 'MMM dd')
  }

  const isCompleted = task.status === 'completed'

  return (
    <div className={`border border-border rounded-lg p-4 transition-all hover:shadow-md ${
      isCompleted ? 'opacity-60 bg-gray-50' : 'bg-white'
    }`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            <h3 className={`font-semibold ${isCompleted ? 'line-through text-textSecondary' : 'text-textPrimary'}`}>
              {task.title}
            </h3>
            {showPriority && (
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(task.priorityScore)}`}>
                <Flag className="w-3 h-3 inline mr-1" />
                {getPriorityLabel(task.priorityScore)}
              </span>
            )}
          </div>
          
          <p className="text-textSecondary text-sm mb-3">{task.description}</p>
          
          <div className="flex items-center space-x-4 text-xs text-textSecondary">
            <div className="flex items-center space-x-1">
              <Calendar className="w-3 h-3" />
              <span>{formatDueDate(task.dueDate)}</span>
            </div>
            
            {task.skills && task.skills.length > 0 && (
              <div className="flex space-x-1">
                {task.skills.map(skill => (
                  <span key={skill} className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full">
                    {skill}
                  </span>
                ))}
              </div>
            )}
          </div>

          {task.contextualLinks && task.contextualLinks.length > 0 && (
            <div className="mt-2 space-y-1">
              {task.contextualLinks.map(link => (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-1 text-xs text-primary hover:underline"
                >
                  <ExternalLink className="w-3 h-3" />
                  <span>{link.title}</span>
                </a>
              ))}
            </div>
          )}
        </div>

        {showActions && (
          <div className="flex items-center space-x-2 ml-4">
            {!isCompleted && (
              <button
                onClick={onComplete}
                className="p-2 text-accent hover:bg-accent/10 rounded-lg transition-colors"
                title="Mark as complete"
              >
                <CheckCircle className="w-4 h-4" />
              </button>
            )}
            <button
              onClick={onDelete}
              className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
              title="Delete task"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default TaskItem