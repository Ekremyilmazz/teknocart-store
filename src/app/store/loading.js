const Loading = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-3">
      <p className="text-2xl font-bold text-green-900">
        TEKNOCAR<span className="text-green-600">T</span>
      </p>
      <div className="flex items-center gap-2 text-green-600">
        <div className="w-5 h-5 border-2 border-green-600 border-t-transparent rounded-full animate-spin" />
        <span className="text-sm">Teknocart is loading...</span>
      </div>
    </div>
  );
};

export default Loading;