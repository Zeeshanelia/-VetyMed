export default function Card({ title, image }) {
  return (
    <div className="border rounded-lg overflow-hidden shadow bg-white">
      <img src={image} className="h-40 w-full object-cover" />
      <div className="p-3 font-semibold">{title}</div>
    </div>
  );
}