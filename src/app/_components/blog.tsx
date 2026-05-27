import Link from 'next/link'

export function BackButton() {
  return (
    <div className="mb-8">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-700 bg-white px-4 py-2 rounded-full shadow-sm transition-colors text-sm font-medium"
      >
        ← トップに戻る
      </Link>
    </div>
  )
}

export function SectionCard({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
      <h2 className="text-xl font-bold text-gray-800 mb-4 pb-2 border-b-2 border-gray-100">
        {title}
      </h2>
      {children}
    </div>
  )
}

export function PhotoSlot({ caption = '写真の説明' }: { caption?: string }) {
  return (
    <div className="flex flex-col items-center gap-2 flex-shrink-0">
      <div className="w-32 h-44 bg-gray-50 rounded-xl border-2 border-dashed border-gray-300 flex flex-col items-center justify-center gap-1">
        <span className="text-2xl">📷</span>
        <span className="text-gray-400 text-xs">写真</span>
      </div>
      <p className="text-xs text-gray-400 italic w-32 text-center leading-4">{caption}</p>
    </div>
  )
}

export function PhotoRow({ captions }: { captions: string[] }) {
  return (
    <div className="flex gap-4 flex-wrap justify-center md:justify-start">
      {captions.map((caption, i) => (
        <PhotoSlot key={i} caption={caption} />
      ))}
    </div>
  )
}

export function PhotoGrid({ captions }: { captions: string[] }) {
  return (
    <div className="grid grid-cols-3 gap-4">
      {captions.map((caption, i) => (
        <PhotoSlot key={i} caption={caption} />
      ))}
    </div>
  )
}
