import './App.css';
import photo from "./pattern-bg-desktop.png";
import link from "./icon-arrow.svg";
import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

function App() {
  const [data, setData] = useState(null);
  const [ip, setIp] = useState("");

  useEffect(() => {
    fetch("http://ip-api.com/json/")
      .then(res => res.json())
      .then(result => setData(result))
      .catch(err => console.error("Erreur :", err));
  }, []);

  const handleSearch = () => {
    if (!ip) return;
    fetch(`http://ip-api.com/json/${ip}`)
      .then(res => res.json())
      .then(result => {
        setData(result);
        console.log(result);
      })
      .catch(err => console.error("Erreur :", err));
  };

  return (
    <>
      <img className='photo' src={photo} alt="" />

      <div className='top'>
        <h1>IP Address Tracker</h1>

        <div className='input'>
          <input
            value={ip}
            onChange={(e) => setIp(e.target.value)}
            type="text"
            placeholder='Search for any IP address or domain'
          />
          <strong onClick={handleSearch}>
            <img src={link} alt="" />
          </strong>
        </div>

        {data && (
          <div className='localisation'>
            <div className="item">
              <p>IP ADDRESS</p>
              <h2>{data.query}</h2>
            </div>
            <div className="item">
              <p>LOCALISATION</p>
              <h2>{data.city}, {data.country}</h2>
            </div>
            <div className="item">
              <p>TIMEZONE</p>
              <h2>{data.timezone}</h2>
            </div>
            <div className="item">
              <p>ISP</p>
              <h2>{data.isp}</h2>
            </div>
          </div>
        )}
      </div>

      {/* Carte Leaflet */}
      {data && (
        <div className='carte'>
          <MapContainer
            center={[data.lat, data.lon]}
            zoom={13}
            scrollWheelZoom={false}
            style={{ height: "400px", width: "100%", borderRadius: "12px" }}
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            />
            <Marker position={[data.lat, data.lon]}>
              <Popup>
                {data.city}, {data.regionName}, {data.country}
              </Popup>
            </Marker>
          </MapContainer>
        </div>
      )}
    </>
  );
}

export default App;
