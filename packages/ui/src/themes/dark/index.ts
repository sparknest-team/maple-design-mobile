import { StyleVars } from '../../theme-provider'
import actionSheet from './actionSheet'
import alert from './alert'
import avatar from './avatar'
import avatarGroup from './avatarGroup'
import backTop from './backTop'
import badge from './badge'
import breadcrumbItem from './breadcrumb-item'
import button from './button'
import card from './card'
import carousel from './carousel'
import cascader from './cascader'
import cell from './cell'
import checkbox from './checkbox'
import code from './code'
import collapse from './collapse'
import countdown from './countdown'
import datePicker from './datePicker'
import dialog from './dialog'
import divider from './divider'
import fab from './fab'
import field from './field'
import floatingPanel from './floatingPanel'
import formDetails from './formDetails'
import hoverOverlay from './hoverOverlay'
import icon from './icon'
import imagePreview from './imagePreview'
import indexBar from './indexBar'
import infiniteScroll from './infiniteScroll'
import input from './input'
import link from './link'
import list from './list'
import loading from './loading'
import loadingBar from './loadingBar'
import menu from './menu'
import menuOption from './menuOption'
import message from './message'
import option from './option'
import overlay from './overlay'
import pagination from './pagination'
import paper from './paper'
import picker from './picker'
import popover from './popover'
import popup from './popup'
import progress from './progress'
import pullRefresh from './pullRefresh'
import radio from './radio'
import rate from './rate'
import result from './result'
import ripple from './ripple'
import select from './select'
import signature from './signature'
import skeleton from './skeleton'
import slider from './slider'
import space from './space'
import statistic from './statistic'
import switchThemes from './switch'
import tabBar from './tab-bar'
import tabBarItem from './tab-bar-item'
import table from './table'
import tabs from './tabs'
import tag from './tag'
import textarea from './textarea'
import timePicker from './timePicker'
import tooltip from './tooltip'
import upload from './upload'
import watermark from './watermark'

export default {
  '--mp-color-scheme': 'dark',
  '--mp-field-color-focus': 'var(--mp-sys-color-action-primary)',
  '--mp-field-error-color': 'var(--mp-sys-color-content-danger)',
  '--mp-field-variant-outline-border-color-focus': 'var(--mp-sys-color-action-primary)',
  '--mp-brand-1': '#00424d',
  '--mp-brand-2': '#045e69',
  '--mp-brand-3': '#0b7d85',
  '--mp-brand-4': '#139da2',
  '--mp-brand-5': '#1ebebe',
  '--mp-brand-6': '#29cbc5',
  '--mp-brand-7': '#52d8cf',
  '--mp-brand-8': '#80e5db',
  '--mp-brand-9': '#b3f2e9',
  '--mp-brand-10': '#ebfffb',
  '--mp-primary-1': '#00424d',
  '--mp-primary-2': '#045e69',
  '--mp-primary-3': '#0b7d85',
  '--mp-primary-4': '#139da2',
  '--mp-primary-5': '#1ebebe',
  '--mp-primary-6': '#29cbc5',
  '--mp-primary-7': '#52d8cf',
  '--mp-primary-8': '#80e5db',
  '--mp-primary-9': '#b3f2e9',
  '--mp-primary-10': '#ebfffb',
  '--mp-font-size-xs': '10px',
  '--mp-font-size-sm': '12px',
  '--mp-font-size-md': '14px',
  '--mp-font-size-lg': '16px',
  '--mp-icon-size-xs': '16px',
  '--mp-icon-size-sm': '18px',
  '--mp-icon-size-md': '20px',
  '--mp-icon-size-lg': '22px',
  '--mp-sys-color-surface-page': 'var(--mp-sys-color-surface-page)',
  '--mp-sys-color-content-primary': 'var(--mp-sys-color-content-primary)',
  '--mp-sys-color-action-primary': 'var(--mp-primary-6)',
  '--mp-sys-color-status-info': 'var(--mp-info-6)',
  '--mp-sys-color-status-success': 'var(--mp-success-6)',
  '--mp-sys-color-status-warning': 'var(--mp-warning-6)',
  '--mp-sys-color-status-danger': 'var(--mp-danger-6)',
  '--mp-sys-color-surface-disabled': 'var(--mp-sys-color-fill-subtle)',
  '--mp-sys-color-content-disabled': 'var(--mp-sys-color-content-decorative)',
  '--mp-opacity-disabled': '0.5',
  '--mp-opacity-hover': '0.04',
  '--mp-opacity-focus': '0.12',
  '--mp-cubic-bezier': 'cubic-bezier(0.25, 0.8, 0.5, 1)',
  '--mp-shadow-key-umbra-opacity': 'rgba(0, 0, 0, 0.2)',
  '--mp-shadow-key-penumbra-opacity': 'rgba(0, 0, 0, 0.14)',
  '--mp-shadow-key-ambient-opacity': 'rgba(0, 0, 0, 0.12)',
  ...button,
  ...alert,
  ...cell,
  ...card,
  ...cascader,
  ...timePicker,
  ...datePicker,
  ...skeleton,
  ...tabs,
  ...popup,
  ...dialog,
  ...actionSheet,
  ...badge,
  ...upload,
  ...collapse,
  ...pullRefresh,
  ...switchThemes,
  ...pagination,
  ...table,
  ...tag,
  ...textarea,
  ...field,
  ...radio,
  ...checkbox,
  ...divider,
  ...menu,
  ...menuOption,
  ...picker,
  ...tabBarItem,
  ...popover,
  ...result,
  ...breadcrumbItem,
  ...avatar,
  ...link,
  ...progress,
  ...option,
  ...watermark,
  ...avatarGroup,
  ...backTop,
  ...tabBar,
  ...countdown,
  ...fab,
  ...floatingPanel,
  ...formDetails,
  ...hoverOverlay,
  ...icon,
  ...imagePreview,
  ...indexBar,
  ...infiniteScroll,
  ...input,
  ...list,
  ...loading,
  ...loadingBar,
  ...overlay,
  ...paper,
  ...rate,
  ...ripple,
  ...slider,
  ...message,
  ...space,
  ...statistic,
  ...carousel,
  ...tooltip,
  ...select,
  ...code,
  ...signature,
} as StyleVars
