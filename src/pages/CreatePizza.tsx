import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingCart, Check, Sparkles, Award, Info } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { PizzaCanvas } from '../components/PizzaCanvas';
import { useAuth } from '../contexts/AuthContext';
import { getAvailableIngredients, Ingredient } from '../services/firestoreService';

export const CreatePizza = () => {
  const navigate = useNavigate();
  const { userData } = useAuth();
  const [ingredients, setIngredients] = useState<Ingredient[]>([]);
  const [selectedDough, setSelectedDough] = useState<Ingredient | null>(null);
  const [selectedSauce, setSelectedSauce] = useState<Ingredient | null>(null);
  const [selectedCheese, setSelectedCheese] = useState<Ingredient | null>(null);
  const [selectedToppings, setSelectedToppings] = useState<Ingredient[]>([]);
  const [selectedExtras, setSelectedExtras] = useState<Ingredient[]>([]);
  const [pizzaName, setPizzaName] = useState('');
  const [showSuccessAnimation, setShowSuccessAnimation] = useState(false);

  useEffect(() => {
    loadIngredients();
  }, []);

  const loadIngredients = async () => {
    const data = await getAvailableIngredients();
    setIngredients(data);
  };

  const getDoughOptions = () => ingredients.filter(i => i.type === 'dough');
  const getSauceOptions = () => ingredients.filter(i => i.type === 'sauce');
  const getCheeseOptions = () => ingredients.filter(i => i.type === 'cheese');
  const getToppingOptions = () => ingredients.filter(i => i.type === 'topping');
  const getExtraOptions = () => ingredients.filter(i => i.type === 'extra');

  const toggleTopping = (topping: Ingredient) => {
    if (selectedToppings.find(t => t.id === topping.id)) {
      setSelectedToppings(selectedToppings.filter(t => t.id !== topping.id));
    } else {
      if (selectedToppings.length >= 10) {
        alert('Maximum 10 toppings allowed!');
        return;
      }
      setSelectedToppings([...selectedToppings, topping]);
      triggerSuccessAnimation();
    }
  };

  const toggleExtra = (extra: Ingredient) => {
    if (selectedExtras.find(e => e.id === extra.id)) {
      setSelectedExtras(selectedExtras.filter(e => e.id !== extra.id));
    } else {
      setSelectedExtras([...selectedExtras, extra]);
      triggerSuccessAnimation();
    }
  };

  const triggerSuccessAnimation = () => {
    setShowSuccessAnimation(true);
    setTimeout(() => setShowSuccessAnimation(false), 1000);
  };

  const calculateTotal = () => {
    let total = 0;
    if (selectedDough) total += selectedDough.price;
    if (selectedSauce) total += selectedSauce.price;
    if (selectedCheese) total += selectedCheese.price;
    selectedToppings.forEach(t => total += t.price);
    selectedExtras.forEach(e => total += e.price);
    return total;
  };

  const getProgressPercentage = () => {
    let progress = 0;
    if (pizzaName) progress += 20;
    if (selectedDough) progress += 20;
    if (selectedSauce) progress += 20;
    if (selectedCheese) progress += 20;
    if (selectedToppings.length > 0) progress += 10;
    if (selectedExtras.length > 0) progress += 10;
    return progress;
  };

  const handleAddToCart = () => {
    const pizza = {
      userId: userData?.uid || '',
      userName: userData?.name || '',
      name: pizzaName || 'Custom Pizza',
      dough: selectedDough!,
      sauce: selectedSauce!,
      cheese: selectedCheese!,
      toppings: selectedToppings,
      extras: selectedExtras,
      totalPrice: calculateTotal(),
      createdAt: new Date()
    };

    localStorage.setItem('cart', JSON.stringify([pizza]));
    navigate('/checkout');
  };

  const canAddToCart = selectedDough && selectedSauce && selectedCheese && pizzaName;
  const progress = getProgressPercentage();

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-amber-50 via-red-50 to-yellow-50">
      <Navbar />

      {showSuccessAnimation && (
        <div className="fixed top-24 right-8 z-50 animate-bounce">
          <div className="bg-green-500 text-white px-6 py-3 rounded-full shadow-lg flex items-center space-x-2">
            <Check className="w-5 h-5" />
            <span className="font-bold">Added!</span>
          </div>
        </div>
      )}

      <div className="container mx-auto px-4 py-8 flex-1">
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-red-800 mb-4 flex items-center justify-center space-x-3">
            <Sparkles className="w-10 h-10 text-amber-500" />
            <span>Create Your Pizza</span>
            <Sparkles className="w-10 h-10 text-amber-500" />
          </h1>
          <p className="text-gray-600 text-lg">Build your masterpiece step by step!</p>
        </div>

        <div className="max-w-6xl mx-auto mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-semibold text-gray-700">Pizza Progress</span>
              <span className="text-sm font-bold text-red-600">{progress}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
              <div
                className="bg-gradient-to-r from-red-600 to-amber-500 h-full rounded-full transition-all duration-500 flex items-center justify-end pr-2"
                style={{ width: `${progress}%` }}
              >
                {progress >= 50 && <Award className="w-4 h-4 text-white" />}
              </div>
            </div>
            <div className="flex items-center space-x-2 mt-2 text-xs text-gray-600">
              <Info className="w-4 h-4" />
              <span>Complete all required steps to order your pizza!</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-red-600">
              <label className="block text-xl font-bold text-red-800 mb-4 flex items-center space-x-2">
                <span className="bg-red-600 text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">1</span>
                <span>Name Your Creation</span>
                {pizzaName && <Check className="w-6 h-6 text-green-500" />}
              </label>
              <input
                type="text"
                value={pizzaName}
                onChange={(e) => setPizzaName(e.target.value)}
                placeholder="e.g., Super Deluxe, Veggie Paradise..."
                className="w-full px-4 py-3 border-2 border-red-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent text-lg"
              />
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-amber-600">
              <h3 className="text-xl font-bold text-red-800 mb-4 flex items-center space-x-2">
                <span className="bg-amber-600 text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">2</span>
                <span>Choose Your Dough</span>
                {selectedDough && <Check className="w-6 h-6 text-green-500" />}
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {getDoughOptions().map(dough => (
                  <button
                    key={dough.id}
                    onClick={() => setSelectedDough(dough)}
                    className={`p-4 rounded-xl border-2 transition-all hover:shadow-lg ${
                      selectedDough?.id === dough.id
                        ? 'border-amber-600 bg-amber-50 scale-105 shadow-lg ring-2 ring-amber-300'
                        : 'border-gray-300 hover:border-amber-400'
                    }`}
                  >
                    <div className="text-5xl mb-2 transform hover:scale-110 transition-transform">{dough.image}</div>
                    <p className="font-semibold text-sm mb-1">{dough.name}</p>
                    <p className="text-amber-600 font-bold text-sm">Rp {dough.price.toLocaleString()}</p>
                    {selectedDough?.id === dough.id && (
                      <div className="mt-2 bg-green-500 text-white text-xs py-1 rounded-full">Selected ✓</div>
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-red-500">
              <h3 className="text-xl font-bold text-red-800 mb-4 flex items-center space-x-2">
                <span className="bg-red-500 text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">3</span>
                <span>Choose Your Sauce</span>
                {selectedSauce && <Check className="w-6 h-6 text-green-500" />}
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {getSauceOptions().map(sauce => (
                  <button
                    key={sauce.id}
                    onClick={() => setSelectedSauce(sauce)}
                    className={`p-4 rounded-xl border-2 transition-all hover:shadow-lg ${
                      selectedSauce?.id === sauce.id
                        ? 'border-red-600 bg-red-50 scale-105 shadow-lg ring-2 ring-red-300'
                        : 'border-gray-300 hover:border-red-400'
                    }`}
                  >
                    <div className="text-5xl mb-2 transform hover:scale-110 transition-transform">{sauce.image}</div>
                    <p className="font-semibold text-sm mb-1">{sauce.name}</p>
                    <p className="text-amber-600 font-bold text-sm">Rp {sauce.price.toLocaleString()}</p>
                    {selectedSauce?.id === sauce.id && (
                      <div className="mt-2 bg-green-500 text-white text-xs py-1 rounded-full">Selected ✓</div>
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-yellow-500">
              <h3 className="text-xl font-bold text-red-800 mb-4 flex items-center space-x-2">
                <span className="bg-yellow-500 text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">4</span>
                <span>Choose Your Cheese</span>
                {selectedCheese && <Check className="w-6 h-6 text-green-500" />}
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {getCheeseOptions().map(cheese => (
                  <button
                    key={cheese.id}
                    onClick={() => setSelectedCheese(cheese)}
                    className={`p-4 rounded-xl border-2 transition-all hover:shadow-lg ${
                      selectedCheese?.id === cheese.id
                        ? 'border-yellow-600 bg-yellow-50 scale-105 shadow-lg ring-2 ring-yellow-300'
                        : 'border-gray-300 hover:border-yellow-400'
                    }`}
                  >
                    <div className="text-5xl mb-2 transform hover:scale-110 transition-transform">{cheese.image}</div>
                    <p className="font-semibold text-sm mb-1">{cheese.name}</p>
                    <p className="text-amber-600 font-bold text-sm">Rp {cheese.price.toLocaleString()}</p>
                    {selectedCheese?.id === cheese.id && (
                      <div className="mt-2 bg-green-500 text-white text-xs py-1 rounded-full">Selected ✓</div>
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-green-500">
              <h3 className="text-xl font-bold text-red-800 mb-4 flex items-center space-x-2">
                <span className="bg-green-500 text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">5</span>
                <span>Add Toppings</span>
                <span className="text-sm text-gray-500">({selectedToppings.length}/10)</span>
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {getToppingOptions().map(topping => (
                  <button
                    key={topping.id}
                    onClick={() => toggleTopping(topping)}
                    className={`p-3 rounded-xl border-2 transition-all relative hover:shadow-lg ${
                      selectedToppings.find(t => t.id === topping.id)
                        ? 'border-green-600 bg-green-50 scale-105 shadow-lg'
                        : 'border-gray-300 hover:border-green-400'
                    }`}
                  >
                    {selectedToppings.find(t => t.id === topping.id) && (
                      <div className="absolute -top-2 -right-2 bg-green-600 text-white rounded-full p-1 shadow-lg animate-bounce">
                        <Check className="w-4 h-4" />
                      </div>
                    )}
                    <div className="text-4xl mb-2 transform hover:scale-110 transition-transform">{topping.image}</div>
                    <p className="font-semibold text-xs mb-1">{topping.name}</p>
                    <p className="text-amber-600 font-bold text-xs">+Rp {topping.price.toLocaleString()}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-purple-500">
              <h3 className="text-xl font-bold text-red-800 mb-4 flex items-center space-x-2">
                <span className="bg-purple-500 text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">6</span>
                <span>Add Extras</span>
                <span className="text-sm text-gray-500">(Optional)</span>
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {getExtraOptions().map(extra => (
                  <button
                    key={extra.id}
                    onClick={() => toggleExtra(extra)}
                    className={`p-3 rounded-xl border-2 transition-all relative hover:shadow-lg ${
                      selectedExtras.find(e => e.id === extra.id)
                        ? 'border-purple-600 bg-purple-50 scale-105 shadow-lg'
                        : 'border-gray-300 hover:border-purple-400'
                    }`}
                  >
                    {selectedExtras.find(e => e.id === extra.id) && (
                      <div className="absolute -top-2 -right-2 bg-purple-600 text-white rounded-full p-1 shadow-lg animate-bounce">
                        <Check className="w-4 h-4" />
                      </div>
                    )}
                    <div className="text-4xl mb-2 transform hover:scale-110 transition-transform">{extra.image}</div>
                    <p className="font-semibold text-xs mb-1">{extra.name}</p>
                    <p className="text-amber-600 font-bold text-xs">+Rp {extra.price.toLocaleString()}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-20 space-y-6">
              <div className="bg-gradient-to-br from-red-600 to-amber-600 text-white rounded-xl shadow-2xl p-6">
                <h3 className="text-2xl font-bold text-center mb-4 flex items-center justify-center space-x-2">
                  <Award className="w-6 h-6" />
                  <span>Your Masterpiece</span>
                </h3>

                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 mb-4">
                  <PizzaCanvas
                    dough={selectedDough}
                    sauce={selectedSauce}
                    cheese={selectedCheese}
                    toppings={selectedToppings}
                    extras={selectedExtras}
                  />
                </div>

                {pizzaName && (
                  <h4 className="text-center font-bold text-xl mb-4 text-yellow-200">{pizzaName}</h4>
                )}
              </div>

              <div className="bg-white rounded-xl shadow-xl p-6">
                <h4 className="font-bold text-lg mb-4 text-red-800 border-b-2 border-red-200 pb-2">Order Summary</h4>
                <div className="space-y-2 text-sm max-h-60 overflow-y-auto">
                  {selectedDough && (
                    <div className="flex justify-between items-center py-2 border-b border-gray-100">
                      <span className="flex items-center space-x-2">
                        <span>{selectedDough.image}</span>
                        <span>{selectedDough.name}</span>
                      </span>
                      <span className="font-bold text-amber-600">Rp {selectedDough.price.toLocaleString()}</span>
                    </div>
                  )}
                  {selectedSauce && (
                    <div className="flex justify-between items-center py-2 border-b border-gray-100">
                      <span className="flex items-center space-x-2">
                        <span>{selectedSauce.image}</span>
                        <span>{selectedSauce.name}</span>
                      </span>
                      <span className="font-bold text-amber-600">Rp {selectedSauce.price.toLocaleString()}</span>
                    </div>
                  )}
                  {selectedCheese && (
                    <div className="flex justify-between items-center py-2 border-b border-gray-100">
                      <span className="flex items-center space-x-2">
                        <span>{selectedCheese.image}</span>
                        <span>{selectedCheese.name}</span>
                      </span>
                      <span className="font-bold text-amber-600">Rp {selectedCheese.price.toLocaleString()}</span>
                    </div>
                  )}
                  {selectedToppings.map(t => (
                    <div key={t.id} className="flex justify-between items-center py-2 border-b border-gray-100">
                      <span className="flex items-center space-x-2">
                        <span>{t.image}</span>
                        <span>{t.name}</span>
                      </span>
                      <span className="font-bold text-green-600">+Rp {t.price.toLocaleString()}</span>
                    </div>
                  ))}
                  {selectedExtras.map(e => (
                    <div key={e.id} className="flex justify-between items-center py-2 border-b border-gray-100">
                      <span className="flex items-center space-x-2">
                        <span>{e.image}</span>
                        <span>{e.name}</span>
                      </span>
                      <span className="font-bold text-purple-600">+Rp {e.price.toLocaleString()}</span>
                    </div>
                  ))}
                </div>

                <div className="border-t-2 border-gray-300 pt-4 mt-4">
                  <div className="flex justify-between text-2xl font-bold text-red-800 mb-6">
                    <span>Total</span>
                    <span>Rp {calculateTotal().toLocaleString()}</span>
                  </div>

                  <button
                    onClick={handleAddToCart}
                    disabled={!canAddToCart}
                    className="w-full bg-gradient-to-r from-red-700 to-amber-600 text-white py-4 rounded-xl font-bold hover:from-red-800 hover:to-amber-700 transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center space-x-2 shadow-lg"
                  >
                    <ShoppingCart className="w-5 h-5" />
                    <span>{canAddToCart ? 'Proceed to Checkout' : 'Complete Required Steps'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};
