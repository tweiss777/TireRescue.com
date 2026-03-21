import { createContext, useRef, ReactNode } from "react";

interface ScrollContextType {
    servicesRef: React.RefObject<HTMLElement>;
    serviceAreaRef: React.RefObject<HTMLElement>;
    aboutRef: React.RefObject<HTMLElement>;
    handleScrollToAbout: () => void;
    handleScrollToServiceArea: () => void;
    handleScrollToServices: () => void;
}

const ScrollContext = createContext<ScrollContextType>({
    servicesRef: { current: null },
    serviceAreaRef: { current: null },
    aboutRef: { current: null },
    handleScrollToAbout: () => {},
    handleScrollToServiceArea: () => {},
    handleScrollToServices: () => {},
});

interface ScrollContextProviderProps {
    children: ReactNode;
}

export function ScrollContextProvider({ children }: ScrollContextProviderProps) {
    const servicesRef = useRef<HTMLElement>(null);
    const serviceAreaRef = useRef<HTMLElement>(null);
    const aboutRef = useRef<HTMLElement>(null);

    function handleScrollToAbout() {
        aboutRef.current?.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }

    function handleScrollToServiceArea() {
        serviceAreaRef.current?.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }

    function handleScrollToServices() {
        servicesRef.current?.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }

    const value = {
        servicesRef,
        serviceAreaRef,
        aboutRef,
        handleScrollToAbout,
        handleScrollToServiceArea,
        handleScrollToServices,
    };

    return (
        <ScrollContext.Provider value={value}>
            {children}
        </ScrollContext.Provider>
    );
}

export { ScrollContext };