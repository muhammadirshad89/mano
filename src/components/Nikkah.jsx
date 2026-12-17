import EventSection from './EventSection'
import { NIKKAH, TIMEZONE } from '../config'
import { longDate } from '../lib/time'

const TARGET = new Date(NIKKAH)

/** The 18 December 2026 special milestone. The real Nikkah ceremony has its own section. */
export default function Nikkah() {
  const dateText = longDate(TARGET, TIMEZONE)
  return (
    <EventSection
      id="milestone"
      theme="milestone"
      mode="day"
      target={TARGET}
      heading="Our Original Nikkah Milestone"
      mainText={dateText}
      message="The Day Two Souls Become One"
      subline={`${dateText} – Our Forever Begins.`}
      todayText="Today, Forever Begins! ❤️"
      afterText="A milestone we will always treasure ❤️"
      afterSub={(n) => `${n} ${n === 1 ? 'day' : 'days'} since our special milestone on ${dateText}.`}
    />
  )
}
