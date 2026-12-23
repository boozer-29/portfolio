{ // ---- THE SET (replace with the episode's own place). Ground at y 0; the hero stands near the origin facing +z (the camera side)
  const sc = new THREE.Scene(); sc.background = new THREE.Color(0x9fd4ff); sc.fog = new THREE.Fog(0xbfe4ff, 30, 90);
  const key = lightRig(sc, { env: 0.6, sky: 0xdff2ff, ground: 0x8a7050, hemi: 0.6, keyC: 0xfff0d0, key: 1.5, keyPos: [8, 14, 10], R: 16, target: [0, 0, -1], rim: 0.5, rimC: 0xffd8a0, rimPos: [-10, 6, -10] });
  sc.add(skyDome('#5fa8e8', '#9fd4ff', '#e8f4ff', 140));
  const floor = rbox(40, 0.1, 40, mat(0x8a9a5a, { roughness: 0.95 }), 0, -0.05, 0); floor.receiveShadow = true; sc.add(floor);
  const wall = rbox(8, 3, 0.3, mat(0xe8d8b8, { roughness: 0.9 }), 0, 1.5, -3); sc.add(wall);
  const crate = rbox(0.6, 0.45, 0.5, mat(0x9a6a3a, { roughness: 0.9 }), 1.6, 0.225, -0.6); sc.add(crate);
  const hero = makeHero(); sc.add(hero.root); const pal = makePal(); sc.add(pal.root);
  S.set = { sc, key, hero, pal, crate, wall };
}
