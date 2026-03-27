import Listing from "./components/Listing";
import Cart from "./components/Cart";

const App = () => {
  return (
    <main className="p-6 flex flex-col items-center text-start gap-8">
      <Listing></Listing>
      <Cart></Cart>
    </main>
  );
};

export default App;
