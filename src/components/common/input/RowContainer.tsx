export default function RowContainer({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="flex flex-col sm:flex-row gap-4">{children}</div>;
}
