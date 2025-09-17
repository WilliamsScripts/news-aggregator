const LoadingSpinner = ({
  size = "size-6",
  color = "border-white",
}: {
  size?: string;
  color?: string;
}) => {
  return (
    <div className="flex items-center justify-center">
      <div className={`relative ${size}`}>
        <div
          className={`absolute inset-0 border-[3px] border-t-transparent ${color} rounded-full animate-spin`}
        />
        <div className="absolute inset-6 bg-white rounded-full" />
      </div>
    </div>
  );
};

export default LoadingSpinner;
