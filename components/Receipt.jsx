export default function Receipt({ sale }) {
  return (
    <div className="p-4 text-sm">
      <h2 className="font-bold text-center">SMARTMART</h2>
      <hr className="my-2" />

      {sale.items.map((i, idx) => (
        <div key={idx} className="flex justify-between">
          <span>{i.name} x{i.qty}</span>
          <span>KES {i.price * i.qty}</span>
        </div>
      ))}

      <hr className="my-2" />
      <div className="flex justify-between font-bold">
        <span>Total</span>
        <span>KES {sale.total}</span>
      </div>

      <p className="text-center mt-4">Thank you for shopping!</p>
    </div>
  );
}
