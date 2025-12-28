export default function Loading() {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br from-gray-900 to-black">
      <div className="text-4xl font-bold text-white mb-4 animate-pulse">Tecnospire</div>
      <div className="w-16 h-16 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
      <div className="text-white mt-4 text-lg">Loading...</div>
    </div>
  );
}