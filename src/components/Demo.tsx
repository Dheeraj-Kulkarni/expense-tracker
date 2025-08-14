import { useEffect, useReducer, useState } from "react";

interface Props {
  name: string;
  demoEvent: (name: string) => void;
  children?: React.ReactNode;
}

interface State {
  age?: number;
  count?: number;
}

interface Action {
  type: string;
  payload?: any;
}

export default function Demo(props: Props) {
  const myReducer = (state: State, action: Action): State => {
    if (action.type === "incremented_age") {
      return {
        ...state,
        age: (state.age ?? 0) + 1,
      };
    }
    if (action.type === "increment_count") {
      return {
        ...state,
        count: (state.count ?? 0) + (action.payload ?? 1),
      };
    }
    throw Error("Unknown action.");
  };

//   let [count, setCount] = useState(0);
  const [state, dispacth] = useReducer(myReducer, { age: 0, count: 0 });

  return (
    <>
      <div>
        Hi, {props.name}! This is a demo component.
        <button onClick={() => props.demoEvent(props.name)}>Click me</button>
        <button
          onClick={() => {
            console.log("Increment --");
            dispacth({type: "increment_count", payload: 10});
          }}
        >
          Increase Count {state.count}
        </button>
        <button
          onClick={() => {
            console.log("Increment --");
            dispacth({ type: "incremented_age"});
          }}
        >
          Increase Age {state.age}
        </button>
      </div>
      <div>{props.children}</div>
    </>
  );
}
