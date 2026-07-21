
export default function Dashboard(){
 return (
  <div className="p-8">
   <h1 className="text-3xl font-bold">PANGA Dashboard</h1>
   <div className="grid grid-cols-3 gap-4 mt-6">
    <div className="p-4 shadow rounded">Produits: 0</div>
    <div className="p-4 shadow rounded">Stock faible: 0</div>
    <div className="p-4 shadow rounded">Valeur stock: 0$</div>
   </div>
  </div>
 )
}
