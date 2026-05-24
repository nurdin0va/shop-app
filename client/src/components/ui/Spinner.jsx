export default function Spinner() {
  return (
    <div role="status" aria-label="Loading" className="flex items-center justify-center py-20">
      <div aria-hidden="true" className="w-8 h-8 border-4 border-gray-200 border-t-black rounded-full animate-spin" />
    </div>
  )
}
