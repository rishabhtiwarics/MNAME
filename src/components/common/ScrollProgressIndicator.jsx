import React, { useEffect, useRef } from 'react';
import './ScrollProgressIndicator.css';

const ScrollProgressIndicator = () => {
    const scrollBarRef = useRef(null);
    
    useEffect(() => {
        const handleScroll = () => {
            if (scrollBarRef.current) {
                const { scrollHeight, clientHeight } = document.documentElement;
                const scrollableHeight = scrollHeight - clientHeight;
                
                if (scrollableHeight <= 0) {
                    scrollBarRef.current.style.transform = `translateY(0%)`;
                    return;
                }
                
                const scrollY = window.scrollY;
                const scrollProgress = (scrollY / scrollableHeight) * 100;
                scrollBarRef.current.style.transform = `translateY(-${100 - scrollProgress}%)`;
            }
        };
        
        handleScroll();
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);
    
    return (
        <div className="scroll-indicator">
            <div className="scroll-indicator__thumb" ref={scrollBarRef}></div>
        </div>
    );
};

export default ScrollProgressIndicator;
