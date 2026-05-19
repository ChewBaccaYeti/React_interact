import React, { useState, createContext, useContext, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import PropTypes from 'prop-types';

function cn(...classes) {
    return classes.filter(Boolean).join(' ');
}

function useMediaQuery(query) {
    const [matches, setMatches] = useState(
        () => window.matchMedia(query).matches
    );
    useEffect(() => {
        const mq = window.matchMedia(query);
        const handler = e => setMatches(e.matches);
        mq.addEventListener('change', handler);
        return () => mq.removeEventListener('change', handler);
    }, [query]);
    return matches;
}

const TabsContext = createContext(undefined);

const useTabs = () => {
    const context = useContext(TabsContext);
    if (!context)
        throw new Error('Tabs components must be used within a TabsProvider');
    return context;
};

export function TabsProvider({ children, defaultValue, className }) {
    const [activeTab, setActiveTab] = useState(defaultValue);
    const isDesktop = useMediaQuery('(min-width: 768px)');
    return (
        <TabsContext.Provider value={{ activeTab, setActiveTab, isDesktop }}>
            <div className={cn('w-full h-full', className)}>{children}</div>
        </TabsContext.Provider>
    );
}
TabsProvider.propTypes = {
    children: PropTypes.node.isRequired,
    defaultValue: PropTypes.string.isRequired,
    className: PropTypes.string,
};

export function TabList({ children, className }) {
    return <div className={cn('rounded-xs h-fit', className)}>{children}</div>;
}
TabList.propTypes = {
    children: PropTypes.node.isRequired,
    className: PropTypes.string,
};

export function TabItem({ children, value }) {
    const { activeTab, setActiveTab } = useTabs();
    return (
        <motion.div
            className={`rounded-lg overflow-hidden mb-2 cursor-pointer border-2 ${activeTab === value
                    ? 'dark:border-[#656fe2] border-[#6366f1] dark:bg-[#E0ECFB] bg-[#e8e8ff]'
                    : 'dark:border-white/10 border-gray-200 dark:bg-[#11112b] bg-white dark:hover:border-[#656fe2] hover:border-[#6366f1] hover:bg-[#f0f0ff]'
                }`}
            onClick={() => setActiveTab(value)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.15 }}
        >
            {children}
        </motion.div>
    );
}
TabItem.propTypes = {
    children: PropTypes.node.isRequired,
    value: PropTypes.string.isRequired,
};

export function TabHeader({ children, value }) {
    const { activeTab } = useTabs();
    return (
        <h3
            className={`p-4 cursor-pointer transition-all font-semibold dark:text-white text-black dark:hover:bg-[#1e2a78] hover:bg-[#F2F2F2] dark:hover:text-white hover:text-black flex justify-between items-center ${activeTab === value
                    ? 'active dark:bg-[#1e2a78] bg-[#F2F2F2]'
                    : 'dark:bg-[#11112b] bg-white'
                }`}
        >
            {children}
        </h3>
    );
}
TabHeader.propTypes = {
    children: PropTypes.node.isRequired,
    value: PropTypes.string.isRequired,
};

export function TabDes({ children, value }) {
    const { activeTab } = useTabs();
    return (
        <AnimatePresence mode="sync">
            {activeTab === value && (
                <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut', delay: 0.14 }}
                >
                    <p className="dark:bg-white bg-[#F2F2F2] text-black p-3">
                        {children}
                    </p>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
TabDes.propTypes = {
    children: PropTypes.node.isRequired,
    value: PropTypes.string.isRequired,
};

export function TabImageContainer({ children, className }) {
    return (
        <div className={cn('', className)}>
            <AnimatePresence mode="popLayout">{children}</AnimatePresence>
        </div>
    );
}
TabImageContainer.propTypes = {
    children: PropTypes.node.isRequired,
    className: PropTypes.string,
};

export function TabImage({ children, value }) {
    const { activeTab, isDesktop } = useTabs();
    if (activeTab !== value || !isDesktop) return null;
    return (
        <motion.div className="p-4 h-[400px] overflow-hidden">
            <motion.div
                initial={{ opacity: 0, overflow: 'hidden' }}
                animate={{ opacity: 1, overflow: 'hidden' }}
                exit={{ opacity: 0, overflow: 'hidden' }}
                transition={{ duration: 0.4, delay: 0.2 }}
            >
                {children}
            </motion.div>
        </motion.div>
    );
}
TabImage.propTypes = {
    children: PropTypes.node.isRequired,
    value: PropTypes.string.isRequired,
};

export function TabContent({ children, value }) {
    const { activeTab } = useTabs();
    if (activeTab !== value) return null;
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="p-4"
        >
            {children}
        </motion.div>
    );
}
TabContent.propTypes = {
    children: PropTypes.node.isRequired,
    value: PropTypes.string.isRequired,
};
