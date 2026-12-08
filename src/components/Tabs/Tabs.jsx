import Tab from "./Tab.jsx"
import tabs from "./tabs.js"
import style from "./Tabs.module.css"

const Tabs = () => {
  // Copy before sorting so the imported array is not modified. "About me" (no date) stays on top.
  const sortedTabs = [...tabs].sort((a, b) => {
    if (!a.projectDate) return -1;
    if (!b.projectDate) return 1;
    return b.projectDate - a.projectDate;
  });

  return (
    <div className={style['tabs-container']}>
      {sortedTabs.map((tab) => {        
        return (
          <Tab
            key={tab.id}
            tabId={tab.tabTitle + tab.id}
            topic={tab.tabTopic}
            title={tab.tabTitle}
            techUsed={tab.projectLanguages}
            img={tab.tabImg}
            content={tab.tabContent}
            githubLink={tab.githubProjectLink}
            liveLink={tab.liveProjectLink}
          />
        );
      })}
    </div>
  );
};
export default Tabs;
