import { createElement, StrictMode } from 'react';
import { cleanup, render } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const { bountyMock, cancelMock } = vi.hoisted(() => {
    const cancelMock = vi.fn();
    const bountyMock = vi.fn(() => ({
        cancel: cancelMock,
        pause: vi.fn(),
        resume: vi.fn(),
    }));
    return { bountyMock, cancelMock };
});

vi.mock('bounty', () => ({ default: bountyMock }));

import Bounty from '../src/index';

function lastCallOptions() {
    const calls = bountyMock.mock.calls as unknown[][];
    return calls[calls.length - 1][0] as Record<string, unknown>;
}

describe('Bounty', () => {
    beforeEach(() => {
        bountyMock.mockClear();
        cancelMock.mockClear();
    });

    afterEach(() => {
        cleanup();
    });

    it('starts the animation on mount with the rendered element', () => {
        const { container } = render(
            createElement(Bounty, { value: 76, duration: 1000 }),
        );

        expect(bountyMock).toHaveBeenCalledTimes(1);
        const options = lastCallOptions();
        expect(options.el).toBe(container.firstChild);
        expect(options.value).toBe(76);
        expect(options.duration).toBe(1000);
    });

    it('passes the initialValue option to the first animation', () => {
        render(createElement(Bounty, { value: 76, initialValue: 10 }));

        expect(lastCallOptions().initialValue).toBe(10);
    });

    it('animates from the previous value when the value prop changes', () => {
        const { rerender } = render(createElement(Bounty, { value: 76 }));
        rerender(createElement(Bounty, { value: 120 }));

        expect(bountyMock).toHaveBeenCalledTimes(2);
        const options = lastCallOptions();
        expect(options.value).toBe(120);
        expect(options.initialValue).toBe(76);
    });

    it('does not restart the animation when the value is unchanged', () => {
        const { rerender } = render(createElement(Bounty, { value: 76 }));
        rerender(createElement(Bounty, { value: 76, className: 'other' }));

        expect(bountyMock).toHaveBeenCalledTimes(1);
    });

    it('cancels the running animation before starting a new one', () => {
        const { rerender } = render(createElement(Bounty, { value: 76 }));
        rerender(createElement(Bounty, { value: 120 }));

        expect(cancelMock).toHaveBeenCalledTimes(1);
    });

    it('cancels the animation on unmount', () => {
        const { unmount } = render(createElement(Bounty, { value: 76 }));
        unmount();

        expect(cancelMock).toHaveBeenCalledTimes(1);
    });

    it('puts className on the element and not into the bounty options', () => {
        const { container } = render(
            createElement(Bounty, { value: 76, className: 'bounty' }),
        );

        expect(container.firstElementChild?.className).toBe('bounty');
        expect(lastCallOptions()).not.toHaveProperty('className');
    });

    it('keeps the animation start value in StrictMode re-runs', () => {
        render(
            createElement(
                StrictMode,
                null,
                createElement(Bounty, { value: 76, initialValue: 10 }),
            ),
        );

        expect(lastCallOptions().value).toBe(76);
        expect(lastCallOptions().initialValue).toBe(10);
    });
});
