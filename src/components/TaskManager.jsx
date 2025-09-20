import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { Plus, Filter, Search, Calendar, Flag } from 'lucide-react'
import TaskItem from './TaskItem'
import AddTaskModal from './AddTaskModal'

const TaskManager = () => {
  const { state, dispatch } = useApp()
  const { tasks } = state
  const [showAddModal, setShowAddModal] = useState(false)
  const [filter, setFilter] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  // Filter and sort tasks
  const filteredTasks = tasks
    .filter(task => {
      if (filter === 'pending') return task.status === 'pending'
      if (filter === 'completed') return task.status === 'completed'
      return true
    })
    .filter(task => 
      task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      task.description.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => b.priorityScore - a.priorityScore)

  const handleCompleteTask = (taskId) => {
    dispatch({
      type: 'UPDATE_TASK',
      payload: { id: taskId, status: 'completed' }
    })
  }

  const handleDeleteTask = (taskId) => {
    dispatch({
      type: 'DELETE_TASK',
      payload: taskId
    })
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-textPrimary">Task Manager</h1>
          <p className="text-textSecondary">AI-powered task prioritization</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="btn-primary flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Add Task</span>
        </button>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-textSecondary" />
          <input
            type="text"
            placeholder="Search tasks..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 input-default"
          />
        </div>
        <div className="flex items-center space-x-2">
          <Filter className="w-4 h-4 text-textSecondary" />
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="input-default"
          >
            <option value="all">All Tasks</option>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
          </select>
        </div>
      </div>

      {/* Task Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="card text-center">
          <div className="text-2xl font-bold text-primary">{tasks.filter(t => t.status === 'pending').length}</div>
          <div className="text-sm text-textSecondary">Pending Tasks</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-accent">{tasks.filter(t => t.status === 'completed').length}</div>
          <div className="text-sm text-textSecondary">Completed</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-orange-500">
            {Math.round(tasks.reduce((acc, task) => acc + task.priorityScore, 0) / tasks.length) || 0}
          </div>
          <div className="text-sm text-textSecondary">Avg Priority</div>
        </div>
      </div>

      {/* Task List */}
      <div className="card">
        <div className="space-y-3">
          {filteredTasks.length > 0 ? (
            filteredTasks.map(task => (
              <TaskItem
                key={task.id}
                task={task}
                showPriority
                showActions
                onComplete={() => handleCompleteTask(task.id)}
                onDelete={() => handleDeleteTask(task.id)}
              />
            ))
          ) : (
            <div className="text-center py-8">
              <div className="text-4xl mb-2">📋</div>
              <p className="text-textSecondary">
                {searchTerm ? 'No tasks match your search' : 'No tasks found'}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Add Task Modal */}
      {showAddModal && (
        <AddTaskModal
          onClose={() => setShowAddModal(false)}
          onAdd={(taskData) => {
            dispatch({ type: 'ADD_TASK', payload: taskData })
            setShowAddModal(false)
          }}
        />
      )}
    </div>
  )
}

export default TaskManager