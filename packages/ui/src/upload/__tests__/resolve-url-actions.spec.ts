import { flushPromises, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import Upload from '..'
import { previewImage } from '../../image/preview'
import type { UploadFileItem } from '../interfaces'
import PreviewPresentation from '../preview-presentation.vue'

function deferred<T>() {
  let resolve!: (value: T) => void
  let reject!: (reason?: unknown) => void
  const promise = new Promise<T>((yes, no) => {
    resolve = yes
    reject = no
  })
  return { promise, resolve, reject }
}

const wrappers: Array<{ unmount(): void }> = []

afterEach(async () => {
  wrappers.splice(0).forEach((w) => w.unmount())
  previewImage.close()
  await flushPromises()
  vi.restoreAllMocks()
})

describe('Upload resolveUrl, beforePreview, beforeDownload, and url priority', () => {
  it('prioritizes original file.url over thumbnailUrl in previewImage and excludes video items', async () => {
    const spy = vi.spyOn({ previewImage }, 'previewImage')
    void spy
    const files: UploadFileItem[] = [
      {
        uid: 'img-1',
        name: 'banner.png',
        type: 'image/png',
        url: 'https://cdn.example/original-1.png',
        thumbnailUrl: 'https://cdn.example/thumb-1.png',
        status: 'success',
        percent: 100,
      },
      {
        uid: 'vid-1',
        name: 'intro.mp4',
        type: 'video/mp4',
        url: 'https://cdn.example/intro.mp4',
        thumbnailUrl: 'https://cdn.example/intro-cover.png',
        status: 'success',
        percent: 100,
      },
      {
        uid: 'img-2',
        name: 'poster.jpg',
        type: 'image/jpeg',
        thumbnailUrl: 'https://cdn.example/thumb-2.jpg',
        status: 'success',
        percent: 100,
      },
    ]

    const previewEvents: Array<string | undefined> = []
    const wrapper = mount(Upload, {
      attachTo: document.body,
      props: {
        editMode: 'direct',
        listType: 'picture',
        defaultValue: files,
        previewProps: { popupContainer: false },
        onPreview: (_file, event) => {
          previewEvents.push(event.url)
        },
      },
    })
    wrappers.push(wrapper)

    // List thumbnails prefer lightweight thumbnailUrl (including video cover)
    const thumbs = wrapper.findAll('.mp-upload__thumb img')
    expect(thumbs.map((img) => img.attributes('src'))).toEqual([
      'https://cdn.example/thumb-1.png',
      'https://cdn.example/intro-cover.png',
      'https://cdn.example/thumb-2.jpg',
    ])

    // Previewing image 0 opens ImagePreviewGroup with original url first and excludes video
    wrapper.vm.preview(files[0])
    await flushPromises()
    expect(previewEvents).toEqual(['https://cdn.example/original-1.png'])
    const slides = document.body.querySelectorAll<HTMLImageElement>('[data-image-preview-slide] img')
    expect(Array.from(slides).map((img) => img.getAttribute('src'))).toEqual([
      'https://cdn.example/original-1.png',
      'https://cdn.example/thumb-2.jpg',
    ])
    wrapper.vm.closePreview()
  })

  it('auto-resolves missing image thumbnails in picture mode and retries once on 403 without mutating items', async () => {
    const rawImage: UploadFileItem = Object.freeze({
      uid: 'key-img',
      name: 'contract-scan.png',
      status: 'success',
      percent: 100,
    })
    const rawDoc: UploadFileItem = Object.freeze({
      uid: 'key-doc',
      name: 'contract.pdf',
      type: 'application/pdf',
      status: 'success',
      percent: 100,
    })

    let thumbAttempt = 0
    const resolveUrl = vi.fn(async (file: UploadFileItem, { action }) => {
      if (file.uid === 'key-img' && action === 'thumbnail') {
        thumbAttempt++
        return thumbAttempt === 1 ? 'https://signed.example/thumb-v1.png' : 'https://signed.example/thumb-v2.png'
      }
      return `https://signed.example/${file.uid}/${action}`
    })

    const wrapper = mount(Upload, {
      props: {
        editMode: 'direct',
        listType: 'picture',
        showDownloadButton: true,
        modelValue: [rawImage, rawDoc],
        resolveUrl,
      },
    })
    wrappers.push(wrapper)
    await flushPromises()

    // Only the image item resolves thumbnail on mount; PDF remains idle until clicked
    expect(resolveUrl).toHaveBeenCalledTimes(1)
    expect(resolveUrl).toHaveBeenCalledWith(rawImage, { action: 'thumbnail' })
    expect(rawImage.url).toBeUndefined()
    expect(rawImage.thumbnailUrl).toBeUndefined()

    const thumbImg = wrapper.get('.mp-upload__thumb img')
    expect(thumbImg.attributes('src')).toBe('https://signed.example/thumb-v1.png')

    // 403 error retries once
    await thumbImg.trigger('error')
    await flushPromises()
    expect(resolveUrl).toHaveBeenCalledTimes(2)
    expect(resolveUrl).toHaveBeenLastCalledWith(rawImage, { action: 'thumbnail' })
    expect(wrapper.get('.mp-upload__thumb img').attributes('src')).toBe('https://signed.example/thumb-v2.png')

    // Both ready items expose preview and download buttons even without file.url
    expect(wrapper.findAll('button[aria-label="预览"]')).toHaveLength(4) // 2 thumbs + 2 action buttons
    expect(wrapper.findAll('button[aria-label="下载"]')).toHaveLength(2)
  })

  it('runs async resolveUrl -> beforePreview guard -> preview emit & viewer, aborting cleanly on false', async () => {
    const docFile: UploadFileItem = {
      uid: 'pdf-1',
      name: 'report.pdf',
      type: 'application/pdf',
      status: 'success',
      percent: 100,
    }
    const videoFile: UploadFileItem = {
      uid: 'vid-2',
      name: 'demo.mp4',
      type: 'video/mp4',
      status: 'success',
      percent: 100,
    }

    const previewGate = deferred<boolean>()
    const onPreview = vi.fn()
    const resolveUrl = vi.fn(
      async (file: UploadFileItem, { action }) => `https://signed.example/${file.uid}?act=${action}`,
    )
    const beforePreview = vi.fn(() => previewGate.promise)

    const wrapper = mount(Upload, {
      props: {
        editMode: 'direct',
        modelValue: [docFile, videoFile],
        resolveUrl,
        beforePreview,
        onPreview,
      },
    })
    wrappers.push(wrapper)

    const previewButtons = wrapper.findAll('button[aria-label="预览"]')
    await previewButtons[0].trigger('click')
    await flushPromises()

    expect(resolveUrl).toHaveBeenCalledWith(docFile, { action: 'preview' })
    expect(wrapper.attributes('aria-busy')).toBe('true')
    expect(previewButtons[0].attributes('disabled')).toBeDefined()
    expect(beforePreview).toHaveBeenCalledWith(docFile, { url: 'https://signed.example/pdf-1?act=preview' })

    // Custom PDF viewer takeover returns false: suppresses @preview event
    previewGate.resolve(false)
    await flushPromises()
    expect(wrapper.attributes('aria-busy')).toBeUndefined()
    expect(onPreview).not.toHaveBeenCalled()

    // Allowing video preview opens PreviewPresentation with resolved URL without mutating videoFile
    const windowOpenSpy = vi.spyOn(window, 'open').mockImplementation(() => null)
    await wrapper.setProps({ beforePreview: async () => true })
    await previewButtons[1].trigger('click')
    await flushPromises()
    expect(onPreview).toHaveBeenCalledTimes(1)
    expect(onPreview.mock.calls[0][1].url).toBe('https://signed.example/vid-2?act=preview')
    expect(videoFile.url).toBeUndefined()
    expect(wrapper.findComponent(PreviewPresentation).props('file')).toMatchObject({
      uid: 'vid-2',
      url: 'https://signed.example/vid-2?act=preview',
    })

    // Allowing PDF preview opens in a new browser tab via window.open and does NOT open ImagePreview
    await previewButtons[0].trigger('click')
    await flushPromises()
    expect(onPreview).toHaveBeenCalledTimes(2)
    expect(windowOpenSpy).toHaveBeenCalledTimes(1)
    expect(windowOpenSpy).toHaveBeenCalledWith(
      'https://signed.example/pdf-1?act=preview',
      '_blank',
      'noopener,noreferrer',
    )
    expect(document.body.querySelector('[data-image-preview-image]')).toBeNull()
  })

  it('supports native download notification and managed async resolveUrl + beforeDownload pipeline', async () => {
    const anchorClick = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {})
    const staticFile: UploadFileItem = {
      uid: 'static-1',
      name: 'guide.pdf',
      url: 'https://cdn.example/guide.pdf',
      status: 'success',
      percent: 100,
    }
    const onDownload = vi.fn()

    // 1. Native synchronous <a> when neither resolveUrl nor beforeDownload is set
    const nativeWrapper = mount(Upload, {
      props: {
        editMode: 'direct',
        showDownloadButton: true,
        defaultValue: [staticFile],
        onDownload,
      },
    })
    wrappers.push(nativeWrapper)
    const link = nativeWrapper.get('a[aria-label="下载"]')
    link.element.addEventListener('click', (e) => e.preventDefault())
    await link.trigger('click')
    expect(onDownload).toHaveBeenCalledWith(staticFile, { url: 'https://cdn.example/guide.pdf' })

    // 2. Managed <button> with resolveUrl + beforeDownload lock, veto, and allow
    const keyFile: UploadFileItem = {
      uid: 'oss-1',
      name: 'invoice.pdf',
      status: 'success',
      percent: 100,
    }
    const downloadGate = deferred<boolean>()
    const managedDownloads = vi.fn()
    const beforeDownload = vi.fn(() => downloadGate.promise)
    const managedResolveUrl = vi.fn(async (f: UploadFileItem, { action }) => `https://oss.example/${f.uid}/${action}`)
    const managedWrapper = mount(Upload, {
      props: {
        editMode: 'direct',
        showDownloadButton: true,
        modelValue: [keyFile],
        resolveUrl: managedResolveUrl,
        beforeDownload,
        onDownload: managedDownloads,
      },
    })
    wrappers.push(managedWrapper)

    const btn = managedWrapper.get('button[aria-label="下载"]')
    await btn.trigger('click')
    await flushPromises()
    expect(btn.attributes('disabled')).toBeDefined()
    expect(managedWrapper.attributes('aria-busy')).toBe('true')
    expect(managedResolveUrl).toHaveBeenCalledWith(keyFile, { action: 'download' })
    expect(beforeDownload).toHaveBeenCalledTimes(1)
    expect(beforeDownload).toHaveBeenCalledWith(keyFile, { url: 'https://oss.example/oss-1/download' })

    // Vetoing returns false -> no anchor click, no download emit
    downloadGate.resolve(false)
    await flushPromises()
    expect(btn.attributes('disabled')).toBeUndefined()
    expect(anchorClick).not.toHaveBeenCalled()
    expect(managedDownloads).not.toHaveBeenCalled()

    // Allowing triggers anchor click and emits download(file, { url })
    await managedWrapper.setProps({ beforeDownload: async () => true })
    await btn.trigger('click')
    await flushPromises()
    expect(anchorClick).toHaveBeenCalledTimes(1)
    expect((anchorClick.mock.instances.at(-1) as HTMLAnchorElement | undefined)?.target).toBe('_blank')
    expect((anchorClick.mock.instances.at(-1) as HTMLAnchorElement | undefined)?.rel).toBe('noopener noreferrer')
    expect(managedDownloads).toHaveBeenCalledWith(keyFile, {
      url: 'https://oss.example/oss-1/download',
    })

    // Previewing an image item reuses resolved preview URL across close/reopen,
    // and refreshes once via resolveUrl on 403 error inside previewImage
    const imgFile: UploadFileItem = {
      uid: 'oss-img',
      name: 'photo.png',
      type: 'image/png',
      status: 'success',
      percent: 100,
    }
    let imgCallCount = 0
    const imgResolve = vi.fn(
      async (_f: UploadFileItem, { action }) => `https://oss.example/${action}-v${++imgCallCount}.png`,
    )
    const imgWrapper = mount(Upload, {
      attachTo: document.body,
      props: {
        editMode: 'direct',
        modelValue: [imgFile],
        resolveUrl: imgResolve,
      },
    })
    wrappers.push(imgWrapper)
    imgWrapper.vm.preview(imgFile)
    await flushPromises()
    expect(imgResolve).toHaveBeenCalledTimes(1)
    expect(imgResolve).toHaveBeenCalledWith(imgFile, { action: 'preview' })

    // Close and reopen preview for the same unchanged image -> 0 extra resolveUrl calls
    imgWrapper.vm.closePreview()
    await flushPromises()
    imgWrapper.vm.preview(imgFile)
    await flushPromises()
    expect(imgResolve).toHaveBeenCalledTimes(1)

    const previewImg = document.body.querySelector<HTMLImageElement>('[data-image-preview-image]')!
    expect(previewImg.getAttribute('src')).toBe('https://oss.example/preview-v1.png')
    previewImg.dispatchEvent(new Event('error'))
    await flushPromises()
    expect(imgResolve).toHaveBeenCalledTimes(2)
    expect(imgResolve).toHaveBeenLastCalledWith(imgFile, { action: 'preview' })
    expect(previewImg.getAttribute('src')).toBe('https://oss.example/preview-v2.png')
    imgWrapper.vm.closePreview()
  })

  it('probes extensionless ID-only items in picture/picture-card modes and falls back to placeholder on terminal error', async () => {
    for (const listType of ['picture-card', 'picture'] as const) {
      const idItem: UploadFileItem = { uid: 'id-1', name: '身份证正面', status: 'success', percent: 100 }
      const badStreamItem: UploadFileItem = { uid: 'id-2', status: 'success', percent: 100 }
      const resolveUrl = vi.fn(
        async (file: UploadFileItem, { action }) => `https://api.example.com/stream?id=${file.uid}&act=${action}`,
      )

      const wrapper = mount(Upload, {
        attachTo: document.body,
        props: {
          editMode: 'direct',
          listType,
          modelValue: [idItem, badStreamItem],
          resolveUrl,
        },
      })
      try {
        await flushPromises()

        expect(resolveUrl).toHaveBeenCalledTimes(2)
        expect(wrapper.findAll('.mp-upload__thumb img').map((img) => img.attributes('src'))).toEqual([
          'https://api.example.com/stream?id=id-1&act=thumbnail',
          'https://api.example.com/stream?id=id-2&act=thumbnail',
        ])

        // Previewing valid extensionless stream opens previewImage (not window.open)
        const windowOpen = vi.spyOn(window, 'open').mockImplementation(() => null)
        wrapper.vm.preview(idItem)
        await flushPromises()
        expect(windowOpen).not.toHaveBeenCalled()
        expect(document.body.querySelector('[data-image-preview-image]')?.getAttribute('src')).toBe(
          'https://api.example.com/stream?id=id-1&act=preview',
        )
        wrapper.vm.closePreview()

        // Terminal thumbnail load error on badStreamItem falls back to <span> placeholder
        await wrapper.findAll('.mp-upload__thumb img')[1].trigger('error')
        await flushPromises()
        expect(wrapper.findAll('.mp-upload__thumb img')).toHaveLength(1)
        expect(wrapper.findAll('.mp-upload__thumb')[1].find('span').text()).toBe('F')

        // Subsequent preview on badStreamItem routes to window.open instead of ImagePreview
        wrapper.vm.preview(badStreamItem)
        await flushPromises()
        expect(windowOpen).toHaveBeenCalledWith(
          'https://api.example.com/stream?id=id-2&act=preview',
          '_blank',
          'noopener,noreferrer',
        )
        windowOpen.mockRestore()
      } finally {
        wrapper.unmount()
      }
    }
  })

  it('respects file.isImage > component isImage (boolean or predicate) > built-in inference', async () => {
    const windowOpen = vi.spyOn(window, 'open').mockImplementation(() => null)
    const streamImg: UploadFileItem = { uid: 's-img', name: '附件1', status: 'success', percent: 100 }
    const overrideNonImg: UploadFileItem = {
      uid: 's-doc',
      name: 'fake.png',
      isImage: false,
      status: 'success',
      percent: 100,
    }
    const overrideImg: UploadFileItem = {
      uid: 's-forced-img',
      name: 'raw.bin',
      isImage: true,
      status: 'success',
      percent: 100,
    }

    // 1. Boolean isImage: true in listType="text" routes extensionless stream to previewImage,
    // while item-level file.isImage: false overrides component isImage: true!
    const textWrapper = mount(Upload, {
      attachTo: document.body,
      props: {
        editMode: 'direct',
        listType: 'text',
        isImage: true,
        modelValue: [streamImg, overrideNonImg],
        resolveUrl: async (f, { action }) => `https://api.example.com/file?id=${f.uid}&act=${action}`,
      },
    })
    wrappers.push(textWrapper)

    textWrapper.vm.preview(streamImg)
    await flushPromises()
    expect(windowOpen).not.toHaveBeenCalled()
    expect(document.body.querySelector('[data-image-preview-image]')?.getAttribute('src')).toBe(
      'https://api.example.com/file?id=s-img&act=preview',
    )
    textWrapper.vm.closePreview()

    textWrapper.vm.preview(overrideNonImg)
    await flushPromises()
    expect(windowOpen).toHaveBeenCalledTimes(1)
    expect(windowOpen).toHaveBeenCalledWith(
      'https://api.example.com/file?id=s-doc&act=preview',
      '_blank',
      'noopener,noreferrer',
    )

    // 2. Predicate isImage: (file) => ... and item-level file.isImage: true override
    const predResolve = vi.fn(
      async (f: UploadFileItem, { action }) => `https://api.example.com/dl/${f.uid}?a=${action}`,
    )
    const predWrapper = mount(Upload, {
      props: {
        editMode: 'direct',
        listType: 'picture-card',
        isImage: (f) => f.uid === 's-img',
        modelValue: [streamImg, { uid: 'other-bin', status: 'success', percent: 100 }, overrideImg],
        resolveUrl: predResolve,
      },
    })
    wrappers.push(predWrapper)
    await flushPromises()

    // Only streamImg (predicate true) and overrideImg (file.isImage: true) auto-resolve thumbnails
    expect(predResolve.mock.calls.map(([f]) => f.uid)).toEqual(['s-img', 's-forced-img'])
  })
})
