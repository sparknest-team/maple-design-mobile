import {
  getChildren,
  isAsExpression,
  isBinaryExpression,
  isCallExpression,
  isIdentifier,
  isImportDeclaration,
  isNoSubstitutionTemplateLiteral,
  isParenthesizedExpression,
  isPropertyAccessExpression,
  isStringLiteral,
  SyntaxKind,
} from 'typescript/ast'
import { API } from 'typescript/sync'

const isStringLiteralLike = (node) => isStringLiteral(node) || isNoSubstitutionTemplateLiteral(node)
const localeCode = /^(?:en-US|zh-CN)$/
const equality = new Set([
  SyntaxKind.EqualsEqualsToken,
  SyntaxKind.EqualsEqualsEqualsToken,
  SyntaxKind.ExclamationEqualsToken,
  SyntaxKind.ExclamationEqualsEqualsToken,
])
const diagnostic =
  'The site selects the language. Use literal text in public examples and keep demoEnglish in the preview entry.'

export function checkDemoLanguage(code) {
  if (!/watchLang|en-US|zh-CN|currentMessage|demoEnglish|english|language|\.lang\b/i.test(code)) {
    return
  }
  using api = new API()
  using source = api.createSourceFile('demo.ts', code)
  const tree = source.sourceFile
  const refNames = new Set(['ref', 'shallowRef'])
  const globalReads = new Set(['currentMessage', 'demoEnglish'])
  for (const statement of tree.statements) {
    if (!isImportDeclaration(statement)) {
      continue
    }
    const imports = statement.importClause?.namedBindings
    for (const item of imports?.elements ?? []) {
      const imported = (item.propertyName ?? item.name).text
      if (statement.moduleSpecifier.text === 'vue' && refNames.has(imported)) {
        refNames.add(item.name.text)
      }
      if (imported === 'demoEnglish') {
        globalReads.add(item.name.text)
      }
    }
  }
  const isCode = (node) => isStringLiteralLike(node) && localeCode.test(node.text)
  function readsLanguage(node) {
    if (isParenthesizedExpression(node) || isAsExpression(node)) {
      return readsLanguage(node.expression)
    }
    if (isPropertyAccessExpression(node)) {
      return globalReads.has(node.name.text) || readsLanguage(node.expression)
    }
    return isCode(node) || (isIdentifier(node) && globalReads.has(node.text))
  }
  function visit(node) {
    if (isIdentifier(node) && ['watchLang', 'getSavedLanguage', 'resolveDemoLanguage'].includes(node.text)) {
      throw new Error(diagnostic)
    }
    if (
      isCallExpression(node) &&
      isPropertyAccessExpression(node.expression) &&
      ['startsWith', 'includes', 'get'].includes(node.expression.name.text) &&
      /(?:location|route|query|hash|search)/i.test(node.expression.expression.getText()) &&
      node.arguments.some((arg) => isStringLiteralLike(arg) && /^(?:language=?|\/(?:en-US|zh-CN)\/?)$/.test(arg.text))
    ) {
      throw new Error(diagnostic)
    }
    if (isBinaryExpression(node)) {
      if (equality.has(node.operatorToken.kind) && [node.left, node.right].some(isCode)) {
        throw new Error(diagnostic)
      }
      if (
        node.operatorToken.kind === SyntaxKind.EqualsToken &&
        node.left.getText().endsWith('.value') &&
        readsLanguage(node.right)
      ) {
        throw new Error(diagnostic)
      }
    }
    if (
      isCallExpression(node) &&
      refNames.has(
        isPropertyAccessExpression(node.expression) ? node.expression.name.text : node.expression.getText(),
      ) &&
      node.arguments.some(readsLanguage)
    ) {
      throw new Error(diagnostic)
    }
    if (
      isCallExpression(node) &&
      node.expression.getText() === 'defineProps' &&
      /\b(?:english|isEnglish)\b/.test(node.getText())
    ) {
      throw new Error(diagnostic)
    }
    if (
      isPropertyAccessExpression(node) &&
      ((node.name.text === 'language' && node.expression.getText().endsWith('.query')) ||
        (node.name.text === 'lang' && node.expression.getText().endsWith('documentElement')))
    ) {
      throw new Error(diagnostic)
    }
    getChildren(node).forEach(visit)
  }
  visit(tree)
}

/** Check the source exposed by the documentation, including script and template. */
export function checkCopyableDemo(source) {
  const missingCopyBinding = /\bcopy\s*\./.test(source) && !/\b(?:const|let|var|import)\s+copy\b/.test(source)
  const passesLanguageToDemo = /<[A-Za-z][\w.-]*\s+(?:[^<>]*?\s)?(?:english|:english)(?:\s|=|\/?>)/.test(source)
  if (
    passesLanguageToDemo ||
    missingCopyBinding ||
    /\b(?:useDemoLocale|demoEnglish)\b/.test(source) ||
    /['"](?:@maple-design\/cli-vue(?:\/[^'"]*)?|\.[^'"]*\/(?:locale|messages|demo-language)(?:[./][^'"]*)?)['"]/.test(
      source,
    )
  ) {
    throw new Error('Public demos must contain their own localized text. Select the language in the preview entry.')
  }
}
