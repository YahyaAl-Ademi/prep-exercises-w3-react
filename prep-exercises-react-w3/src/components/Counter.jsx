import { useState } from "react";
import Count from "../components/Count";
import Button from "../components/Button";

export default function Counter() {
  const [count, setCount] = useState(0);

  const feedback = count > 10 ? "It's higher than 10!" : "Keep counting...";

  return (
    <div>
      <Count count={count} />
      <Button count={count} setCount={setCount} />
      <p>{feedback}</p>
    </div>
  );
}
