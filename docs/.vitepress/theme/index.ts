import DefaultTheme from 'vitepress/theme'
import CanBusVisualizer from '../../components/CanBusVisualizer.vue'
import PortMapLookup from '../../components/PortMapLookup.vue'
import LessonQuiz from '../../components/LessonQuiz.vue'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('CanBusVisualizer', CanBusVisualizer)
    app.component('PortMapLookup', PortMapLookup)
    app.component('LessonQuiz', LessonQuiz)
  }
}
