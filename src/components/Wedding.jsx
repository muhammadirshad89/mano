import EventSection from './EventSection'
import { WEDDING_MONTH } from '../config'

const TARGET = new Date(WEDDING_MONTH)

// The exact wedding day is not final: we only count down to the start of the month.
export default function Wedding() {
  return (
    <EventSection
      id="wedding"
      theme="wedding"
      mode="month"
      grand
      target={TARGET}
      heading="Our Wedding Celebration 💍"
      mainText="August 2027"
      message="From two hearts to one beautiful family. Our forever journey deserves a celebration."
      subline="August 2027 – The Beginning of Our Forever."
      countdownLabel="Countdown to Our Wedding Month"
      todayText="Our Wedding Month Has Arrived! ❤️"
    />
  )
}
