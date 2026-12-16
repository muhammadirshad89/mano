export default function Backdrop() {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-[linear-gradient(160deg,#2a0512_0%,#5a0a2a_38%,#8f1346_72%,#b82462_100%)]" />
      <div className="absolute -left-24 top-[8%] h-[26rem] w-[26rem] animate-drift rounded-full bg-rose-500/25 blur-3xl" />
      <div className="absolute -right-24 top-[45%] h-[30rem] w-[30rem] animate-drift rounded-full bg-pink-400/20 blur-3xl [animation-delay:-8s]" />
      <div className="absolute bottom-[-8rem] left-[25%] h-[24rem] w-[24rem] animate-drift rounded-full bg-red-500/20 blur-3xl [animation-delay:-14s]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(20,0,10,0.45)_100%)]" />
    </div>
  )
}
