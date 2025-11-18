import type { Context } from '@b9g/crank';
export interface State<T> {
    value: T;
    old: T | undefined;
    reset: () => void;
}
export declare function state<T>(this: Context, value: T): State<T>;
export declare function effect(this: Context, cb: () => void): void;
export interface ReactivePrimitives<C, R> {
    state<T>(this: Context<C, R>, value: T): State<T>;
    effect(this: Context<C, R>, cb: () => void): void;
}
/**
 * T
 * @param {*} frame
 * @returns {{ state: typeof state, effect: typeof effect }}
 */
export declare function primitives<C, R>(frame: Context<C, R>): ReactivePrimitives<C, R>;
