# crank-handle

A small utility library for [crank.js](https://github.com/bikeshaving/crank) with the goal of making it a bit more ergonomic and easy to use.

## Usage

Install from this git repository:
```bash
# npm
npm install github:raiondesu/crank-handle
# bun
bun add github:raiondesu/crank-handle
```

### Hyperscript

Despite having built-in hyperscript support via `createElement`,
it can be transformed into pure function calls via the `tag` function:

```ts
import { tag, tags } from '@raiondesu/crank-handle/tag';

// Auto-import of used elements
import { p, h1, div } from '@raiondesu/crank-handle/tags';
// Or do it manually:
const { p, h1, div } = tags();

const ComponentA = tag(function* (props) {
  // `this` is typed automatically
  this.schedule(() => {
    console.log('Mount!');
  });

  for (props of this) {
    // `el` has the type of `Element`
    const el = yield p(`Hello, ${props.name}!`);

    console.log('Re-rendered:', el);
  }
});

const componentB = tag(function () {
  // Classes can be written via dots:
  return div.container.wide(
    // Or via props:
    h1({ class: 'custom-class' }, 'Hello:')

    // Use custom components just like regular functions
    ComponentA({ name: 'World' })
  );
});
```

This makes it easier to typecheck component functions and use them outside of JSX environments.

To simply typecheck the component within a JSX dev environment, a `component` function can be used instead:

```tsx
import { component } from '@raiondesu/crank-handle/tag';

const ComponentA = tag(function* (props) {
  // `this` is typed automatically
  this.schedule(() => {
    console.log('Mount!');
  });

  for (props of this) {
    // `el` has the type of `Element`
    const el = yield <p>Hello, ${props.name}!</p>;

    console.log('Re-rendered:', el);
  }
});

const componentB = tag(function () {
  return <div class="container wide">
    <h1 class="custom-class">Hello:</h1>

    <ComponentA name="World" />
  </div>;
});
```

### Reactive primitives

```tsx
// Inject reactive primitives into crank
import '@raiondesu/crank-handle/install';

function Component(this: Context, props) {
  // This is how crank defines state by-default
  let crank = 'js';

  const flag = this.state(false);
  const cookie = this.state('cookie');

  this.effect(() => {
    console.log(`this runs only when ${cookie.value} canges`);
  });

  for ({} of this) {
    yield <span>{flag.value}</span>;
  }
}

// Or use like a hook
import { primitives } from '@raiondesu/crank-handle';

function Component(this: Context, props) {
  const { state, effect } = primitives(this);

  const flag = state(false);
  const cookie = state('cookie');

  effect(() => {
    console.log(`this runs only when ${cookie.value} canges`);
  });

  for ({} of this) {
    yield <span>{flag.value}</span>;
  }
}
```

## Local Development

To install dependencies:

```bash
bun install
```

To run dev server or view examples:

```bash
bun examples
```

This project was created using `bun init` in bun v1.3.1. [Bun](https://bun.com) is a fast all-in-one JavaScript runtime.
