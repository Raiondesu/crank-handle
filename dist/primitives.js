const WATCHERS = new WeakMap;
const WATCHER = new WeakMap;
export function state(value) {
    /** @type {State<T>}  */
    const stateTarget = {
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
        get: (target, p) => {
            if (p === 'value' && WATCHER.get(this))
                WATCHERS.get(this)?.set(State, WATCHER.get(this));
            return target[p];
        },
        /**
         * @param {State<T>} target
         * @param {keyof State<any>} p
         * @param {T} newValue
         */
        set: (target, p, newValue) => {
            if (p !== 'value')
                return false;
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
export function effect(cb) {
    if (!WATCHERS.has(this)) {
        WATCHERS.set(this, new Map);
    }
    WATCHER.set(this, cb);
    cb();
    WATCHER.set(this, undefined);
}
/**
 * T
 * @param {*} frame
 * @returns {{ state: typeof state, effect: typeof effect }}
 */
export function primitives(frame) {
    return {
        state: state.bind(frame),
        effect: effect.bind(frame),
    };
}
