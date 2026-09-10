import { useEffect, useRef, useState } from 'react';
import { useInView, useMotionValue, useSpring, useTransform, motion } from 'motion/react';
import './ProgressBar.css';

function ProgressBar({
    label = 'Progress',
    caption = '',
    value = 0,
    duration = 2.4,
    delay = 0,
    accent = '#5a00ff',
    milestones = [25, 50, 75],
}) {
    const ref = useRef(null);
    const numberRef = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' });
    const [animated, setAnimated] = useState(false);

    const clamped = Math.max(0, Math.min(100, value));

    const damping = 22 + 32 * (1 / duration);
    const stiffness = 90 * (1 / duration);

    const target = useMotionValue(0);
    const spring = useSpring(target, { damping, stiffness });
    const widthPct = useTransform(spring, (v) => `${v}%`);

    useEffect(() => {
        if (!isInView) return;
        const t = setTimeout(() => {
            target.set(clamped);
            setAnimated(true);
        }, delay * 1000);
        return () => clearTimeout(t);
    }, [isInView, clamped, delay, target]);

    useEffect(() => {
        const unsubscribe = spring.on('change', (latest) => {
            if (numberRef.current) {
                numberRef.current.textContent = latest.toFixed(0);
            }
        });
        return () => unsubscribe();
    }, [spring]);

    return (
        <div
            ref={ref}
            className={`pb-shell${animated ? ' is-animated' : ''}`}
            style={{ '--pb-accent': accent }}
        >
            <div className="pb-header">
                <div className="pb-label-wrap">
                    <span className="pb-tick" aria-hidden="true" />
                    <h3 className="pb-label">{label}</h3>
                </div>
                <div className="pb-readout">
                    <span ref={numberRef} className="pb-number">0</span>
                    <span className="pb-percent">%</span>
                </div>
            </div>

            <div className="pb-track" role="progressbar" aria-valuenow={clamped} aria-valuemin={0} aria-valuemax={100} aria-label={label}>
                <div className="pb-track-grid" aria-hidden="true">
                    {milestones.map((m) => (
                        <span key={m} className="pb-milestone" style={{ left: `${m}%` }} />
                    ))}
                </div>

                <motion.div className="pb-fill" style={{ width: widthPct }} />
            </div>

            {caption && <p className="pb-caption">{caption}</p>}
        </div>
    );
}

export default ProgressBar;
