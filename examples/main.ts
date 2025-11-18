import '../src/install';

import { renderer } from "@b9g/crank/dom";

import { tag } from '../src/tag';
import { button, fieldset, fragment, h1, input, label, p, span } from '../src/tags';

const App = tag(function *() {
  const counter = this.state(1);
  const enabled = this.state(false);

  this.effect(() => {
    console.log({ ...counter });
  });

  const onclick = () => {
    counter.value += counter.value;

    if (counter.value > Math.pow(2, 16)) {
      counter.reset();
    }
  };

  const toggleCheckbox = (e: { target: { checked: boolean; }; }) =>
    enabled.value = e.target.checked;

  for ({} of this) {
    yield fragment(
      Counter({ counter: counter.value }),

      fieldset(
        button({ onclick }, "Counter X 2"),

        p.container.lol("LOL"),

        label(
          input({
            type: "checkbox",
            role: "switch",
            onchange: toggleCheckbox,
          }),
          span(String(enabled.value)),
        ),
      )
    );
    console.log('rerender');
  }
});

interface CounterProps {
  counter: number;
  onclick?: JSX.EventHandler<HTMLElement, MouseEvent>;
}

const Counter = tag(
  function* ({ counter }: CounterProps) {
    for ({ counter } of this) {
      yield h1(`Counter: ${counter}`);
    }
  }
);

renderer.render(App(), document.querySelector('main')!);
