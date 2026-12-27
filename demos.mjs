export function demos(en){
 const t=(a,b)=>en?b:a
 const arm=`<div class="demo arm" data-arm>
  <div class="board">
   <svg viewBox="-37 -32 74 64" tabindex="0" role="group" aria-label="${t('机械臂工作区，按方向键或拖动来移动目标','Arm workspace. Drag or use arrow keys to move the target.')}">
   <defs><pattern id="grid" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M4 0H0V4" fill="none" stroke="currentColor" stroke-opacity=".12" stroke-width=".16"/></pattern></defs>
   <rect width="74" height="64" x="-37" y="-32" fill="url(#grid)"/>
   <path d="M-28 0a28 28 0 1 0 56 0a28 28 0 1 0 -56 0 M-4 0a4 4 0 1 1 8 0a4 4 0 1 1 -8 0" fill="var(--green)" fill-opacity=".065" fill-rule="evenodd" stroke="var(--green)" stroke-width=".18" stroke-dasharray="1 .7"/>
   <path d="M-35 0H35m-35 30V-30" stroke="currentColor" stroke-opacity=".35" stroke-width=".12"/>
   <g font-size="2.3" font-family="monospace" fill="currentColor"><text x="33" y="-1">x</text><text x="1" y="-29">y</text><text x="26" y="3">28</text></g>
   <g stroke-linecap="round" stroke-linejoin="round" fill="none">
   <path id="other" d="M0 0L4.48 -15.36 16 -12" stroke="var(--green)" stroke-width=".55" stroke-dasharray="1.2 1" opacity=".65"/>
   <path id="reach" stroke="var(--orange)" stroke-dasharray=".8 .7" stroke-width=".4"/>
   <path id="links" d="M0 0H16V-12" stroke="var(--ink)" stroke-width="2.55"/>
   <path id="core" d="M0 0H16V-12" stroke="var(--mint)" stroke-width="1.65"/>
   </g>
   <g fill="var(--paper)" stroke="var(--ink)" stroke-width=".5"><circle r="2.2"/><circle r=".9" fill="var(--green)"/><circle id="elbow" cx="16" r="1.9"/><circle id="tip" cx="16" cy="-12" r="1.55"/></g>
   <g id="target" transform="translate(16 -12)" stroke="var(--orange)"><circle r="2.55" stroke-width=".37" fill="none"/><circle r="1.22" fill="var(--orange)" stroke="var(--paper)" stroke-width=".28"/></g>
   </svg>
  </div>
  <div class="tools">
   <b>${t('平面二连杆','Planar arm')}</b>
   <p>${t('拖动橙色目标，或点按网格上的任意位置。','Drag the orange dot or tap the grid to move the target.')}</p>
   <div class="readings"><span>${t('目标','Target')} <output id="xy">(16, 12) cm</output></span><span>${t('肩关节','Shoulder')} <output id="shoulder">0°</output></span><span>${t('肘关节','Elbow')} <output id="joint">90°</output></span></div>
   <p id="status" role="status">${t('可达 · 两种姿态','Reachable · two poses')}</p>
   <div class="actions"><button id="flip">${t('翻转手肘','Flip elbow')}</button><button id="reset">${t('复位','Reset')}</button></div>
  </div>
 </div>`
 const range=(id,name,min,max,step,value,unit)=>`<label for="${id}">${name}<output id="${id}Out">${value} ${unit}</output></label><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${value}">`
 const camera=`<div class="demo calculator" data-camera><strong>${t('相机坐标系中的横向偏移','Lateral displacement in the camera frame')}</strong><output id="dist">30 mm</output>
 ${range('pixel',t('像素偏差','Pixel offset'),-120,120,1,40,'px')}${range('depth',t('物体深度','Depth'),150,1200,10,450,'mm')}${range('focal',t('横向焦距','Focal length'),200,1200,10,600,'px')}</div>`
 const feedback=`<div class="demo calculator" data-gain>
 <strong>${t('前 12 步的误差（毫米）','Error over 12 steps (mm)')}</strong>
 <svg viewBox="0 0 460 190" role="img" aria-label="${t('离散误差折线图','Discrete error plot')}">
 <g stroke="currentColor" stroke-opacity=".18" fill="none"><path d="M40 20H444M40 95H444M40 170H444"/></g>
 <g font-size="12" fill="currentColor" font-family="monospace"><text id="high" x="3" y="24">10</text><text x="5" y="99">0</text><text id="low" x="3" y="174">−10</text><text x="39" y="187">0</text><text x="233" y="187">6</text><text x="431" y="187">12</text></g>
 <polyline id="plot" stroke="var(--green)" stroke-width="2.4" fill="none"/><g id="points" fill="var(--green)"></g></svg>
 ${range('gain',t('每步比例 k','Step gain k'),0,2.3,.05,1.5,'')}<p id="summary" role="status"></p></div>`
 return [arm,camera,feedback]
}
