import type { JSX as TAGS } from 'solid-js/types/jsx.d.ts';
import type { Element as CElement, Child, Component, Context } from '@b9g/crank';
import { createElement } from '@b9g/crank';
export type TagProxy<TTag extends string, TProps extends {}> = {
    (props: TProps, ...children: Child[]): CElement<TTag>;
    (...children: Child[]): CElement<TTag>;
} & {
    [key in PropertyKey]: TagProxy<TTag, TProps>;
};
export declare function tags<Tags extends keyof TAGS.IntrinsicElements | 'fragment' = keyof TAGS.IntrinsicElements | 'fragment'>(path?: Array<ReturnType<typeof createElement['bind']> | string>): { [key in Tags & string]: TagProxy<key, key extends keyof TAGS.IntrinsicElements ? TAGS.IntrinsicElements[key] : {
    key?: string;
}>; };
export type TEventMap = Record<string, new (...args: any) => Event>;
export interface GenericComponent<TProps extends {}, TEvents extends TEventMap, RootTag extends string, R extends Element> {
    (this: Context<TProps>, props: TProps, ctx: Context<TProps>): CElement<RootTag> | PromiseLike<CElement<RootTag>> | Generator<CElement<RootTag>, CElement<RootTag> | void, R> | AsyncGenerator<CElement<RootTag>, CElement<RootTag> | void, PromiseLike<R>>;
}
export declare function component<TProps extends {}, E extends string, R extends Element>(componentF: GenericComponent<TProps, {}, E, R>): Component<TProps>;
export declare function tag<TProps extends {}, E extends string, R extends Element>(component: GenericComponent<TProps, {}, E, R>): {
    (props?: TProps, ...children: TProps extends {
        children: unknown[];
    } ? TProps['children'] : Array<unknown>): CElement<Component<TProps>>;
};
declare global {
    namespace JSX {
        interface EventHandler<T, E extends Event> {
            (e: E & {
                currentTarget: T;
                target: TAGS.Element;
            }): void;
        }
    }
}
export type { TAGS };
