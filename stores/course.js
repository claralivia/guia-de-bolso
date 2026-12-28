import { defineStore } from 'pinia'
import demo from '~/data/demo.json'

const lessonKey = (moduleId, lessonId) => `${moduleId}/${lessonId}`
const percent = (done, total) => (total ? Math.round((done / total) * 100) : 0)

export const useCourseStore = defineStore('course', {
  state: () => ({
    userName: '',
    premium: false,
    completed: [],
    checks: {},
    // Conteúdo vindo do banco. Fica só na memória, nunca no localStorage.
    privateContent: null
  }),
  getters: {
    content: (state) => state.privateContent ?? demo,
    modules() {
      return this.content.modules
    },
    isLoggedIn: (state) => Boolean(state.userName),
    totalLessons() {
      return this.modules.reduce((sum, item) => sum + item.lessons.length, 0)
    },
    completedCount() {
      return this.modules.reduce((sum, item) => sum + this.moduleDone(item.id), 0)
    },
    progress() {
      return percent(this.completedCount, this.totalLessons)
    },
    getModule() {
      return (id) => this.modules.find((item) => item.id === id)
    },
    isDone: (state) => (moduleId, lessonId) => state.completed.includes(lessonKey(moduleId, lessonId)),
    moduleDone() {
      return (moduleId) =>
        this.getModule(moduleId)?.lessons.filter((lesson) => this.isDone(moduleId, lesson.id)).length ?? 0
    },
    moduleProgress() {
      return (moduleId) => percent(this.moduleDone(moduleId), this.getModule(moduleId)?.lessons.length)
    },
    canOpen: (state) => (lesson) => state.premium || Boolean(lesson.free)
  },
  actions: {
    login(name) {
      this.userName = name.trim()
    },
    logout() {
      this.userName = ''
      this.privateContent = null
    },
    setPrivateContent(content) {
      this.privateContent = content
    },
    unlockPremium() {
      this.premium = true
    },
    toggleLesson(moduleId, lessonId) {
      const key = lessonKey(moduleId, lessonId)
      this.completed = this.completed.includes(key)
        ? this.completed.filter((item) => item !== key)
        : [...this.completed, key]
    },
    setChecks(moduleId, lessonId, values) {
      this.checks = { ...this.checks, [lessonKey(moduleId, lessonId)]: values }
    }
  },
  persist: { pick: ['userName', 'premium', 'completed', 'checks'] }
})
