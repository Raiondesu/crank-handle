import { type State } from './primitives';
declare module '@b9g/crank' {
    interface Context {
        state<T>(this: Context, value: T): State<T>;
        effect(this: Context, cb: () => void): void;
    }
}
