import { createSatteriMarkdownProcessor } from '@astrojs/markdown-satteri'

// Both source files belong to this repository. Only their rendered bodies go
// into the page. The site supplies the title, language controls and draft label.
const markdown = await createSatteriMarkdownProcessor({
  features: { smartPunctuation: false },
  hastPlugins: [{
    name: 'covenant-tables',
    element: {
      filter: ['table', 'th', 'tr'],
      visit(node, ctx) {
        if (node.tagName === 'table' && ctx.parent(node).type === 'root') {
          ctx.setProperty(node, 'className', ['settings'])
        }
        if (node.tagName === 'th') ctx.setProperty(node, 'scope', 'col')
        if (node.tagName === 'tr') {
          const first = node.children.find(cell => cell.type === 'element')
          if (first?.tagName === 'td') {
            ctx.setField(first, 'tagName', 'th')
            ctx.setProperty(first, 'scope', 'row')
          }
        }
      },
    },
  }],
})

export async function renderCovenant(source: string) {
  const [, , status, ...blocks] = source.trim().split(/\r?\n\r?\n/)
  if (!status?.match(/^(Status: draft|状态：草案)/) || !blocks.length) {
    throw new Error('Check the covenant status and page label before publishing.')
  }
  const body = blocks.join('\n\n').replace(/`RULING(?:\.zh)?\.md`/g, '[$&](rulings.html#structure)')
  return (await markdown.render(body)).code
}
