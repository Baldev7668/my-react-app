
import { useSelector, useDispatch } from "react-redux";

// Counter slice se actions import kar rahe hain
import {
  increment,
  decrement,
  incrementByAmount,
  reset
} from "./counterSlice";

function Counter() {
  // Redux Store se counter ki current value read kar rahe hain
  const count = useSelector((state) => state.counter.value);

  // Store mein actions dispatch karne ke liye useDispatch use kar rahe hain
  const dispatch = useDispatch();

  return (
    <div>
      {/* Counter ki current value screen par dikha rahe hain */}
      <h2>Counter: {count}</h2>

      {/* Click karne par increment action dispatch hoga */}
      <button onClick={() => dispatch(increment())}>
        Increase
      </button>

      {/* Click karne par decrement action dispatch hoga */}
      <button onClick={() => dispatch(decrement())}>
        Decrease
      </button>

      {/* Click karne par counter mein 5 add honge */}
      <button onClick={() => dispatch(incrementByAmount(5))}>
        Add 5
      </button>

      {/* Click karne par counter zero ho jayega */}
      <button onClick={() => dispatch(reset())}>
        Reset
      </button>
    </div>
  );
}

// Counter component ko doosri files mein use karne ke liye export kar rahe hain
export default Counter;
