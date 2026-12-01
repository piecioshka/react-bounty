# react-bounty

[![node version](https://img.shields.io/node/v/react-bounty.svg)](https://www.npmjs.com/package/react-bounty)
[![npm version](https://badge.fury.io/js/react-bounty.svg)](https://badge.fury.io/js/react-bounty)
[![downloads count](https://img.shields.io/npm/dt/react-bounty.svg)](https://www.npmjs.com/package/react-bounty)
[![size](https://packagephobia.com/badge?p=react-bounty)](https://packagephobia.com/result?p=react-bounty)
[![license](https://img.shields.io/npm/l/react-bounty.svg)](https://piecioshka.mit-license.org)

🔨 [Bounty](https://github.com/coderitual/bounty) React Component

## Usage

Installation:

```bash
npm install react-bounty
```

Requires `react` 16.8 or newer (hooks).

```jsx
import { useState } from 'react';
import Bounty from 'react-bounty';

function Score() {
    const [score, setScore] = useState(76);

    return (
        <>
            <Bounty value={score} className="bounty" duration={1500} />
            <button onClick={() => setScore(score + 50)}>+50</button>
        </>
    );
}
```

On mount the number animates from `initialValue` (or `0`) to `value`. Each later change of `value` animates from the previous value to the new one. Unmounting the component cancels a running animation.

Props:

- `value` (`string | number`, required): the value to display, e.g. `76` or `'£42,000,000'`
- `className` (`string`): class name of the rendered `<div>`
- `initialValue` (`string | number`): starting value of the first animation
- `duration` (`number`, default `3000`): animation length in milliseconds
- `lineHeight` (`number`, default `1.35`)
- `letterSpacing` (`number`, default `1`)
- `animationDelay` (`number`, default `100`): in milliseconds
- `letterAnimationDelay` (`number`, default `100`): in milliseconds

More about the options: [bounty](https://github.com/coderitual/bounty). TypeScript types (`BountyProps`, `BountyOptions`) are included.

## License

[The MIT License](https://piecioshka.mit-license.org) @ 2026
