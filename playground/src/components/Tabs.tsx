import {
  type KeyboardEvent,
  type ReactNode,
  useRef,
  useState,
  useCallback,
} from "react";
import "./Tabs.css";

interface Tab {
  id: string;
  label: string;
}

interface TabPanelProps {
  id: string;
  labelledBy: string;
  hidden: boolean;
  children: ReactNode;
}

function TabPanel({ id, labelledBy, hidden, children }: TabPanelProps) {
  return (
    <div
      id={id}
      role="tabpanel"
      aria-labelledby={labelledBy}
      hidden={hidden}
      tabIndex={hidden ? undefined : 0}
      className="tabpanel"
    >
      {children}
    </div>
  );
}

interface TabsProps {
  tabs: readonly Tab[];
  children: ReactNode[];
}

/**
 * Tabs widget following WAI-ARIA Authoring Practices.
 *
 * - Roles: tablist, tab, tabpanel
 * - Keyboard: Left / Right arrows to navigate, Home / End for first / last
 * - Roving tabindex: only the active tab is reachable via Tab
 */
export function Tabs({ tabs, children }: TabsProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const tablistRef = useRef<HTMLDivElement>(null);

  const tabCount = tabs.length;

  const activateTab = useCallback(
    (index: number) => {
      if (index >= 0 && index < tabCount) {
        setActiveIndex(index);
        const tabButtons = tablistRef.current?.querySelectorAll<HTMLButtonElement>(
          "[role='tab']",
        );
        tabButtons?.[index]?.focus();
      }
    },
    [tabCount],
  );

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    let newIndex: number | null = null;

    switch (e.key) {
      case "ArrowRight":
        newIndex = (activeIndex + 1) % tabCount;
        break;
      case "ArrowLeft":
        newIndex = (activeIndex - 1 + tabCount) % tabCount;
        break;
      case "Home":
        newIndex = 0;
        break;
      case "End":
        newIndex = tabCount - 1;
        break;
      default:
        return;
    }

    e.preventDefault();
    activateTab(newIndex);
  };

  return (
    <div className="tabs">
      <div
        ref={tablistRef}
        role="tablist"
        aria-orientation="horizontal"
        className="tablist"
        onKeyDown={handleKeyDown}
        aria-label="Tabs navigation"
      >
        {tabs.map((tab, i) => {
          const isActive = i === activeIndex;
          return (
            <button
              key={tab.id}
              role="tab"
              id={`tab-${tab.id}`}
              aria-selected={isActive}
              aria-controls={`tabpanel-${tab.id}`}
              tabIndex={isActive ? 0 : -1}
              className={`tab-button${isActive ? " tab-button--active" : ""}`}
              onClick={() => activateTab(i)}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {tabs.map((tab, i) => {
        const isActive = i === activeIndex;
        const panelChild = children[i];
        return (
          <TabPanel
            key={tab.id}
            id={`tabpanel-${tab.id}`}
            labelledBy={`tab-${tab.id}`}
            hidden={!isActive}
          >
            {panelChild}
          </TabPanel>
        );
      })}
    </div>
  );
}

export type { Tab, TabsProps };

