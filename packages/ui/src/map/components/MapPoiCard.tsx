import { defineComponent, ref, type PropType } from 'vue'
import { IconEdit } from '@maple-design/icons-vue'
import Dialog from '../../dialog/Dialog.vue'
import Loading from '../../loading/Loading.vue'
import Textarea from '../../textarea/Textarea.vue'
import { createNamespace } from '../../utils/components'
import { popupContainerProp } from '../../utils/popup-container'

const { name } = createNamespace('map-poi-card')

export default defineComponent({
  name,
  props: {
    n: { type: Function as PropType<(suffix?: string) => string>, required: true },
    classes: { type: Function as PropType<(...args: any[]) => any>, required: true },
    hasSelection: { type: Boolean, default: false },
    isGeocoding: { type: Boolean, default: false },
    showName: { type: Boolean, default: true },
    showEditDialog: { type: Boolean, default: false },
    poiName: { type: String, default: '' },
    poiAddress: { type: String, default: '' },
    displayAddress: { type: String, default: '' },
    canEditAddress: { type: Boolean, default: false },
    editLabel: { type: String, required: true },
    popupContainer: popupContainerProp,
    onCommitAddress: { type: Function as PropType<(address: string) => void>, required: true },
  },
  setup(props) {
    const editDialogOpen = ref(false)
    let editingAddress = ''

    return () => {
      const { n, classes } = props
      return (
        <>
          <div class={classes(n('poi'), [!props.hasSelection && !props.isGeocoding, n('poi--empty')])}>
            {props.isGeocoding ? (
              <Loading size={16} />
            ) : (
              <>
                {props.showName && props.poiName ? <div class={n('poi-name')}>{props.poiName}</div> : null}
                {props.displayAddress || props.canEditAddress ? (
                  <div class={n('poi-address')}>
                    {props.displayAddress ? <span>{props.displayAddress}</span> : null}
                    {props.canEditAddress ? (
                      <button
                        type="button"
                        class={n('poi-edit-button')}
                        aria-label={props.editLabel}
                        onClick={() => {
                          editingAddress = props.poiAddress
                          editDialogOpen.value = true
                        }}
                      >
                        <IconEdit aria-hidden="true" />
                      </button>
                    ) : null}
                  </div>
                ) : null}
              </>
            )}
          </div>

          {props.showEditDialog ? (
            <Dialog
              open={editDialogOpen.value}
              title={props.editLabel}
              popupContainer={props.popupContainer}
              unmountOnClose
              onUpdate:open={(next: boolean) => {
                if (next) {
                  editingAddress = props.poiAddress
                }
                editDialogOpen.value = next
              }}
              onConfirm={() => {
                props.onCommitAddress(editingAddress.trim())
                editDialogOpen.value = false
              }}
            >
              <Textarea
                class={n('address-editor')}
                defaultValue={props.poiAddress}
                onInput={(val: string) => {
                  editingAddress = val ?? ''
                }}
                autoSize
              />
            </Dialog>
          ) : null}
        </>
      )
    }
  },
})
