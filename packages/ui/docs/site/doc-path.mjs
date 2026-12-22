// Page IDs are also used by the menu and demo tools. Only public URLs use these paths.
const guides = new Set([
  'ai', 'browserAdaptation', 'cli', 'controlledUncontrolled', 'designResources',
  'designTokens', 'emptyValues', 'extension', 'importOnDemand',
  'llms', 'mcp', 'platform', 'quickstart', 'serverSideRendering', 'skills',
  'solutions', 'tools', 'zodValidation',
])
const styleGuides = new Set([
  'color',
  'palette',
  'utilities',
  'typography',
  'atomic-css',
  'atomic-usage',
  'alignment',
])
const paths = {
  home: 'guide',
  defaultsCustomization: 'guide/configuration',
  locale: 'guide/i18n',
  style: 'guide/style',
  themes: 'themes',
  changelog: 'changelog',
  showcase: 'showcase',
  showcasePractices: 'practices',
  showcaseAsync: 'showcase/async-selection',
  showcaseData: 'showcase/data-workbench',
  utilitySpec: 'practices/utility-spec',
}
function slug(name) {
  return name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()
}
export function docPath(lang, id) {
  let path = paths[id]
  if (!path) {
    if (guides.has(id)) {
      path = 'guide/' + slug(id)
    } else if (styleGuides.has(id)) {
      path = 'guide/style/' + id
    } else if (id.startsWith('practice')) {
      path = 'practices/' + slug(id.slice(8))
    } else if (id.startsWith('showcase')) {
      path = 'showcase/' + slug(id.slice(8))
    } else {
      path = 'components/' + slug(id)
    }
  }
  return '/' + lang + '/' + path + '/'
}
