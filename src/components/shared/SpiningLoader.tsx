export default function SpiningLoading() {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-white/20 z-50">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
    </div>
  );
}
