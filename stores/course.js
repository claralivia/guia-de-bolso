import { defineStore } from 'pinia'
import demo from '~/data/demo.json'

const lessonKey = (moduleId, lessonId) => `${moduleId}/${lessonId}`
const percent = (done, total) => (total ? Math.round((done / total) * 100) : 0)

export const useCourseStore = defineStore('course', {
  state: () => ({
    // Nome do produto definido no ambiente; vazio usa o do conteúdo.
    brand: useRuntimeConfig().public.appName,
    userName: '',
    premium: false,
    completed: [],
    checks: {},
    // Fica só na memória, nunca no localStorage.
    // override: o que aparece na tela (do banco, ou a edição de teste da demonstração).
    // source: o conteúdo como está no banco, com as mídias ainda como "storage:".
    override: null,
    source: null
  }),
  getters: {
    content: (state) => state.override ?? demo,
    editable: (state) => state.source ?? state.override ?? demo,
    appName() {
      return this.override?.appName || this.brand || demo.appName
    },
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
      this.override = null
      this.source = null
    },
    setContent(override, source = null) {
      this.override = override
      this.source = source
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
