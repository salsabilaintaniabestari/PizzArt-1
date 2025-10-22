import { useState, useEffect } from 'react';
import { Package, AlertTriangle, CheckCircle, Edit2 } from 'lucide-react';
import { Navbar } from '../../components/Navbar';
import { Footer } from '../../components/Footer';
import {
  getIngredients,
  updateIngredientAvailability,
  updateIngredientStock,
  Ingredient
} from '../../services/firestoreService';

export const AdminLogistics = () => {
  const [ingredients, setIngredients] = useState<Ingredient[]>([]);
  const [editingStock, setEditingStock] = useState<{ [key: string]: number }>({});

  useEffect(() => {
    loadIngredients();
  }, []);

  const loadIngredients = async () => {
    const data = await getIngredients();
    setIngredients(data);
  };

  const handleToggleAvailability = async (ingredientId: string, available: boolean) => {
    await updateIngredientAvailability(ingredientId, available);
    loadIngredients();
  };

  const handleUpdateStock = async (ingredientId: string) => {
    const newStock = editingStock[ingredientId];
    if (newStock !== undefined) {
      await updateIngredientStock(ingredientId, newStock);
      setEditingStock({ ...editingStock, [ingredientId]: undefined });
      loadIngredients();
    }
  };

  const getStockColor = (stock: number) => {
    if (stock === 0) return 'text-red-600';
    if (stock < 10) return 'text-amber-600';
    return 'text-green-600';
  };

  const getStockIcon = (stock: number) => {
    if (stock === 0) return <AlertTriangle className="w-5 h-5 text-red-600" />;
    if (stock < 10) return <AlertTriangle className="w-5 h-5 text-amber-600" />;
    return <CheckCircle className="w-5 h-5 text-green-600" />;
  };

  const groupedIngredients = {
    dough: ingredients.filter(i => i.type === 'dough'),
    sauce: ingredients.filter(i => i.type === 'sauce'),
    cheese: ingredients.filter(i => i.type === 'cheese'),
    topping: ingredients.filter(i => i.type === 'topping'),
    extra: ingredients.filter(i => i.type === 'extra')
  };

  const typeLabels = {
    dough: 'Dough',
    sauce: 'Sauce',
    cheese: 'Cheese',
    topping: 'Toppings',
    extra: 'Extras'
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-amber-50 via-red-50 to-yellow-50">
      <Navbar />

      <div className="container mx-auto px-4 py-8 flex-1">
        <h1 className="text-5xl font-bold text-red-800 mb-8">Inventory Management</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gradient-to-br from-green-500 to-green-700 text-white rounded-xl p-6 shadow-lg">
            <CheckCircle className="w-12 h-12 mb-4" />
            <p className="text-3xl font-bold mb-1">
              {ingredients.filter(i => i.stock >= 10).length}
            </p>
            <p className="text-green-100">Items in Stock</p>
          </div>

          <div className="bg-gradient-to-br from-amber-500 to-amber-700 text-white rounded-xl p-6 shadow-lg">
            <AlertTriangle className="w-12 h-12 mb-4" />
            <p className="text-3xl font-bold mb-1">
              {ingredients.filter(i => i.stock > 0 && i.stock < 10).length}
            </p>
            <p className="text-amber-100">Low Stock</p>
          </div>

          <div className="bg-gradient-to-br from-red-500 to-red-700 text-white rounded-xl p-6 shadow-lg">
            <AlertTriangle className="w-12 h-12 mb-4" />
            <p className="text-3xl font-bold mb-1">
              {ingredients.filter(i => i.stock === 0).length}
            </p>
            <p className="text-red-100">Out of Stock</p>
          </div>
        </div>

        <div className="space-y-8">
          {Object.entries(groupedIngredients).map(([type, items]) => (
            <div key={type} className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-red-800 mb-4 flex items-center space-x-2">
                <Package className="w-6 h-6" />
                <span>{typeLabels[type as keyof typeof typeLabels]}</span>
              </h2>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b-2 border-gray-200">
                      <th className="text-left py-3 px-4">Item</th>
                      <th className="text-left py-3 px-4">Price</th>
                      <th className="text-left py-3 px-4">Stock</th>
                      <th className="text-left py-3 px-4">Status</th>
                      <th className="text-left py-3 px-4">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {items.map(item => (
                      <tr key={item.id} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-3 px-4">
                          <div className="flex items-center space-x-3">
                            <span className="text-3xl">{item.image}</span>
                            <span className="font-semibold">{item.name}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4 font-bold">Rp {item.price.toLocaleString()}</td>
                        <td className="py-3 px-4">
                          <div className="flex items-center space-x-2">
                            {getStockIcon(item.stock)}
                            {editingStock[item.id] !== undefined ? (
                              <div className="flex items-center space-x-2">
                                <input
                                  type="number"
                                  value={editingStock[item.id]}
                                  onChange={(e) =>
                                    setEditingStock({
                                      ...editingStock,
                                      [item.id]: parseInt(e.target.value) || 0
                                    })
                                  }
                                  className="w-20 px-2 py-1 border border-gray-300 rounded"
                                />
                                <button
                                  onClick={() => handleUpdateStock(item.id)}
                                  className="text-green-600 hover:text-green-700 font-semibold"
                                >
                                  Save
                                </button>
                                <button
                                  onClick={() =>
                                    setEditingStock({ ...editingStock, [item.id]: undefined })
                                  }
                                  className="text-gray-600 hover:text-gray-700 font-semibold"
                                >
                                  Cancel
                                </button>
                              </div>
                            ) : (
                              <div className="flex items-center space-x-2">
                                <span className={`font-bold ${getStockColor(item.stock)}`}>
                                  {item.stock} units
                                </span>
                                <button
                                  onClick={() =>
                                    setEditingStock({ ...editingStock, [item.id]: item.stock })
                                  }
                                  className="text-blue-600 hover:text-blue-700"
                                >
                                  <Edit2 className="w-4 h-4" />
                                </button>
                              </div>
                            )}
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <span
                            className={`px-3 py-1 rounded-full text-sm font-semibold ${
                              item.available
                                ? 'bg-green-100 text-green-800'
                                : 'bg-red-100 text-red-800'
                            }`}
                          >
                            {item.available ? 'Available' : 'Unavailable'}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <button
                            onClick={() => handleToggleAvailability(item.id, !item.available)}
                            className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                              item.available
                                ? 'bg-red-100 text-red-700 hover:bg-red-200'
                                : 'bg-green-100 text-green-700 hover:bg-green-200'
                            }`}
                          >
                            {item.available ? 'Disable' : 'Enable'}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
};
