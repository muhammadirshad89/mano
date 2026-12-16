import EventSection from './EventSection'
import { NIKKAH_CEREMONY, TIMEZONE } from '../config'
import { longDate } from '../lib/time'

const TARGET = new Date(NIKKAH_CEREMONY)

export default function NikkahCeremony() {
  return (
    <EventSection
      id="nikkah"
      theme="nikkah"
      mode="day"
      target={TARGET}
      heading="Our Nikkah Ceremony"
      mainText={longDate(TARGET, TIMEZONE)}
      message="The day we officially promise to belong to each other, forever."
      todayText="Our Nikkah Day Is Here! ❤️"
      afterText="Alhamdulillah, We Are Officially Together Forever."
    />
  )
}
