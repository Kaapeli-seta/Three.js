import './style.css';
import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';

let camera, scene, renderer, controls;
/*   cube,
  sphere,
  lathe,
  cylinder,
  cone,
  lamp;  */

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

  /*  const latheGeometry = new THREE.LatheGeometry(12, 0, 1); */
  const points = [];
  for (let i = 0; i < 10; i++) {
    points.push(new THREE.Vector2(Math.sin(i * 0.2) * 10 + 5, (i - 5) * 2));
  }
  const latheGeometry = new THREE.LatheGeometry(points);
  const latheMaterial = new THREE.MeshPhongMaterial({color: 'white'});
  latheMaterial.side = 2;
  latheMaterial.transparent = true;
  latheMaterial.opacity = 0.9;
  const lathe = new THREE.Mesh(latheGeometry, latheMaterial);
  scene.add(lathe);
  lathe.rotateX(Math.PI);
  lathe.scale.set(0.3, 0.3, 0.3);
  lathe.position.set(0, 11.8, 0);
  scene.add(lathe);

  const material = new THREE.MeshPhongMaterial({color: 0x00ff00});

  const tableMaterial = new THREE.MeshPhongMaterial({color: 0x554237});
  const cubeGeometry = new THREE.BoxGeometry(10, 0.5, 10);
  const cube = new THREE.Mesh(cubeGeometry, tableMaterial);
  cube.position.set(0, 4, 0);
  scene.add(cube);

  const sphereGeometry = new THREE.SphereGeometry(
    3,
    32,
    16,
    0,
    Math.PI * 2,
    0,
    1.5,
  );
  const grayMaterial = new THREE.MeshPhongMaterial({color: 'gray'});
  const sphere = new THREE.Mesh(sphereGeometry, grayMaterial);
  sphere.position.set(0, 3.8, 0);
  scene.add(sphere);

  const lampMaterial = new THREE.MeshPhongMaterial({color: 0xffe194});
  const lamp = new THREE.Mesh(sphereGeometry, lampMaterial);
  lamp.position.set(0, 9.98, 0);
  lamp.scale.set(0.13, 0.13, 0.13);
  scene.add(lamp);

  const coneMaterial = new THREE.MeshPhongMaterial({color: 'white'});
  const coneGeometry = new THREE.ConeGeometry(0.4, 1);
  const cone = new THREE.Mesh(coneGeometry, coneMaterial);
  cone.rotateX(Math.PI);
  cone.position.set(0, 9.5, 0);
  scene.add(cone);

  const cylinderGeometry = new THREE.CylinderGeometry(0.5, 0.5, 3);
  const cylinder = new THREE.Mesh(cylinderGeometry, grayMaterial);
  cylinder.position.set(0, 8, 0);
  scene.add(cylinder);

  const crossGeometry = new THREE.CylinderGeometry(0.1, 0.1, 8.8);
  const cross = new THREE.Mesh(crossGeometry, grayMaterial);
  cross.rotateX(Math.PI / 2);
  cross.position.set(0, 9.5, 0);
  scene.add(cross);

  const cross2 = new THREE.Mesh(crossGeometry, grayMaterial);
  cross2.rotateX(Math.PI / 2);
  cross2.rotateZ(Math.PI / 2);
  cross2.position.set(0, 9.5, 0);
  scene.add(cross2);

  const legGeometry = new THREE.CylinderGeometry(0.5, 0.5, 8.8);
  const leg = new THREE.Mesh(legGeometry, tableMaterial);
  leg.position.set(0, -0.4, 0);
  scene.add(leg);

  const legBaseGeometry = new THREE.CylinderGeometry(4, 5, 1);
  const legBase = new THREE.Mesh(legBaseGeometry, tableMaterial);
  legBase.position.set(0, -5, 0);
  scene.add(legBase);

  const directionalLight = new THREE.DirectionalLight(0xffffff, 0.5);
  scene.add(directionalLight);
  const light = new THREE.AmbientLight(0x404040, 2); // soft white light
  scene.add(light);
  const pointLight = new THREE.PointLight(0xffe194, 10, 0, 1);
  scene.add(pointLight);
  pointLight.position.set(0, 13, 0);

  camera.position.set(5, 5, 10);
  controls.update();

  const axehelper = new THREE.AxesHelper(5);
  scene.add(axehelper);

  function animate() {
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
