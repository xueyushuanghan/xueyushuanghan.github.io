export function notes(en,arm,camera,feedback) {
return [
{
 slug:'arm', topic:en?'Kinematics':'运动学',
 title:en?'One target, two ways to bend an arm':'同一个目标，机械臂为什么有两种抓法？',
 intro:en?'Drag a target and flip the elbow to explore the limits of a two-link arm.':'拖动目标，翻转手肘，看看两根连杆能覆盖多大的范围。',
 source:'https://motion.cs.illinois.edu/RoboticSystems/InverseKinematics.html', sourceTitle:'Robotic Systems · Inverse Kinematics',
 body:en?`<p>Put your fingertip on a spot on the table. Can you move your elbow without moving that fingertip? A simple planar robot faces a similar choice. If we only specify where the tip must land, there may be more than one way to arrange the joints.</p>
<h2>Try both configurations</h2>
<p>The first link is 16 cm long and the second is 12 cm. The base stays at the origin. Move the orange target, then flip the elbow. The dashed outline shows the other solution.</p>
${arm}
<h2>Find the elbow with two circles</h2>
<p>The elbow must be 16 cm from the base and 12 cm from the target. Draw a circle around each point using those radii. Each intersection gives one possible elbow position. At the starting target (16, 12), the elbow can be at (16, 0) or (4.48, 15.36) cm. Both triangles have the same side lengths.</p>
<p>Let <i>r</i> be the distance from the base to the target. The triangle inequality gives the full range of reachable distances.</p>
<pre>|16 − 12| ≤ r ≤ 16 + 12
       4 ≤ r ≤ 28 cm</pre>
<p>On either boundary, the two circles touch, so the solutions coincide. Inside the central hole, the longer link cannot fold back far enough. Beyond the outer circle, both links together are too short.</p>
<h2>Turn the triangle into angles</h2>
<p>Measure the shoulder angle θ₁ from the positive x-axis and the elbow angle θ₂ relative to the first link. Zero elbow angle means a straight arm. The law of cosines gives the two signs for θ₂.</p>
<pre>c = (x² + y² − 16² − 12²) / (2 × 16 × 12)
θ₂ = ±acos(c)
θ₁ = atan2(y, x) − atan2(12 sin θ₂, 16 + 12 cos θ₂)</pre>
<p>At (16, 12), the first solution gives θ₁ = 0° and θ₂ = 90°. Flip the elbow and the angles become about 73.7° and −90°. The tip stays put, but its approach direction changes. A gripper that has to stay level needs an additional orientation constraint. This demo models position only and ignores joint limits and obstacles.</p>`:
`<p>把食指按在桌面上，指尖别动，试着左右挪动手肘。换成一台只能在平面里运动的机械臂，也会遇到类似的选择。只告诉它指尖该落在哪里，往往还不能确定手肘该放在哪里。</p>
<h2>先试试翻转手肘</h2>
<p>下面这台机械臂有两根连杆，长度分别是 16 厘米和 12 厘米。底座固定在原点。把橙色目标放到圆环里，点一下「翻转手肘」，虚线画出的就是另一种姿态。</p>
${arm}
<h2>画两个圆，找到手肘</h2>
<p>手肘到肩关节的距离是 16 厘米，到目标的距离是 12 厘米。分别以肩关节和目标为圆心，按对应的长度画圆。两个圆的交点，就是手肘可以放的位置。</p>
<p>拿初始目标 (16, 12) 来说，手肘可以放在 (16, 0)，也可以放在 (4.48, 15.36)，单位都是厘米。两条路线围成的三角形，三条边一样长，朝向却不同。</p>
<p>如果用 <i>r</i> 表示底座到目标的距离，根据三角形两边之和与两边之差，就能算出机械臂够得着的范围。</p>
<pre>|16 − 12| ≤ r ≤ 16 + 12
       4 ≤ r ≤ 28 厘米</pre>
<p>把目标拖到圆环的边界，两个圆恰好相切，两种姿态合成一种。再往外，两根连杆全部伸直也够不到。往里进入中央的小圆，短杆完全折回来，仍然抵消不了长杆多出来的 4 厘米。</p>
<h2>把三角形换成关节角</h2>
<p>从水平向右开始量肩关节角 θ₁，从第一根杆的方向开始量肘关节角 θ₂。机械臂伸直时，θ₂ 等于零。用余弦定理先求出 θ₂ 的大小，正负号分别对应两种弯曲方向。</p>
<pre>c = (x² + y² − 16² − 12²) / (2 × 16 × 12)
θ₂ = ±acos(c)
θ₁ = atan2(y, x) − atan2(12 sin θ₂, 16 + 12 cos θ₂)</pre>
<p>初始目标对应的一组角度是 0° 和 90°。翻转后，角度变成约 73.7° 和 −90°。仔细看第二根连杆，两次到达目标的方向不同。如果夹爪还得保持水平，就要再加一个姿态约束。这里先只考虑末端位置，暂时忽略关节限位和障碍物。</p>`
},
{
 slug:'camera',topic:en?'Vision':'机器视觉',
 title:en?'How far is 40 pixels on the table?':'画面里偏了 40 个像素，夹爪要移多远？',
 intro:en?'Keep the pixel offset fixed and change the depth in a pinhole camera model.':'用针孔相机模型算一算，同样的像素偏差在不同深度下意味着什么。',
 source:'https://docs.opencv.org/4.13.0/d9/d0c/group__calib3d.html',sourceTitle:'OpenCV · Camera Calibration and 3D Reconstruction',
 body:en?`<p>A camera points straight down at a block on a table. The center of the block is 40 pixels to the right of the principal point. Would moving the gripper 40 millimeters bring it over the block? That depends on the depth and the camera intrinsics.</p>
<h2>Start with a similar triangle</h2>
<p>In the camera frame let X point right and Z point forward along the optical axis. Use an undistorted image. For horizontal focal length fₓ measured in pixels, principal point cₓ and image coordinate u, the pinhole projection gives</p>
<pre>u = fₓ X / Z + cₓ
X = (u − cₓ) Z / fₓ</pre>
<p>For fₓ = 600 px and Z = 450 mm, a displacement of 40 pixels corresponds to 30 mm. Keep the same pixel offset and double the depth. Now the lateral distance is 60 mm.</p>
${camera}
<h2>Why a single pixel leaves a question open</h2>
<p>A pixel specifies a ray from the camera center. Every point along that ray projects to the same pixel. Knowing the plane of the table can resolve the ambiguity for a point on the table. A block standing above the table needs its own depth.</p>
<p>For example, if the top surface is 60 mm above a table 450 mm from the camera, the actual depth is 390 mm. The offset is then 26 mm. Using the bare table as the depth reference would introduce a 4 mm error.</p>
<h2>Which way is right?</h2>
<p>This is a coordinate in the camera frame. Rotate the camera 180° around its optical axis and image right points the other way in the room. To express a target in the robot base frame, we also need the camera pose relative to the base, plus the gripper reference point. The calculator stops at the camera frame.</p>`:
`<p>相机垂直向下看着桌上的方块。方块中心在图像主点右边 40 个像素。让夹爪往右挪 40 毫米，能对准方块吗？这要看相机离方块有多远，还要看相机的内参。</p>
<h2>从相似三角形开始</h2>
<p>把相机光心当作原点，X 轴朝右，Z 轴沿着光轴朝前。先用一张已经校正畸变的图像。记横向像素坐标为 u，主点横坐标为 cₓ，以像素为单位的横向焦距为 fₓ。针孔相机的投影关系可以写成下面两行。</p>
<pre>u = fₓ X / Z + cₓ
X = (u − cₓ) Z / fₓ</pre>
<p>假设 fₓ 是 600 像素，物体深度 Z 是 450 毫米。把 40 代入，横向偏移就是 30 毫米。保持图像里的偏差不变，把深度加倍，偏移就成了 60 毫米。</p>
${camera}
<h2>一个像素还缺什么信息？</h2>
<p>从光心穿过这个像素画一条射线，射线上的点都能投影到同一个像素。已知桌面的位置，就能算出这条射线落在桌上的哪个点。可方块有高度，如果识别的是它的顶面，还得再算一次。</p>
<p>例如相机到桌面是 450 毫米，方块高 60 毫米。顶面的实际深度只有 390 毫米。把滑块调到这个位置，横向偏移就变成了 26 毫米。直接拿桌面深度来算，光这一步就会多算 4 毫米。</p>
<h2>相机的右边，是谁的右边？</h2>
<p>把相机绕光轴转 180°，图像里的右边在房间里就换了方向。上面的结果仍然在相机坐标系里。要变成机械臂能用的目标，还需要知道相机相对底座的位置和朝向，以及夹爪用哪个点来对准方块。这个小计算器只计算到相机坐标系为止。</p>`
},
{
 slug:'feedback',topic:en?'Control':'反馈控制',
 title:en?'Why does the gripper overshoot?':'每次都朝目标移动，为什么还会来回摆？',
 intro:en?'Change a single gain and watch the error shrink, oscillate or grow.':'调一调比例增益，观察误差怎样缩小、振荡，甚至越来越大。',
 source:'https://modernrobotics.northwestern.edu/nu-gm-book-resource/11-3-motion-control-with-velocity-inputs-part-1-of-3/',sourceTitle:'Modern Robotics · Motion Control with Velocity Inputs',
 body:en?`<p>Imagine a gripper starting at 0 mm with a target at 10 mm. At each sample it measures the remaining error and moves a fraction of it. If it moves half the remaining distance, its first few positions are 5, 7.5 and 8.75 mm. What happens if we ask it to move by one and a half times the error?</p>
<h2>Make the next step depend on the current error</h2>
<p>Call the position x, the target g and the fraction k. In this simplified discrete model, each commanded displacement is applied exactly before the next sample.</p>
<pre>eₙ = g − xₙ
xₙ₊₁ = xₙ + k eₙ
eₙ₊₁ = (1 − k) eₙ</pre>
${feedback}
<h2>The sign and size tell different stories</h2>
<p>At k = 1.5, the first move lands at 15 mm, missing by −5 mm. The next lands at 7.5 mm. Each error changes sign while its magnitude halves. The gripper crosses the target again and again and still converges.</p>
<p>At k = 2, the positions alternate between 0 and 20 mm. At larger values the error grows. Convergence requires |1 − k| &lt; 1, which is equivalent to 0 &lt; k &lt; 2. At k = 1 the model reaches the goal in one step.</p>
<h2>What the model leaves out</h2>
<p>The derivation assumes exact measurements and immediate motion. In a velocity controller with a fixed sample time Δt, a simple integrator gives k = Kₚ Δt. Keeping Kₚ fixed while changing Δt changes the fraction applied on each step. Real hardware also has delays, inertia and actuator limits. The interval above only describes this discrete example.</p>`:
`<p>假设夹爪从 0 毫米出发，目标在 10 毫米处。每次测一下还差多少，然后走完剩余距离的一半。前三次会落在 5、7.5、8.75 毫米。如果想快一点，每次走剩余距离的 1.5 倍，会发生什么？</p>
<h2>用这一次的误差决定下一步</h2>
<p>用 x 表示位置，g 表示目标，k 表示每一步采用的比例。在这个简化的离散模型里，假设每次给出的位移都能在下一次采样之前准确完成。</p>
<pre>eₙ = g − xₙ
xₙ₊₁ = xₙ + k eₙ
eₙ₊₁ = (1 − k) eₙ</pre>
${feedback}
<h2>误差的正负和大小要分开看</h2>
<p>把 k 调到 1.5。第一步走到 15 毫米，误差变成了 −5 毫米。第二步往回走 7.5 毫米，停在 7.5 毫米处。每走一步，误差就换一次符号，但绝对值会缩小一半。夹爪反复越过目标，仍然在收敛。</p>
<p>把 k 调到 2，夹爪会在 0 和 20 毫米之间来回摆。再往上调，误差的绝对值反而变大了。从最后一行公式也能看出来，只有 |1 − k| &lt; 1，也就是 0 &lt; k &lt; 2，误差才会趋向零。特别地，k 等于 1 时，一步就到目标。</p>
<h2>把采样时间放回来</h2>
<p>这个推导假设测量准确、动作立即完成。如果底层给的是速度指令，采样周期是 Δt，用最简单的积分模型就能得到 k = Kₚ Δt。哪怕速度控制器的比例系数 Kₚ 不动，改变采样周期也会改变每一步走的比例。</p>
<p>真实机械臂还有延迟、惯性和执行器限幅。上面的收敛区间只适用于这里的离散模型，不能直接套用到实机上。</p>`
}
]}
