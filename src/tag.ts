import type { JSX as TAGS } from 'solid-js/types/jsx.d.ts';

import type { Element as CElement, Child, Component, Context } from '@b9g/crank';
import { createElement, isElement } from '@b9g/crank';

export type TagProxy<TTag extends string, TProps extends {}> = {
  (props: TProps, ...children: Child[]): CElement<TTag>;
  (...children: Child[]): CElement<TTag>;
} & {
  [key in PropertyKey]: TagProxy<TTag, TProps>;
};

export function tags<Tags extends keyof TAGS.IntrinsicElements | 'fragment' = keyof TAGS.IntrinsicElements | 'fragment'>(
  path: Array<ReturnType<typeof createElement['bind']> | string> = []
) {
  return new Proxy(() => {}, {
    get(_, p: string) {
      return path.length
        ? tags([...path, p])
        : tags([createElement.bind(null, p === 'fragment' ? '' : p)]);
    },
    apply(_, __, [maybeProps, ..._children]) {
      const [element, ...classes] = path;
      const props = isChild(maybeProps)
        ? {}
        : maybeProps;
      const children = props?.children
        ?? isChild(maybeProps)
          ? [maybeProps, ..._children]
          : _children;

      const constructor = typeof element === 'function'
        ? element
        : (props: unknown) => createElement('', props, children);

      return constructor({
        ...props,
        class: classes.concat(props?.class ?? '').join(' ').trim(),
        children
      });
    }
  }) as any as {
    [key in Tags & string]: TagProxy<
      key,
      key extends keyof TAGS.IntrinsicElements
        ? TAGS.IntrinsicElements[key]
        : { key?: string }
    >;
  }

  function isChild(v: unknown): v is Child {
    return isElement(v)
      || typeof v !== 'object';
  }
}

export type TEventMap = Record<string, new (...args: any) => Event>;

// oxlint-disable-next-line no-unused-vars
export interface GenericComponent<TProps extends {}, TEvents extends TEventMap, RootTag extends string, R extends Element> {
  (this: Context<TProps>, props: TProps, ctx: Context<TProps>):
    | CElement<RootTag>
    | PromiseLike<CElement<RootTag>>
    | Generator<CElement<RootTag>, CElement<RootTag> | void, R>
    | AsyncGenerator<CElement<RootTag>, CElement<RootTag> | void, PromiseLike<R>>;
}

// TODO: properly type events somehow
// export type PropEvents<TProps extends {}, TEvents extends TEventMap = {}> = TProps & {
//   [event in keyof TEvents as `on${event & string}`]?: (e: TEvents[event]) => void;
// };

// export function component<
//   TProps extends {},
//   TEvents extends TEventMap,
//   E extends string,
//   R extends Element
// >(
//   events: TEvents,
//   componentF: GenericComponent<TProps, TEvents, E, R>
// ): Component<PropEvents<TProps, TEvents>>;

export function component<TProps extends {}, E extends string, R extends Element>(
  componentF: GenericComponent<TProps, {}, E, R>
): Component<TProps>;

export function component(...[eventsOrComponent, componentF]: [TEventMap, Component] | [Component]): Component<{}> {
  const componentFunction = typeof eventsOrComponent === 'function'
    ? eventsOrComponent
    : componentF!;

  return componentFunction;
}

// export function tag<
//   TProps extends {},
//   TEvents extends TEventMap,
//   E extends string,
//   R extends Element
// >(events: TEvents, component: GenericComponent<TProps, TEvents, E, R>): {
//   (props?: PropEvents<TProps, TEvents>, ...children: TProps extends { children: unknown } ? [TProps['children']] : Array<unknown>):
//     CElement<Component<TProps & PropEvents<TEvents>>>;
// };

export function tag<TProps extends {}, E extends string, R extends Element>(component: GenericComponent<TProps, {}, E, R>): {
  (props?: TProps, ...children: TProps extends { children: unknown[] } ? TProps['children'] : Array<unknown>):
    CElement<Component<TProps>>;
};

export function tag(...args: Parameters<typeof component>): {
  (props?: {}, ...children: Array<unknown>): CElement<Component<{}>>;
} {
  return createElement.bind(null, component(...args)) as any;
}

declare global {
  namespace JSX {
    interface EventHandler<T, E extends Event> {
      (
        e: E & {
          currentTarget: T;
          target: TAGS.Element;
        }
      ): void;
    }
  }
}

export type { TAGS };