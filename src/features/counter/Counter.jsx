import { useSelector, useDispatch } from "react-redux";
import { increment, decrement } from "./counterSlice";

function Counter() {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <div className="flex flex-col items-center w-1/2 mx-auto border mt-4 p-4 gap-4 rounded ">
      <h1 className="font-semibold text-5xl">{count}</h1>
      <div className="flex flex-row gap-2">
        <button onClick={() => dispatch(decrement())} className="border px-4 rounded  cursor-pointer">-</button>
        <button onClick={() => dispatch(increment())} className="border px-4 rounded  cursor-pointer">+</button>
      </div>
      
    </div>
  );
}

export default Counter;