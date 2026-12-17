// Static gradients + three slowly drifting radial glows. Radial gradients (not blurred divs) keep this
// layer cheap: only `transform` animates, so the browser can run it on the GPU.
export default function Backdrop() {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-[linear-gradient(160deg,#2a0512_0%,#5a0a2a_38%,#8f1346_72%,#b82462_100%)]" />
      <div className="absolute -left-48 top-[2%] h-[40rem] w-[40rem] animate-drift bg-[radial-gradient(circle,rgba(244,63,94,.3),transparent_65%)] will-change-transform" />
      <div className="absolute -right-56 top-[40%] h-[44rem] w-[44rem] animate-drift bg-[radial-gradient(circle,rgba(244,114,182,.26),transparent_65%)] will-change-transform [animation-delay:-8s]" />
      <div className="absolute -bottom-64 left-[15%] h-[40rem] w-[40rem] animate-drift bg-[radial-gradient(circle,rgba(239,68,68,.24),transparent_65%)] will-change-transform [animation-delay:-14s]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(20,0,10,0.45)_100%)]" />
    </div>
  )
}
