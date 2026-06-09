export default function Card({ title, image }) {
  return (
    <div className="border rounded shadow p-3">
      <img src={image} className="h-40 w-full object-cover" />
      <h3 className="mt-2 font-semibold">{title}</h3>
    </div>
  );
}