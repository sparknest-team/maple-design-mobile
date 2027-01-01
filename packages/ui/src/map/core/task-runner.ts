export interface LatestTaskContext {
  signal: AbortSignal
  isCurrent: () => boolean
}

export interface LatestTaskHooks {
  onSchedule?: () => void
  onStart?: () => void
  onError?: (error: unknown) => void
  onFinally?: () => void
}

export interface LatestTaskRunner {
  run: <T>(fn: (ctx: LatestTaskContext) => Promise<T>, hooks?: LatestTaskHooks) => Promise<T | undefined>
  schedule: <T>(delayMs: number, fn: (ctx: LatestTaskContext) => Promise<T>, hooks?: LatestTaskHooks) => void
  cancel: (notifyFinally?: boolean) => void
  isPending: () => boolean
}

export function createLatestTask(): LatestTaskRunner {
  let seq = 0
  let timer: ReturnType<typeof setTimeout> | undefined
  let controller: AbortController | undefined
  let pendingFinally: (() => void) | undefined
  let active = false

  const clearTimer = () => {
    if (timer !== undefined) {
      clearTimeout(timer)
      timer = undefined
    }
  }

  const cancel = (notifyFinally = true) => {
    const hadTimer = timer !== undefined
    clearTimer()
    seq++
    const prevController = controller
    controller = undefined
    const prevFinally = pendingFinally
    pendingFinally = undefined
    const wasActive = active
    active = false
    prevController?.abort()
    if (notifyFinally && (wasActive || hadTimer)) {
      prevFinally?.()
    }
  }

  const execute = async <T>(
    fn: (ctx: LatestTaskContext) => Promise<T>,
    hooks: LatestTaskHooks | undefined,
    fromSchedule: boolean,
  ): Promise<T | undefined> => {
    if (!fromSchedule) {
      cancel(true)
    }
    const runSeq = seq
    const ac = new AbortController()
    controller = ac
    pendingFinally = hooks?.onFinally
    active = true
    const isCurrent = () => runSeq === seq && !ac.signal.aborted
    hooks?.onStart?.()
    try {
      const result = await fn({ signal: ac.signal, isCurrent })
      return isCurrent() ? result : undefined
    } catch (error) {
      if (isCurrent()) {
        hooks?.onError?.(error)
      }
      return undefined
    } finally {
      if (runSeq === seq) {
        controller = undefined
        const done = pendingFinally
        pendingFinally = undefined
        active = false
        done?.()
      }
    }
  }

  const run = <T>(fn: (ctx: LatestTaskContext) => Promise<T>, hooks?: LatestTaskHooks) => execute(fn, hooks, false)

  const schedule = <T>(delayMs: number, fn: (ctx: LatestTaskContext) => Promise<T>, hooks?: LatestTaskHooks) => {
    cancel(true)
    const schedSeq = seq
    pendingFinally = hooks?.onFinally
    hooks?.onSchedule?.()
    timer = setTimeout(
      () => {
        timer = undefined
        if (schedSeq !== seq) {
          return
        }
        void execute(fn, hooks, true)
      },
      Math.max(0, delayMs),
    )
  }

  return {
    run,
    schedule,
    cancel,
    isPending: () => active || timer !== undefined,
  }
}
