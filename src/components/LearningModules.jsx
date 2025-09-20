import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { Search, Filter, Play, Clock, CheckCircle } from 'lucide-react'
import LearningModuleCard from './LearningModuleCard'

const LearningModules = () => {
  const { state, dispatch } = useApp()
  const { learningModules } = state
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState('all')
  const [filterStatus, setFilterStatus] = useState('all')

  const filteredModules = learningModules
    .filter(module => {
      if (filterType !== 'all' && module.contentType !== filterType) return false
      if (filterStatus === 'completed' && !module.completed) return false
      if (filterStatus === 'pending' && module.completed) return false
      return module.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
             module.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
             module.skill.toLowerCase().includes(searchTerm.toLowerCase())
    })

  const handleCompleteModule = (moduleId) => {
    dispatch({ type: 'COMPLETE_MODULE', payload: moduleId })
  }

  const stats = {
    total: learningModules.length,
    completed: learningModules.filter(m => m.completed).length,
    totalMinutes: learningModules.reduce((acc, m) => acc + m.durationMinutes, 0),
    completedMinutes: learningModules
      .filter(m => m.completed)
      .reduce((acc, m) => acc + m.durationMinutes, 0)
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-textPrimary">Learning Modules</h1>
        <p className="text-textSecondary">Micro-learning for skill development</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card text-center">
          <div className="text-2xl font-bold text-primary">{stats.completed}</div>
          <div className="text-sm text-textSecondary">Completed</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-blue-600">{stats.total - stats.completed}</div>
          <div className="text-sm text-textSecondary">Remaining</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-accent">{stats.completedMinutes}</div>
          <div className="text-sm text-textSecondary">Minutes Learned</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-orange-500">
            {stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0}%
          </div>
          <div className="text-sm text-textSecondary">Progress</div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-textSecondary" />
          <input
            type="text"
            placeholder="Search modules..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 input-default"
          />
        </div>
        <div className="flex space-x-2">
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="input-default"
          >
            <option value="all">All Types</option>
            <option value="video">Video</option>
            <option value="article">Article</option>
            <option value="interactive">Interactive</option>
          </select>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="input-default"
          >
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
          </select>
        </div>
      </div>

      {/* Module Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredModules.map(module => (
          <LearningModuleCard
            key={module.id}
            module={module}
            onComplete={() => handleCompleteModule(module.id)}
          />
        ))}
      </div>

      {filteredModules.length === 0 && (
        <div className="text-center py-12">
          <div className="text-4xl mb-4">📚</div>
          <p className="text-textSecondary">
            {searchTerm ? 'No modules match your search' : 'No learning modules available'}
          </p>
        </div>
      )}
    </div>
  )
}

export default LearningModules