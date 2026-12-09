import React from 'react';

function LaunchList({ launches, onHoverLaunchpad }) {
  return (
    <div id="listContainer">
      {launches.map((launch) => (
        <div
          key={launch.id}
          className="launch-item"
          style={{ padding: '6px 10px', borderBottom: '1px solid #eee', cursor: 'pointer' }}
          onMouseEnter={() => onHoverLaunchpad(launch.launchpad)}
          onMouseLeave={() => onHoverLaunchpad(null)}
        >
          {launch.name}
        </div>
      ))}
    </div>
  );
}

export { LaunchList };
