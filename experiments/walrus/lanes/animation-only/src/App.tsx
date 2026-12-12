import { ShimmerButton } from "@/components/velora/shimmer-button"
import "@/components/velora/shimmer-button.css"

export default function App() {
  return (
    <main className="grid min-h-svh place-items-center bg-white">
      <ShimmerButton
        type="button"
        className="h-auto rounded-md bg-neutral-900 px-4 py-2 font-normal text-base text-white shadow-none hover:shadow-none"
      >
        Сохранить
      </ShimmerButton>
    </main>
  )
}
