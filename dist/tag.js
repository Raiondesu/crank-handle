import { createElement, isElement } from '@b9g/crank';
export function tags(path = []) {
    return new Proxy(() => { }, {
        get(_, p) {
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
                : (props) => createElement('', props, children);
            return constructor({
                ...props,
                class: classes.concat(props?.class ?? '').join(' ').trim(),
                children
            });
        }
    });
    function isChild(v) {
        return isElement(v)
            || typeof v !== 'object';
    }
}
export function component(...[eventsOrComponent, componentF]) {
    const componentFunction = typeof eventsOrComponent === 'function'
        ? eventsOrComponent
        : componentF;
    return componentFunction;
}
export function tag(...args) {
    return createElement.bind(null, component(...args));
}
