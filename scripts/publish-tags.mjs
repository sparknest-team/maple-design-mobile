import { spawnSync } from 'node:child_process'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const flags = new Set(process.argv.slice(2))
const dryRun = flags.has('--dry-run') || (!flags.has('--push') && !flags.has('--releases'))
const push = !dryRun && flags.has('--push')
const releases = !dryRun && flags.has('--releases')

function run(command, args, isMissing = () => false) {
  const result = spawnSync(command, args, { encoding: 'utf8' })
  if (result.status === 0) {
    return result.stdout.trim()
  }
  if (isMissing(result)) {
    return undefined
  }
  const detail = result.error?.message || result.stderr?.trim() || `exit status ${result.status}`
  console.warn(`::warning::${command} ${args[0]} failed: ${detail.split('\n')[0]}`)
  process.exitCode = 1
  return null
}

function lineCount(output) {
  return output === null ? 'unavailable' : output ? output.split('\n').length : 0
}

function releaseNotes(dir, version) {
  const changelog = join(dir, 'CHANGELOG.md')
  if (!existsSync(changelog)) {
    return ''
  }
  const section = []
  let inside = false
  for (const line of readFileSync(changelog, 'utf8').split('\n')) {
    if (line.startsWith('## ')) {
      if (inside) {
        break
      }
      inside = line.trimEnd() === `## ${version}`
      continue
    }
    if (inside) {
      section.push(line)
    }
  }
  return section.join('\n').trim()
}

console.log(`pwd: ${process.cwd()}`)
console.log(`git rev-parse --show-toplevel: ${run('git', ['rev-parse', '--show-toplevel']) ?? 'unavailable'}`)
console.log(`git tag --list | wc -l: ${lineCount(run('git', ['tag', '--list']))}`)
const remoteTags = run('git', ['ls-remote', '--tags', 'origin'])
console.log(`git ls-remote --tags origin | wc -l: ${lineCount(remoteTags)}`)
if (dryRun) {
  console.log('Dry run: created and pushed in TAG lines describe planned actions.')
}

const packages = ['packages', 'apps']
  .flatMap((group) => {
    if (!existsSync(group)) {
      return []
    }
    return readdirSync(group, { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => join(group, entry.name))
  })
  .sort()

let localCreated = 0
let remotePushed = 0
let releasesCreated = 0
let skipped = 0

for (const dir of packages) {
  const manifest = join(dir, 'package.json')
  if (!existsSync(manifest)) {
    continue
  }
  const { name, version, private: isPrivate } = JSON.parse(readFileSync(manifest, 'utf8'))
  if (isPrivate === true || !name || !version) {
    continue
  }

  const tag = `${name}@${version}`
  const ref = `refs/tags/${tag}`
  const localRef = run('git', ['rev-parse', '-q', '--verify', ref], ({ status }) => status === 1)
  const remoteRef = remoteTags === null ? null : run('git', ['ls-remote', '--tags', 'origin', tag])
  let local = localRef === null ? 'failed' : localRef ? 'exists' : 'skipped'
  let remote = remoteRef === null ? 'unknown' : remoteRef ? 'exists' : 'skipped'
  let release = 'skipped'

  if (localRef === undefined && (dryRun || push)) {
    if (dryRun) {
      local = 'created'
    } else if (run('git', ['tag', tag, 'HEAD']) !== null) {
      local = 'created'
      localCreated += 1
    } else {
      local = 'failed'
    }
  }

  if (remoteRef === '' && local !== 'failed') {
    if (dryRun) {
      remote = 'pushed'
    } else if (push) {
      if (run('git', ['push', 'origin', ref]) !== null) {
        remote = 'pushed'
        remotePushed += 1
      } else {
        remote = 'failed'
      }
    }
  }

  if (releases && (remote === 'exists' || remote === 'pushed')) {
    const existing = run(
      'gh',
      ['release', 'view', tag],
      ({ status, stderr }) => status === 1 && /^(release not found|HTTP 404\b)/im.test(stderr ?? ''),
    )
    if (existing === undefined) {
      const notes = releaseNotes(dir, version) || '本版本没有独立变更记录（随固定版本组一并发布）。'
      if (run('gh', ['release', 'create', tag, '--verify-tag', '--title', tag, '--notes', notes]) !== null) {
        release = 'created'
        releasesCreated += 1
      } else {
        release = 'failed'
      }
    } else {
      release = existing === null ? 'failed' : 'exists'
    }
  }

  if (release === 'skipped') {
    skipped += 1
  }
  console.log(`TAG ${tag} local:${local} remote:${remote} release:${release}`)
}

console.log(
  `SUMMARY local=created:${localCreated} remote=pushed:${remotePushed} releases=created:${releasesCreated} skipped:${skipped}`,
)
