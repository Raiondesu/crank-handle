import { Context } from '@b9g/crank';

import { effect, state, type State } from './primitives';

declare module '@b9g/crank' {
  interface Context {
    state<T>(this: Context, value: T): State<T>;
    effect(this: Context, cb: () => void): void;
  }
}

Context.prototype.state = state;
Context.prototype.effect = effect;
