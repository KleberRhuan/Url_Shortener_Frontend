import dayjs from 'dayjs'
import relativeTime from 'dayjs/plugin/relativeTime'
import 'dayjs/locale/pt-br'

dayjs.extend(relativeTime)
dayjs.locale('pt-br')

export const formatDate = (date: string | Date) => {
  return dayjs(date).format('DD/MM/YYYY HH:mm')
}

export { dayjs }