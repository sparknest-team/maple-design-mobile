import {
  cloneVNode,
  Comment,
  computed,
  defineComponent,
  Fragment,
  h,
  isRef,
  isVNode,
  mergeProps,
  nextTick,
  ref,
  shallowRef,
  Teleport,
  Text,
  type ExtractPropTypes,
  type PropType,
  type SetupContext,
  type SlotsType,
  type VNode,
} from 'vue'
import { useDirection } from '../_utils/direction'
import { createNamespace } from '../utils/components'
import { useModalScrollBranch } from '../utils/modal-focus'
import { usePopupContainer } from '../utils/popup-container'
import { useVisualSurface } from '../utils/visual-surface'
import { useTriggerInteraction } from './interaction'
import { useTriggerPlatform } from './platform'
import { useTriggerPopup } from './popup'
import { usePopupMoveFocus } from './popup-move-focus'
import { useTriggerPositioner } from './positioner'
import { triggerProps, type TriggerReferenceAttrs } from './props'
import { useTriggerReference, useTriggerReferenceAttrs, useTriggerTarget, type TriggerElement } from './reference'
import { isTriggerReferenceListener, useTriggerReferenceListeners } from './reference-listeners'
import { referenceValue } from './reference-ownership'
import { useTriggerRender } from './render'
import { useTriggerState } from './state'
import type { TriggerSlots } from './types'

function bindFirstReference(nodes: VNode[], value: unknown, bindAttrs?: (node: VNode) => VNode): VNode[] {
  if (!value && !bindAttrs) {
    return nodes
  }
  let merged = false
  const visit = (items: VNode[]): VNode[] =>
    items.map((node) => {
      if (merged || !isVNode(node)) {
        return node
      }
      if (node.type === Fragment && Array.isArray(node.children)) {
        const children = visit(node.children as VNode[])
        return h(Fragment, node.props, children)
      }
      if (typeof node.type === 'string' || typeof node.type === 'object' || typeof node.type === 'function') {
        merged = true
        const reference = value ? cloneVNode(node, { class: value }, true) : node
        return bindAttrs ? bindAttrs(reference) : reference
      }
      return node
    })
  return visit(nodes)
}

function isEmptyContent(nodes: VNode[]): boolean {
  return nodes.every((node) => {
    if (node.type === Comment) {
      return true
    }
    if (node.type === Text) {
      return !String(node.children ?? '').trim()
    }
    if (node.type === Fragment && Array.isArray(node.children)) {
      return isEmptyContent(node.children as VNode[])
    }
    return false
  })
}

const { name, n } = createNamespace('trigger')

const emits = {
  'update:open': (_visible: boolean) => true,
  'open-change': (_visible: boolean) => true,
  open: () => true,
  opened: () => true,
  close: () => true,
  closed: () => true,
  'click-outside': (_event: Event) => true,
  resize: () => true,
}
type SemanticAttrs = TriggerReferenceAttrs | ((open: boolean) => TriggerReferenceAttrs)
const options = {
  name,
  inheritAttrs: false,
  emits,
  slots: Object as SlotsType<TriggerSlots>,
  setup(
    props: Readonly<ExtractPropTypes<typeof triggerProps>>,
    { attrs, emit, expose, slots }: SetupContext<typeof emits, SlotsType<TriggerSlots>>,
  ) {
    const popup = ref<HTMLElement>()
    const point = ref<{ x: number; y: number }>()
    const { nodes, element: slotElement } = useTriggerReference()
    const explicitElement = shallowRef<TriggerElement>()
    const setExplicitElement = (value: unknown) => {
      explicitElement.value = (value as Element | null)?.nodeType === 1 ? (value as TriggerElement) : undefined
    }
    const {
      element: reference,
      getReference,
      setReference,
    } = useTriggerTarget(
      computed(() => explicitElement.value ?? slotElement.value),
      () => props.reference,
    )
    const { dir } = useDirection(
      () => reference.value,
      () => props.dir ?? attrs.dir,
    )
    useTriggerReferenceListeners(reference, attrs)
    const { visible, request } = useTriggerState(props, emit)
    const referenceAttrs = computed(() => {
      const contribution = 'referenceAttrs' in props ? (props.referenceAttrs as SemanticAttrs) : undefined
      return (typeof contribution === 'function' ? contribution(visible.value) : contribution) ?? {}
    })
    const bindReferenceAttrs = useTriggerReferenceAttrs(
      computed(() => (reference.value === explicitElement.value ? undefined : reference.value)),
      referenceAttrs,
    )
    function bindReference(authored: Record<string, unknown> = {}) {
      const authoredRef = authored.ref
      const bindings = mergeProps(authored, {
        ref(element: unknown) {
          setExplicitElement(element)
          if (typeof authoredRef === 'function') {
            authoredRef(element)
          } else if (isRef(authoredRef)) {
            authoredRef.value = element
          }
        },
      })
      if (props.reference != null || (reference.value && reference.value !== explicitElement.value)) {
        return bindings
      }
      if (visible.value && props.openedClass) {
        bindings.class = [bindings.class, props.openedClass]
      }
      for (const [name, value] of Object.entries(referenceAttrs.value)) {
        if (value != null) {
          bindings[name] = referenceValue(name, [String(value)], authored[name] == null ? null : String(authored[name]))
        }
      }
      return bindings
    }
    const platform = useTriggerPlatform(visible, () => popup.value?.ownerDocument ?? reference.value?.ownerDocument)
    useModalScrollBranch(() => (visible.value ? popup.value : undefined))
    const popupTarget = usePopupContainer(() => props.popupContainer)
    const positionContainer = computed(() => (props.popupContainer === false ? false : popupTarget.value))
    const isMovingBlur = usePopupMoveFocus(popupTarget, () => props.popupContainer === false, popup, visible)
    const renderState = useTriggerRender(visible, () => props.unmountOnClose, emit)

    useVisualSurface(
      () => (renderState.displayed.value ? popup.value : undefined),
      () => platform.zIndex.value,
    )
    const positioner = useTriggerPositioner(props, {
      direction: dir,
      container: positionContainer,
      reference,
      popup,
      visible,
      point,
      globalUpdateAtScroll: platform.globalUpdateAtScroll,
      globalScrollToClose: platform.globalScrollToClose,
      requestClose: () => request(false),
      referenceResize: () => emit('resize'),
    })
    const interaction = useTriggerInteraction(props, {
      visible,
      reference,
      popup,
      popupTarget: positionContainer,
      isMovingBlur,
      request,
      isTopLayer: platform.onStackTop,
      onPoint: (event) => {
        point.value = props.alignPoint ? { x: event.clientX, y: event.clientY } : undefined
        nextTick(positioner.update)
      },
      onOutside: (event) => emit('click-outside', event),
    })
    const popupAttrs = computed(() => ({
      ...Object.fromEntries(Object.entries(attrs).filter(([key]) => !isTriggerReferenceListener(key))),
      dir: dir.value,
    }))

    const TriggerPopup = useTriggerPopup(props, {
      n,
      visible,
      renderState,
      popupAttrs,
      positioner,
      zIndex: platform.zIndex,
      popup,
      interaction,
    })

    expose({
      open: interaction.open,
      close: interaction.close,
      resize: positioner.update,
      // Kept for existing instance callers. Dismissal is already enabled.
      allowClose() {},
      getReference,
      setReference,
      focusReference: interaction.focusReference,
      isTopLayer: platform.onStackTop,
    })

    return () => {
      const contentNodes = renderState.rendered.value ? (slots.content?.() ?? []) : []
      const hiddenByEmpty = props.hideEmpty && isEmptyContent(contentNodes)
      const explicit = slots.reference?.({ bindReference })
      const referenceNodes =
        explicit ??
        bindFirstReference(
          slots.default?.() ?? [],
          visible.value ? props.openedClass : undefined,
          props.reference == null && Object.keys(referenceAttrs.value).length ? bindReferenceAttrs : undefined,
        )
      nodes.value = explicit ? [] : referenceNodes

      return (
        <>
          {referenceNodes}
          <Teleport to={popupTarget.value} disabled={props.popupContainer === false}>
            {/* Keep the Teleport child boundary stable during Vue 3.2 hydration. */}
            <>
              <TriggerPopup content={contentNodes} hiddenByEmpty={hiddenByEmpty} />
            </>
          </Teleport>
        </>
      )
    }
  },
}

export default defineComponent({ ...options, props: triggerProps })

/** Internal variant used by overlays that contribute semantics to their anchor. */
export const SemanticTrigger = defineComponent({
  ...options,
  props: {
    ...triggerProps,
    referenceAttrs: [Object, Function] as PropType<SemanticAttrs>,
  },
  setup(props, context) {
    return options.setup(props, context)
  },
})
