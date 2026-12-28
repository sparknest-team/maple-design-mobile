declare module '@sparknest/ui-build-vue' {
  export function defineConfig<T>(config: T): T
  export function buildLibrary(config: Record<string, unknown>): Promise<void>
  export function normalizeVueTypeFiles(directory: string): Promise<void>
  // ui-build 1.6 起要求 TypeScript 7 原生 API 实例（new API()）。
  export function downlevelVueDeclarations(
    root: string,
    output: string,
    api: InstanceType<typeof import('typescript/sync').API>,
  ): void
  export function writeDualDeclarations(
    directory: string,
    api?: InstanceType<typeof import('typescript/sync').API>,
  ): Promise<void>
}
