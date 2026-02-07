function Avatar({ label = 'F' }) {
  return (
    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-violet-700 text-sm font-semibold text-white">
      {label}
    </div>
  )
}

export default Avatar
