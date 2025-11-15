import './style.css';
import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {HDRLoader} from 'three/addons/loaders/HDRLoader.js';
let camera, scene, renderer, cube, controls;

init();

function init() {
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000,
  );

  renderer = new THREE.WebGLRenderer();
  renderer.setSize(window.innerWidth, window.innerHeight);
  document.body.appendChild(renderer.domElement);
  controls = new OrbitControls(camera, renderer.domElement);
  controls.listenToKeyEvents(window);
  new HDRLoader()
    .setPath('./')
    .load('citrus_orchard_road_puresky_4k.hdr', function (texture) {
      texture.mapping = THREE.EquirectangularReflectionMapping;
      console.log('load hdr');
      scene.background = texture;
      scene.environment = texture;

      // model

      const loader = new GLTFLoader().setPath('./');
      loader.load('bottle/WaterBottle.gltf', async function (gltf) {
        const model = gltf.scene;
        console.log('load bottle');
        // wait until the model can be added to the scene without blocking due to shader compilation

        await renderer.compileAsync(model, camera, scene);

        scene.add(model);
      });
    });

  const directionalLight = new THREE.DirectionalLight(0xffffff, 0.9);
  scene.add(directionalLight);
  const light = new THREE.AmbientLight(0x404040); // soft white light
  scene.add(light);

  camera.position.z = 5;
  camera.position.set(0.5, 0.5, 1);
  controls.update();

  const axehelper = new THREE.AxesHelper(5);
  scene.add(axehelper);

  function animate() {
    /*     cube.rotation.x += 0.01;
    cube.rotation.y += 0.01; */
    controls.update();
    renderer.render(scene, camera);
  }
  renderer.setAnimationLoop(animate);

  window.addEventListener('resize', resize, false);

  function resize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  }
}
