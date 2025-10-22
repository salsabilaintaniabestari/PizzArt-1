import { Ingredient } from '../services/firestoreService';

interface PizzaCanvasProps {
  dough: Ingredient | null;
  sauce: Ingredient | null;
  cheese: Ingredient | null;
  toppings: Ingredient[];
  extras: Ingredient[];
}

export const PizzaCanvas = ({ dough, sauce, cheese, toppings, extras }: PizzaCanvasProps) => {
  return (
    <div className="relative w-full aspect-square max-w-md mx-auto">
      <div className="absolute inset-0 bg-gradient-to-br from-amber-100 to-amber-200 rounded-full shadow-2xl">
        {dough && (
          <div className="absolute inset-4 bg-gradient-to-br from-amber-200 to-yellow-300 rounded-full flex items-center justify-center text-6xl">
            {dough.image}
          </div>
        )}

        {sauce && dough && (
          <div className="absolute inset-8 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center text-5xl opacity-90">
            {sauce.image}
          </div>
        )}

        {cheese && sauce && dough && (
          <div className="absolute inset-10 bg-gradient-to-br from-yellow-200 to-yellow-300 rounded-full flex items-center justify-center text-4xl opacity-80">
            {cheese.image}
          </div>
        )}

        {toppings.length > 0 && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="grid grid-cols-3 gap-4 p-12">
              {toppings.map((topping, idx) => (
                <div key={idx} className="text-5xl animate-bounce" style={{ animationDelay: `${idx * 0.1}s` }}>
                  {topping.image}
                </div>
              ))}
            </div>
          </div>
        )}

        {extras.length > 0 && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex space-x-2">
              {extras.map((extra, idx) => (
                <div key={idx} className="text-4xl">
                  {extra.image}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-amber-800 w-3/4 h-8 rounded-full blur-xl opacity-50"></div>
    </div>
  );
};
