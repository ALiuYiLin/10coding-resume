import { defineComponent, h } from 'vue'

export default defineComponent({
  name: 'TemplateStyle',
  props: {
    css: { type: String, required: true },
  },
  setup(props) {
    return () =>
      props.css
        ? h('style', { 'data-resume-style': '', innerHTML: props.css })
        : null
  },
})
