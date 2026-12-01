import { useRef } from 'react';
export const useWordAnimation = () => ({ ref: useRef<HTMLHeadingElement>(null), isVisible: true });
export const AnimatedWords = ({ text, className = "" }: { text: string; isVisible: boolean; className?: string; baseDelay?: number }) => <span className={className}>{text}</span>;
