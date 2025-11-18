import type { Context } from '@b9g/crank';

export interface State<T> {
  value: T;
  old: T | undefined;
  reset: () => void;
}

const WATCHERS = new WeakMap;
const WATCHER = new WeakMap;

export function state<T>(this: Context, value: T): State<T> {
  /** @type {State<T>}  */
  const stateTarget: State<T> = {
    value,
    old: undefined,
    reset: () => this.refresh(() => {
      State.value = value;
    }),
  };

  const State = new Proxy(stateTarget, {
    /**
     * @param {State<T>} target
     * @param {keyof State<any>} p
     */
    get: (target: State<T>, p: keyof State<any>) => {
      if (p === 'value' && WATCHER.get(this))
        WATCHERS.get(this)?.set(State, WATCHER.get(this));

      return target[p];
    },

    /**
     * @param {State<T>} target
     * @param {keyof State<any>} p
     * @param {T} newValue
     */
    set: (target: State<T>, p: keyof State<any>, newValue: T) => {
      if (p !== 'value') return false;

      this.refresh(() => {
        target.old = target.value;
        target.value = newValue;

        WATCHERS.get(this)?.get(State)?.();
      });

      return true;
    }
  });

  return State;
}

export function effect(this: Context, cb: () => void) {
  if (!WATCHERS.has(this)) {
    WATCHERS.set(this, new Map);
  }

  WATCHER.set(this, cb);

  cb();

  WATCHER.set(this, undefined);
}

export interface ReactivePrimitives<C, R> {
  state<T>(this: Context<C, R>, value: T): State<T>;
  effect(this: Context<C, R>, cb: () => void): void;
}

/**
 * T
 * @param {*} frame
 * @returns {{ state: typeof state, effect: typeof effect }}
 */
export function primitives<C, R>(frame: Context<C, R>): ReactivePrimitives<C, R> {
  return {
    state: state.bind(frame) as typeof state,
    effect: effect.bind(frame) as typeof effect,
  };
}
