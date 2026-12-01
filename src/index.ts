import { createElement, useEffect, useRef } from 'react';
import type { ReactElement } from 'react';
import bountyModule from 'bounty';

// Options are described in https://github.com/coderitual/bounty
export interface BountyOptions {
    initialValue?: string | number;
    lineHeight?: number;
    letterSpacing?: number;
    animationDelay?: number;
    letterAnimationDelay?: number;
    duration?: number;
}

export interface BountyProps extends BountyOptions {
    value: string | number;
    className?: string;
}

interface Animation {
    from: string | number | undefined;
    to: string | number;
}

// `bounty` ships a CommonJS build with `exports.default`, see bounty.d.ts.
const bounty =
    typeof bountyModule === 'function' ? bountyModule : bountyModule.default;

function ReactBounty(props: BountyProps): ReactElement {
    const { value, className, ...options } = props;
    const nodeRef = useRef<HTMLDivElement>(null);
    const optionsRef = useRef(options);
    const lastAnimationRef = useRef<Animation | null>(null);
    optionsRef.current = options;

    useEffect(() => {
        const node = nodeRef.current;
        if (!node) {
            return undefined;
        }
        const last = lastAnimationRef.current;
        // A re-run with the same target (e.g. StrictMode remount) replays
        // the same transition instead of animating from the value to itself.
        const from =
            last === null
                ? optionsRef.current.initialValue
                : last.to === value
                  ? last.from
                  : last.to;
        lastAnimationRef.current = { from, to: value };

        const { cancel } = bounty({
            ...optionsRef.current,
            el: node,
            value,
            initialValue: from,
        });
        return cancel;
    }, [value]);

    return createElement('div', { className, ref: nodeRef });
}

export default ReactBounty;
