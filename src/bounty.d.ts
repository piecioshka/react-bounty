declare module 'bounty' {
    interface BountyControls {
        cancel: () => void;
        pause: () => void;
        resume: () => void;
    }

    interface BountyConfig {
        el: string | Element;
        value: string | number;
        initialValue?: string | number;
        lineHeight?: number;
        letterSpacing?: number;
        animationDelay?: number;
        letterAnimationDelay?: number;
        duration?: number;
    }

    type Bounty = (config: BountyConfig) => BountyControls;

    // Bundlers unwrap `exports.default`; native Node ESM returns the whole
    // CommonJS `module.exports` object instead.
    const bounty: Bounty | { default: Bounty };
    export default bounty;
}
