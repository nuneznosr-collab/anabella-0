/* Modelo tridimensional procedural de demostración. No sustituye un GLB de producción. */
(function(){
 const host=document.getElementById('viewer3d'); if(!host || !window.THREE) return;
 const THREE=window.THREE, scene=new THREE.Scene(); scene.background=new THREE.Color('#f5ead9');
 const camera=new THREE.PerspectiveCamera(34,1,.1,100); camera.position.set(5.6,4.1,7.2);
 const renderer=new THREE.WebGLRenderer({antialias:true,alpha:false}); renderer.setPixelRatio(Math.min(devicePixelRatio,2)); renderer.shadowMap.enabled=true; renderer.shadowMap.type=THREE.PCFSoftShadowMap; renderer.outputEncoding=THREE.sRGBEncoding; host.innerHTML=''; host.appendChild(renderer.domElement);
 scene.add(new THREE.HemisphereLight(0xfff5e7,0x92775a,2)); const key=new THREE.DirectionalLight(0xffe4c1,2.6); key.position.set(4,8,5); key.castShadow=true; scene.add(key); const fill=new THREE.DirectionalLight(0xffffff,1.1); fill.position.set(-5,3,-4); scene.add(fill);
 const mat=(color,rough=.75)=>new THREE.MeshStandardMaterial({color,roughness:rough});
 const cream=mat('#eadcc5'), inside=mat('#d9c8ad'), ginger=mat('#ad6935'), gingerLight=mat('#c9874c'), icing=mat('#fff6e7'), red=mat('#c52d35'), green=mat('#277247'), brown=mat('#5b3829'), clear=new THREE.MeshStandardMaterial({color:'#ffffff',transparent:true,opacity:.24,roughness:.15,metalness:0.0});
 const root=new THREE.Group(); scene.add(root);
 const base=new THREE.Mesh(new THREE.BoxGeometry(4.4,.28,3.05),cream); base.position.y=.16;base.castShadow=true;base.receiveShadow=true;root.add(base);
 const floor=new THREE.Mesh(new THREE.BoxGeometry(4.22,.07,2.88),inside);floor.position.y=.34;root.add(floor);
 [[4.4,.58,.16,0,.54,-1.45],[4.4,.58,.16,0,.54,1.45],[.16,.58,2.75,-2.12,.54,0],[.16,.58,2.75,2.12,.54,0]].forEach(([w,h,d,x,y,z])=>{let m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),cream);m.position.set(x,y,z);m.castShadow=true;root.add(m)});
 // Tab front
 const tab=new THREE.Mesh(new THREE.BoxGeometry(.58,.18,.08),mat('#d8c4a4'));tab.position.set(0,.55,1.55);root.add(tab);
 // Individual gingerbread panels in protective sleeves
 function panel(w,h,d,x,y,z,roof=false){const g=new THREE.Group();let b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),ginger);b.castShadow=true;g.add(b);if(roof){let stripe=new THREE.Mesh(new THREE.BoxGeometry(w*.8,.025,d+.01),icing);stripe.position.y=h*.28;g.add(stripe)}let wrap=new THREE.Mesh(new THREE.BoxGeometry(w+.045,h+.045,d+.045),clear);g.add(wrap);g.position.set(x,y,z);root.add(g);return g;}
 // Main facade and panels, lying safely in tray
 panel(1.02,.10,.76,-1.28,.49,.12);panel(.96,.10,.70,-.12,.49,-.48,true);panel(.96,.10,.70,-.12,.49,.34,true);panel(.78,.10,.62,-.12,.49,1.02);panel(.78,.10,.62,-1.27,.49,-.82);
 // House silhouette on front facade represented as raised facade plate
 const facade=new THREE.Group();const fbody=new THREE.Mesh(new THREE.BoxGeometry(.92,.075,.82),gingerLight);fbody.position.y=.0;facade.add(fbody);
 const roofL=new THREE.Mesh(new THREE.BoxGeometry(.5,.075,.42),gingerLight);roofL.rotation.y=.6;roofL.position.set(-.22,.02,-.36);facade.add(roofL);const roofR=roofL.clone();roofR.position.x=.22;roofR.rotation.y=-.6;facade.add(roofR);
 const door=new THREE.Mesh(new THREE.BoxGeometry(.18,.025,.34),brown);door.position.set(0,.05,.08);facade.add(door);const win=new THREE.Mesh(new THREE.BoxGeometry(.2,.03,.16),icing);win.position.set(.24,.055,-.17);facade.add(win);facade.position.set(-1.28,.58,.12);root.add(facade);
 // Four piping bags
 const bagColors=[icing,red,green,brown]; for(let i=0;i<4;i++){const group=new THREE.Group();let body=new THREE.Mesh(new THREE.ConeGeometry(.19,.78,4),bagColors[i]);body.rotation.z=Math.PI;body.position.y=.39;group.add(body);let tie=new THREE.Mesh(new THREE.SphereGeometry(.09,10,8),mat('#e7d8c2'));tie.position.y=.82;group.add(tie);group.position.set(1.0,.42,-1.03+i*.68);group.rotation.z=-.12;root.add(group)}
 // Topping pouches and colored edible sprinkles
 for(let i=0;i<4;i++){const g=new THREE.Group();let pouch=new THREE.Mesh(new THREE.BoxGeometry(.48,.48,.12),clear);g.add(pouch);let sticker=new THREE.Mesh(new THREE.BoxGeometry(.25,.13,.025),mat(i%2?'#b43a3d':'#f4e4ca'));sticker.position.z=.08;g.add(sticker);for(let j=0;j<7;j++){let dot=new THREE.Mesh(new THREE.SphereGeometry(.035,7,6),[red,green,mat('#f0c35d'),icing][j%4]);dot.position.set((Math.random()-.5)*.3,(Math.random()-.5)*.28,.1);g.add(dot)}g.position.set(.92,.52,.35+i*.34);root.add(g)}
 // Lid: hinge pivot and outer/interior label. Rotation is real geometry transform.
 const hinge=new THREE.Group();hinge.position.set(0,.68,-1.42);root.add(hinge);
 const lid=new THREE.Mesh(new THREE.BoxGeometry(4.4,.18,3.02),cream);lid.position.set(0,0,1.48);lid.castShadow=true;hinge.add(lid);
 const innerLabel=new THREE.Mesh(new THREE.BoxGeometry(3.35,.025,1.5),mat('#fff5e7'));innerLabel.position.set(0,.105,1.5);hinge.add(innerLabel);
 const border=new THREE.Mesh(new THREE.BoxGeometry(3.45,.02,1.6),red);border.position.set(0,.09,1.5);hinge.add(border);
 const titleBar=new THREE.Mesh(new THREE.BoxGeometry(2.8,.025,.28),green);titleBar.position.set(0,.13,1.17);hinge.add(titleBar);
 // Small gingerbread house ornament on inside label
 const mini=new THREE.Group();let mb=new THREE.Mesh(new THREE.BoxGeometry(.55,.42,.35),ginger);mini.add(mb);let mr=new THREE.Mesh(new THREE.ConeGeometry(.42,.45,4),gingerLight);mr.rotation.y=Math.PI/4;mr.position.y=.36;mini.add(mr);mini.position.set(-1.05,.16,1.65);hinge.add(mini);
 const floorPlane=new THREE.Mesh(new THREE.PlaneGeometry(200,200),mat('#f5ead9'));floorPlane.rotation.x=-Math.PI/2;floorPlane.position.y=-.01;floorPlane.receiveShadow=true;scene.add(floorPlane);
 let targetRotation=0, dragging=false,prevX=0,prevY=0,auto=true,open=false, lidTarget=0, lidAngle=0;
 const ray=renderer.domElement;ray.addEventListener('pointerdown',e=>{dragging=true;prevX=e.clientX;prevY=e.clientY;ray.setPointerCapture(e.pointerId)});ray.addEventListener('pointermove',e=>{if(!dragging)return;targetRotation+=(e.clientX-prevX)*.009;root.rotation.y=targetRotation;prevX=e.clientX;prevY=e.clientY});['pointerup','pointercancel','lostpointercapture'].forEach(n=>ray.addEventListener(n,()=>dragging=false));
 function resize(){const w=host.clientWidth,h=host.clientHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}new ResizeObserver(resize).observe(host);resize();
 function animate(){requestAnimationFrame(animate);if(auto&&!dragging)targetRotation+=.0025;root.rotation.y+=(targetRotation-root.rotation.y)*.12;lidAngle+=(lidTarget-lidAngle)*.09;hinge.rotation.x=-lidAngle;renderer.render(scene,camera)}animate();
 document.getElementById('rotateToggle').addEventListener('click',e=>{auto=!auto;e.currentTarget.textContent=auto?'Ⅱ Pausar giro':'▶ Activar giro'});
 document.getElementById('lidToggle').addEventListener('click',e=>{open=!open;lidTarget=open?1.72:0;e.currentTarget.textContent=open?'Cerrar caja':'Abrir caja'});
 document.getElementById('resetView').addEventListener('click',()=>{targetRotation=0;root.rotation.y=0;auto=true;document.getElementById('rotateToggle').textContent='Ⅱ Pausar giro'});
})();
