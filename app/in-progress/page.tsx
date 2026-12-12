export const metadata = {
  title: "In progress | Daniel Dzurevych",
  description: "Explore Daniel Dzurevych’s interactive résumé.",
}

export default function InProgressPage() {
  return (
    <iframe
      title="Daniel Dzurevych’s interactive résumé"
      src="/in-progress/index.html"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 100,
        display: "block",
        width: "100vw",
        height: "100dvh",
        border: 0,
      }}
    />
  )
}
