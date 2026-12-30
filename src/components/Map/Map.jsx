import IconButton from "@material-ui/core/IconButton";
import RoomTwoToneIcon from "@material-ui/icons/RoomTwoTone";
import "mapbox-gl/dist/mapbox-gl.css";
import { useEffect, useState } from "react";
import ReactMapGL, { Marker, NavigationControl, Popup } from "react-map-gl";
import uniqid from "uniqid";
import { v4 as uuidv4 } from "uuid";
import * as multipoint from "../../data/mockGeo.json";
import { validateCoordinatePair } from "../../utils/validation";

const id = uuidv4(); // Cryptographically secure

const Map = (props) => {
  const { classes } = props;

  const styleSettings = {
    minZoom: 10,
    maxZoom: 16,
  };

  // Set viewport state
  const [viewport, setViewport] = useState({
    latitude: 42.704868874031554,
    longitude: -92.65880554936408,
    zoom: 13,
  });

  // Set point selection state
  const [selectedPoint, setSelectedPoint] = useState(null);

  // Data layer didn't include unique identifiers
  let markerUniqId = uniqid;

  useEffect(() => {
    const keyboardListener = (evt) => {
      if (evt.key === "Escape") {
        setSelectedPoint(null);
      }
    };

    window.addEventListener("keydown", keyboardListener);

    return () => {
      window.removeEventListener("keydown", keyboardListener);
    };
  }, []);

  const validateCoordinates = (point) => {
    if (!Array.isArray(point) || point.length !== 2) return null;
    return validateCoordinatePair(point) ? point : null;
  };

  const handleMarkerClick = (coord) => {
    const validated = validateCoordinates(coord);
    if (validated) setSelectedPoint(validated);
  };

  return (
    <ReactMapGL
      // Note: Be sure to add your local env var for the token.
      mapboxApiAccessToken={import.meta.env.REACT_APP_SATELLITE_DATA_TOKEN}
      {...viewport}
      {...styleSettings}
      // Set after the viewport, which holds the last measured size in pixels
      width="100%"
      height="100%"
      mapStyle="mapbox://styles/mapbox/satellite-v9" // Satellite
      onViewportChange={(viewport) => {
        setViewport(viewport);
      }}
    >
      <NavigationControl style={{ top: 20, right: 20 }} />
      {multipoint.coordinates.map((coord) => (
        <Marker
          key={markerUniqId("coord-")}
          latitude={coord[0]}
          longitude={coord[1]}
        >
          <IconButton
            aria-label="data point"
            className={classes.purpleNurple}
            size="small"
            onClick={() => handleMarkerClick(coord)}
          >
            <RoomTwoToneIcon />
          </IconButton>
        </Marker>
      ))}
      {selectedPoint ? (
        <Popup
          latitude={selectedPoint[0]}
          longitude={selectedPoint[1]}
          onClose={() => setSelectedPoint(null)}
        >
          <div>
            <pre>{`lat: ${selectedPoint[0]}`}</pre>
            <pre>{`log: ${selectedPoint[1]}`}</pre>
          </div>
        </Popup>
      ) : null}
    </ReactMapGL>
  );
};

export default Map;
