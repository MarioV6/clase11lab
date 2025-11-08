import React, { useEffect } from 'react';
import 'aframe';
import './App.css';
import HelloName from './components/HelloName'


function App() {
  useEffect(() => {
    const box = document.querySelector('#box');
    const hello = document.querySelector('#info');
    if (box) {
      box.addEventListener('click', () => {
        
        hello?.setAttribute('visible', 'true')
      });
    }
  }, []);

  return (
    <a-scene>
      <a-sky
        src="../public/iniciofondo.jpeg"
        rotation="0 -90 0"
      ></a-sky>

      <a-camera position="0 1.6 0">
        <a-cursor></a-cursor>
      </a-camera>

      <a-box
        id="box"
        position="0 1.5 -3"
        depth="1"
        height="1"
        width="1"
      
        src="/CorinthPrime.png"
      ></a-box>
      <HelloName name="Accuracy	Medium
Ammo Max	120
Ammo Pickup	15
Ammo Type	Primary
Disposition	●●●○○ (1.00x)
Fire Rate	1.42 attacks/sec
Noise Level	Alarming
Magazine Size	20
Reload Time	3.00 s
Projectile Type	Hit-Scan
Spread	11.00° (6.00° min, 16.00° max)"/>
    </a-scene>
    
  );
}

export default App;