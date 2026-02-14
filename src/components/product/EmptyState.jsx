function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  className = "",
}) {
  return (
    <div
      className={`flex flex-col items-center justify-center py-12 px-4 text-center ${className}`}
    >
      {Icon && <Icon className="text-6xl text-gray-300 mb-6" />}

      {title && (
        <h2 className="text-2xl font-bold text-gray-900 mb-4">{title}</h2>
      )}

      {description && (
        <p className="text-gray-600 mb-8 max-w-md">{description}</p>
      )}

      {action && action}
    </div>
  );
}

export default EmptyState;
