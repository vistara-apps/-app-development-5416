import OpenAI from 'openai'

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || '',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
})

export class AIService {
  static async prioritizeTasks(tasks) {
    try {
      const taskDescriptions = tasks.map(task => ({
        id: task.id,
        title: task.title,
        description: task.description,
        dueDate: task.dueDate,
        skills: task.skills
      }))

      const prompt = `
        Analyze these tasks and provide priority scores (1-100) based on:
        - Urgency (due date proximity)
        - Importance (career impact, skill development)
        - Dependencies and prerequisites
        
        Tasks: ${JSON.stringify(taskDescriptions)}
        
        Return a JSON array with id and priorityScore for each task.
      `

      const response = await openai.chat.completions.create({
        model: 'google/gemini-2.0-flash-001',
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.3,
      })

      const result = JSON.parse(response.choices[0].message.content)
      return result
    } catch (error) {
      console.error('AI prioritization failed:', error)
      // Fallback to simple date-based prioritization
      return tasks.map(task => ({
        id: task.id,
        priorityScore: this.calculateFallbackPriority(task)
      }))
    }
  }

  static async generateLearningRecommendations(userProfile, currentTasks) {
    try {
      const prompt = `
        Based on this user profile and current tasks, recommend 3-5 micro-learning modules:
        
        User Profile: ${JSON.stringify(userProfile)}
        Current Tasks: ${JSON.stringify(currentTasks)}
        
        Return recommendations in this format:
        {
          "recommendations": [
            {
              "title": "Module Title",
              "description": "Brief description",
              "skill": "Target Skill",
              "contentType": "video|article|interactive",
              "durationMinutes": 15,
              "relevanceScore": 95
            }
          ]
        }
      `

      const response = await openai.chat.completions.create({
        model: 'google/gemini-2.0-flash-001',
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.7,
      })

      const result = JSON.parse(response.choices[0].message.content)
      return result.recommendations
    } catch (error) {
      console.error('AI recommendations failed:', error)
      return []
    }
  }

  static async createPersonalizedRoadmap(userGoals, currentSkills, careerPath) {
    try {
      const prompt = `
        Create a personalized skill roadmap based on:
        
        Goals: ${userGoals}
        Current Skills: ${JSON.stringify(currentSkills)}
        Career Path: ${careerPath}
        
        Return a roadmap with 5-8 sequential steps:
        {
          "roadmap": {
            "title": "Roadmap Title",
            "goal": "Primary objective",
            "estimatedMonths": 6,
            "steps": [
              {
                "skill": "Skill Name",
                "sequence": 1,
                "description": "What to learn",
                "prerequisites": ["Previous skills"],
                "estimatedWeeks": 2
              }
            ]
          }
        }
      `

      const response = await openai.chat.completions.create({
        model: 'google/gemini-2.0-flash-001',
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.6,
      })

      const result = JSON.parse(response.choices[0].message.content)
      return result.roadmap
    } catch (error) {
      console.error('AI roadmap generation failed:', error)
      return null
    }
  }

  static calculateFallbackPriority(task) {
    let score = 50
    
    // Urgency based on due date
    const daysUntilDue = (new Date(task.dueDate) - new Date()) / (1000 * 60 * 60 * 24)
    if (daysUntilDue <= 1) score += 40
    else if (daysUntilDue <= 3) score += 30
    else if (daysUntilDue <= 7) score += 20
    else score += 10
    
    // Importance keywords
    const importantKeywords = ['urgent', 'critical', 'important', 'deadline', 'project']
    const hasImportantKeyword = importantKeywords.some(keyword =>
      task.title.toLowerCase().includes(keyword) ||
      task.description.toLowerCase().includes(keyword)
    )
    if (hasImportantKeyword) score += 20
    
    return Math.min(100, Math.max(10, score))
  }
}