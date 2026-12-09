import React, { useMemo } from 'react';
import * as d3 from 'd3';
import worldGeo from '../geo.json';

function Map({ launchpads, hoveredLaunchpadId }) {
  const width = 900;
  const height = 550;

  // 1. Создаём проекцию (вычисляем один раз при монтировании)
  const projection = useMemo(() => {
    return d3.geoMercator()
      .fitSize([width, height], worldGeo);
  }, [width, height]);

  // 2. Генератор путей для стран
  const pathGenerator = useMemo(() => {
    return d3.geoPath().projection(projection);
  }, [projection]);

  // 3. Функция перевода координат площадки в пиксели
  const getCoordinates = (pad) => {
    return projection([pad.longitude, pad.latitude]);
  };

  // 4. Фильтруем Антарктиду (по желанию, как в прошлом задании)
  const mapFeatures = useMemo(() => {
    return worldGeo.features.filter(f => f.id !== 'ATA');
  }, []);

  return (
    <div id="map">
      <svg 
        viewBox={`0 0 ${width} ${height}`} 
        width="100%" 
        height="auto"
        style={{ display: 'block' }}
      >
        {/* Отрисовка стран */}
        <g className="countries">
          {mapFeatures.map((feature) => (
            <path
              key={feature.id}
              d={pathGenerator(feature)}
              fill="#e3e3e3"
              stroke="#ffffff"
              strokeWidth={0.5}
            />
          ))}
        </g>

        {/* Отрисовка стартовых площадок */}
        <g className="launchpads">
          {launchpads.map((pad) => {
            const [cx, cy] = getCoordinates(pad);
            const isHovered = pad.id === hoveredLaunchpadId;

            return (
              <circle
                key={pad.id}
                cx={cx}
                cy={cy}
                r={isHovered ? 10 : 5} // Увеличиваем радиус при наведении
                fill={isHovered ? '#f4a261' : '#e63946'} // Меняем цвет
                stroke="#ffffff"
                strokeWidth={isHovered ? 3 : 1.5}
                style={{ transition: 'all 0.2s ease' }}
              >
                <title>{pad.full_name || pad.name}</title>
              </circle>
            );
          })}
        </g>
      </svg>
    </div>
  );
}

export { Map };
