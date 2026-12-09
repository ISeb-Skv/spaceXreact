import React, { useEffect, useState } from 'react';
import { SpaceX } from '../api/spacex';
import { Map } from './Map';
import { LaunchList } from './LaunchList';

function App() {
  const [launchpads, setLaunchpads] = useState([]);
  const [launches, setLaunches] = useState([]);
  const [hoveredLaunchpad, setHoveredLaunchpad] = useState(null);

  useEffect(() => {
    const api = new SpaceX();
    
    // Загружаем данные параллельно
    Promise.all([api.launchpads(), api.launches()])
      .then(([pads, launchesData]) => {
        setLaunchpads(pads);
        setLaunches(launchesData);
      })
      .catch(error => console.error("Ошибка загрузки данных:", error));
  }, []);

  return (
    <div className="main">
      <aside className="aside">
        <h3>Launches</h3>
        <LaunchList 
          launches={launches} 
          onHoverLaunchpad={setHoveredLaunchpad} 
        />
      </aside>
      <content className="content">
        <Map 
          launchpads={launchpads} 
          hoveredLaunchpadId={hoveredLaunchpad} 
        />
      </content>
    </div>
  );
}

export { App };
