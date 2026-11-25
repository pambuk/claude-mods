import { expect, test } from 'claude-code/testing'

test('the skyline scene draws an Svg on desktop', async $ => {
  const ui = await $.ui.mount({
    plugin: 'neon-city',
    surface: 'desktop',
    component: 'Backdrop',
    props: { scene: 'skyline', plugin: 'neon-city', glass: { blur: 8, opacity: 0.5 } },
  })

  expect(await ui.find({ type: 'Svg' })).toBeDefined()
  await ui.unmount()
})
