const f={"MATH2-GS-000941":{body:`【四、平面第二型曲线积分（对坐…】四、平面第二型曲线积分。

【1)变力沿曲线做功】1) 变力沿曲线做功：在一个向量场——变力场中，设某质点在变力 F(x,y)=P(x,y)i+Q(x,y)j 作用下，沿着有向曲线 L 从起点 A 移动到终点 B，总共做了多少功？（这个物理背景请大家熟记，考研中常出现基于这种背景的考题。）

【微功与总功】设沿着有向曲线 L 在 M(x,y) 点移动了一个微位移 ds=dxi+dyj，将变力 F(x,y) 近似看作常力，则力在此微位移上的微功$dW=F(x,y)\\cdot ds$。于是变力 F(x,y) 沿着有向曲线 L 从起点 A 移动到终点 B 所做的总功为$W=\\int _{L} dW=\\int _{L} F(x,y)\\cdot ds=\\int _{L}(P(x,y),Q(x,y))\\cdot (\\mathrm{d}x,dy)$。

【总功的坐标形式】W=∫_L\\vec{F} d\\vec{s}=_{L}P(x,y)dx+Q(x,y)dy=_{L}P\\,dx+_{L}Q\\,dy。`},"MATH2-GS-000943":{body:`【3)性质（前提）】3) 性质。以下总假设 Γ 为空间有限长分段光滑曲线。

【性质1（积分的线性性质）】性质1（积分的线性性质）设 k₁、k₂ 为常数，则 ∫_Γ(k₁\\vec{F}_1±k₂\\vec{F}_2)·ds=k₁∫_Γ\\vec{F}_1·ds±k₂∫_Γ\\vec{F}_2·ds。

【性质2（积分的有向性）】性质2（积分的有向性）∫_{AB}\\vec{F}\\cdot ds=-\\int_{BA}\\vec{F}\\cdot ds。`},"MATH2-GS-000944":{body:`【性质3（积分的可加性）】性质3（积分的可加性）当 AC=AB+BC 时，∫_{AC}\\vec{F} ds=_{AB}\\vec{F} ds+_{BC}\\vec{F} ds。

【注】注 第二型曲线积分的“对称性”。若 L 为从起点 A 到终点 B 的有向曲线，如图18-14(a)所示。由于 L 是有向曲线，故它并不关于 y 轴对称。如图18-14(a)中的点 (x,y) 处的 ds 与点 (−x,y) 处的 ds 并不对称。

【注（续）】细致看来，将两处的 ds 作水平、垂直分解，就会发现，两处的 dx 同向，均为 dxi；dy 反向，分别为 dyj 与 −dyj。此时，若有力$F=x^{2}yj$沿 L 做功，则两处的功的微元分别为 x²y dy 与 −x²y dy，加起来即为零，故 ∮_L x²y dy=0。

【注（续）】这与数量积分（如第一型曲线积分）完全不同。因为若$f(x,y)=x^{2}y$，L 是如图18-14(b)所示的关于 y 轴对称的曲线，则 ∫_Lf(x,y)ds=∫_{L_1}x^2y\\,ds=2∫_{L_1}x^2y\\,ds。`},"MATH2-GS-000948":{body:`【例18.15 的结果】利用 $\\cos^2t=1-\\sin^2t$，积分化为 $-6\\int_0^{\\pi/2}(\\sin^4t-\\sin^6t)\\,dt=-6(3\\pi/16-5\\pi/32)=-3\\pi/16$。

【例18.16 题面】例18.16 在过点 O(0,0) 和 A(π,0) 的曲线族$y=a \\sin x$（a>0）中，求一条曲线 L，使沿该曲线从 O 到 A 的积分 ∫_L(1+y³)dx+(2x+y)dy 的值最小。

【例18.16 的解】代入 $y=a\\sin x$，对 $\\int_L 2x\\,dy$ 分部积分，且 $\\int_L y\\,dy=0$（两端的 $y$ 都为零）。于是 $I(a)=\\pi+\\frac43a^3-4a$。由 $I'(a)=4(a^2-1)$ 在 $a=1$ 处由负变正，最优曲线为 $y=\\sin x$。

【注】注 本题是一道小的综合题，主要考查平面第二型曲线积分的基本方法（化为定积分）及一元函数的最值。

【总结（命题趋势）】总结 从近几年考查的题型来看，例18.15 这种类型的题目比较容易出解答题，且具有一定区分度；例18.16 这类综合题反而不是很难，最可能出选择题。`},"MATH2-GS-000951":{body:`【例18.17 题面】例18.17 设质点在力 F=−x²yi+xy²j 作用下沿圆周$x^{2}+y^{2}=1$的顺时针方向运动一周，则 F 所做的功 W=____。

【②非封闭曲线且 ∂Q/∂x≠…】② 非封闭曲线且 ∂Q/∂x≠∂P/∂y，可补线使其封闭（加线减线）。

【补线原则】如果不是封闭曲线的曲线积分，可以考虑补一条线$C_{B}A$，使$L_{A}B+C_{B}A$构成一封闭曲线，并且使其包围的区域为单一连通区域 D，在 D 上 P(x,y) 和 Q(x,y) 具有一阶连续偏导数。

【补线法的计算式】记 $\\omega=P\\,dx+Q\\,dy$。从 $B$ 沿辅助曲线 $C_{BA}$ 回到 $A$，若闭曲线 $L_{AB}+C_{BA}$ 为区域 $D$ 的正向边界且满足格林公式的条件，则 $\\int_{L_{AB}}\\omega=\\iint_D(Q_x-P_y)\\,dx\\,dy-\\int_{C_{BA}}\\omega$。若闭曲线取负向，则二重积分项改取相反数。`},"MATH2-GS-000954":{body:`【注（奇点挖去的原理，如图18…】注 此结论的得来过程如图18-18所示。若 L 所围区域 D 内有奇点 Q，则用 L_1“挖去”它，并记挖去奇点后的阴影区域为 D'，于是 ∮_L Pdx+Qdy=\\oint_{L+L_1^{-}}Pdx+Qdy-\\oint_{L_1^{-}}Pdx+Qdy=\\iint_{D'}\\left(\\frac{\\partial Q}{\\partial x}-\\frac{\\partial P}{\\partial y}\\right)d\\sigma+\\oint_{L_1}Pdx+Qdy=\\oint_{L_1}Pdx+Qdy。

【例18.19 题面】例18.19 计算曲线积分 I=\\oint_{L}\\frac{4x-y}{4x^{2}+y^{2}}dx+\\frac{x+y}{4x^{2}+y^{2}}dy，其中 L 是 x^{2}+y^{2}=2，方向为逆时针方向。

【(3)平面曲线积分与路径无关…】(3) 平面曲线积分与路径无关——与格林公式联系紧密（若 ∂Q/∂x=∂P/∂y，则平面曲线积分为 0，也即曲线积分与路径无关）。

【①概念】① 概念 设 G 是一个区域，P(x,y) 以及 Q(x,y) 在区域 G 内具有一阶连续偏导数。如果对于 G 内任意指定的两个点 A、B 以及 G 内从点 A 到点 B 的任意两条曲线 L_1、L_2（见图18-19），等式 ∫_{L_1}Pdx+Qdy=∫_{L_2}Pdx+Qdy 恒成立，就说曲线积分 ∫_L Pdx+Qdy 在 G 内与路径无关，否则便说与路径有关。`},"MATH2-GS-000956":{body:`【若路径无关，则 ∫_{L₁}…】在以上叙述中注意到，如果曲线积分与路径无关，那么 ∫_{L_1}Pdx+Qdy=-\\int_{L_2^{-}}Pdx+Qdy。

【所以 ∫_{L₁}Pdx+Q…】所以 ∫_{L_1}Pdx+Qdy+\\int_{L_2^{-}}Pdx+Qdy=0，从而 \\oint_{L_1+L_2^{-}}Pdx+Qdy=0。

【进而 ⇒ ∬_D(∂Q/∂x…】\\oint_{L_1+L_2^{-}}Pdx+Qdy=0\\Rightarrow\\iint_{D}\\left(\\frac{\\partial Q}{\\partial x}-\\frac{\\partial P}{\\partial y}\\right)dxdy=0；若有连续偏导数，则 ∂Q/∂x=∂P/∂y。

【这里 L₁+L₂^- 是一条…】这里 L_1+L_2^{-} 是一条有向闭曲线。因此，在区域 G 内由曲线积分与路径无关可推得在 G 内沿闭曲线的曲线积分为零。反过来说，如果在区域 G 内沿任意闭曲线的曲线积分为零，也可推得在 G 内曲线积分与路径无关。由此得出结论：曲线积分 ∫_L Pdx+Qdy 在 G 内与路径无关相当于沿 G 内任意闭曲线 C 的曲线积分为零。`},"MATH2-GS-000959":{body:`【b. 按折线或用 u(终点)…】b. 按折线或用 u(终点)−u(起点) 计算积分 ∫_L Pdx+Qdy。比如 u(1,1)-u(0,0)=\\int_{(0,0)}^{(1,1)}Pdx+Qdy。

【例18.20 题面】例18.20 若曲线积分 \\int_{L}\\frac{x\\,dx-ay\\,dy}{x^{2}+y^{2}-1} 在区域 D=\\{(x,y)|x^{2}+y^{2}<1\\} 内与路径无关，则 a=____。`},"MATH2-GS-000960":{body:`【例18.20 的解（续）】则 \\frac{ P}{ y}=\\frac{-2xy}{(x^{2}+y^{2}-1)^{2}}，\\frac{ Q}{ x}=\\frac{2axy}{(x^{2}+y^{2}-1)^{2}}；由在 D 内曲线积分与路径无关，知 ∂Q/∂x=∂P/∂y；解得 a=-1。

【例18.21 题面】例18.21 设曲线积分 ∫_L xy^{2}dx+y\\varphi(x)dy 与路径无关，其中 φ(x) 具有连续的导数，且$\\varphi (0)=0$，计算 ∫_{(0,0)}^{(1,1)}xy^{2}dx+y\\varphi(x)dy 的值。`},"MATH2-GS-000961":{body:`【五、第二型曲面积分（与第二型…】五、第二型曲面积分。思考：第二型曲面积分和谁一脉相承呢？答：与第二型曲线积分一脉相承。

【1)向量场的通量（第二型曲面…】1) 向量场的通量（第二型曲面积分的背景）。

【向量场的概念】简单回顾一下向量场的概念。如果 Ω 上的每一点 M(x,y,z) 都对应着一个向量 F，那么在 Ω 上就确定了一个向量函数 F(x,y,z)=P(x,y,z)i+Q(x,y,z)j+R(x,y,z)k，它表示一个向量场。

【通量的定义】在一个向量场（比如电场、磁场或者某种不可压缩流体的速度场）中，Σ 为该场中的某一有向分片光滑曲面，并指定了曲面的外侧，则向量函数 F(x,y,z) 通过曲面 Σ 的通量（比如电场中的电通量，磁场中的磁通量，或者某流体的流量）为 ∬_Σ\\vec{F}\\cdot d\\vec{S}。`},"MATH2-GS-000962":{body:`【通量写成法向量形式】$\\iint_\\Sigma\\vec F\\cdot d\\vec S=\\iint_\\Sigma\\vec F\\cdot\\vec n\\,dS$。

【分量形式】取指定侧单位法向量 $\\vec n=(\\cos\\alpha,\\cos\\beta,\\cos\\gamma)$，令 $\\vec F=(P,Q,R)$。因为 $d\\vec S=\\vec n\\,dS$，通量也可写成 $\\iint_\\Sigma P\\,dy\\,dz+Q\\,dz\\,dx+R\\,dx\\,dy$。

【于是就引出了第二型曲面积分的…】于是就引出了第二型曲面积分的概念。

【2)概念】2) 概念 第二型曲面积分的被积函数 F(x,y,z)=P(x,y,z)i+Q(x,y,z)j+R(x,y,z)k 定义在光滑的空间有向曲面 Σ 上，其物理背景是向量函数 F(x,y,z) 通过曲面 Σ 的通量。`},"MATH2-GS-000963":{body:`【第二型曲面积分的记号】∬_ΣP(x,y,z)dydz+Q(x,y,z)dzdx+R(x,y,z)dxdy。

【由此可以看出，第二型曲面积分…】由此可以看出，第二型曲面积分是一个向量函数通过某有向曲面的通量（无几何可言），要加强和前面所学积分的横向对比，理解它们的区别和联系，不要用错或者用混了。

【3)性质（与第二型曲线积分一…】3) 性质（与第二型曲线积分一样）。以下总假设 Σ 是有向分片光滑曲面。

【性质1（积分的线性性质）】性质1（积分的线性性质）设 k_1、k_2 为常数，则 \\iint_{\\Sigma}(k_1\\vec{F}_1\\pm k_2\\vec{F}_2)\\cdot d\\vec{S}=k_1\\iint_{\\Sigma}\\vec{F}_1\\cdot d\\vec{S}\\pm k_2\\iint_{\\Sigma}\\vec{F}_2\\cdot d\\vec{S}。`},"MATH2-GS-000964":{body:`【性质2（积分的方向性）】性质2（积分的方向性）\\iint_{\\Sigma^{-}}\\vec{F}\\cdot d\\vec{S}=-\\iint_{\\Sigma}\\vec{F}\\cdot d\\vec{S}，其中 Σ^{-} 为 Σ 的另一侧。

【性质3（积分的可加性）】性质3（积分的可加性）当 Σ_1\\cup\\Sigma_2=\\Sigma，Σ_1\\cap\\Sigma_2=\\varnothing 时，\\iint_{\\Sigma}\\vec{F}\\cdot d\\vec{S}=\\iint_{\\Sigma_1}\\vec{F}\\cdot d\\vec{S}+\\iint_{\\Sigma_2}\\vec{F}\\cdot d\\vec{S}。

【注】注 第二型曲面积分的“对称性”（与第二型曲线积分类似，第二型曲面积分是没有几何上的对称性的。要说对称性，只是在计算出数量后，有一个形式上的抵消或者两倍，仅此而已）。

【注（例子）】曲面 Σ 是关于 xOz 面对称的有向曲面，设函数 Q(x,y,z)=xy^{2}z（关于 y 的偶函数），则 \\iint_{\\Sigma}Q(x,y,z)dzdx=\\iint_{\\Sigma}xy^{2}z\\,dzdx=0。`},"MATH2-GS-000968":{body:`【注】注 必须注意，上式等号左边是第二型曲面积分，∬_Σ 表明了这件事，其中 dxdy 为有向曲面微元在 xOy 平面上的投影分量；等式右边是 xOy 平面上的二重积分，∬_{D_{xy}} 表明了这件事，其中 dxdy 为二重积分的面积微元，R 中的 z 已用 Σ 的方程 z=z(x,y) 代入了，它是 x、y 的函数。两个 dxdy 虽然写法一样，但其意义不一样。其他两个第二型曲面积分的计算与此类似，请考生参照“②、③”两条自行写出。

【4)计算 Σ 转化成二重积分…】4) 计算 Σ 转化成二重积分。

【例18.22 题面】设直线 L 过点 A(−1,0,1) 与 B(0,0,0)，L 绕 z 轴旋转一周得曲面 Σ₀，计算 I=∬_Σ (e^z/√(x²+y²))dxdy，其中 Σ 是由 Σ₀、z=1、z=2 所围有界闭区域的边界曲面，取外侧。

【转换投影法】曲面能写成 $z=z(x,y)$ 时，先由偏导数求单位法向量，再检查它是否指向题目指定的一侧。`},"MATH2-GS-000969":{body:`【单位法向量】若曲面写成 $z=z(x,y)$，且一阶偏导连续，则 $\\vec n=\\pm\\frac{(-z_x,-z_y,1)}{\\sqrt{1+z_x^2+z_y^2}}$，上侧取正，下侧取负。

【其他投影方向】若 $y=y(x,z)$，则 $\\vec n=\\pm\\frac{(-y_x,1,-y_z)}{\\sqrt{1+y_x^2+y_z^2}}$。若 $x=x(y,z)$，则 $\\vec n=\\pm\\frac{(1,-x_y,-x_z)}{\\sqrt{1+x_y^2+x_z^2}}$。按题目要求检查对应分量的正负。

【例18.23 题面】已知曲面 Σ:z=√(x²+y²)，下侧为正，求其正向单位法向量。 注意圆锥顶点处没有唯一的法向量。

【例18.24 题面】若柱面 Σ:x²+y²=1 的外侧为正，求其后半柱面正向单位法向量。`},"MATH2-GS-000970":{body:`【转换投影定理】设 $\\Sigma$ 是 $z=z(x,y)$ 的图形，$z$ 有一阶连续偏导，$P,Q,R$ 在曲面上连续。取上侧时，$\\iint_{\\Sigma}P\\,dy\\,dz+Q\\,dz\\,dx+R\\,dx\\,dy=\\iint_D(-Pz_x-Qz_y+R)\\,dx\\,dy$。取下侧时右端变号，$D$ 是曲面在 $xOy$ 平面上的投影。

【其中 P=P[x,y,z(x…】其中 P=P[x,y,z(x,y)]，Q=Q[x,y,z(x,y)]，R=R[x,y,z(x,y)]。`},"MATH2-GS-000971":{body:`【注（转换投影定理的证明）】注 证 因为 \\vec{n}=“±”\\frac{1}{\\sqrt{1+z_x^{2}+z_y^{2}}}(-z_x,-z_y,1)，dS=\\sqrt{1+z_x^{2}+z_y^{2}}dxdy，并记 F=(P,Q,R)，dS=(dydz,dzdx,dxdy)，则 ∬_ΣPdydz+Qdzdx+Rdxdy=\\iint_{\\Sigma}F(x,y,z)\\cdot dS=\\iint_{\\Sigma}F(x,y,z)\\cdot n\\,dS=∬_Σ(P,Q,R)·[“±”...(−z_x,−z_y,1)]dS=“±”\\iint_{D}\\left(-P\\frac{\\partial z}{\\partial x}-Q\\frac{\\partial z}{\\partial y}+R\\right)dxdy。其中“±”的选取显然就是前述①的情形。

【例18.25 题面】例18.25 设 Σ 为曲面 z=x^{2}+y^{2}(z\\le1) 的上侧，计算曲面积分 I=\\iint_{\\Sigma}(x-1)^{3}dydz+(y-1)^{3}dzdx+(z-1)dxdy。`},"MATH2-GS-000972":{body:`【例18.25】=-\\int_{0}^{2\\pi}\\left[\\frac{1}{3}(\\cos^{4}\\theta+\\sin^{4}\\theta)+\\frac{7}{4}\\right]d\\theta=-\\frac{7\\pi}{2}-\\frac{8}{3}\\int_{0}^{\\pi/2}\\sin^{4}\\theta\\,d\\theta=-\\frac{7\\pi}{2}-\\frac{8}{3}\\times\\frac{3}{4}\\times\\frac{1}{2}\\times\\frac{\\pi}{2}=-4\\pi。

【3)高斯公式（联想格林公式）】3) 高斯公式（联想格林公式）。

【高斯公式】设空间有界闭区域 Ω 由有向分片光滑封闭曲面 Σ 围成，P(x,y,z)、Q(x,y,z)、R(x,y,z) 在 Ω 上具有一阶连续偏导数，则有公式 \\iint_{\\Sigma}Pdydz+Qdzdx+Rdxdy=\\iiint_{\\Omega}\\left(\\frac{\\partial P}{\\partial x}+\\frac{\\partial Q}{\\partial y}+\\frac{\\partial R}{\\partial z}\\right)dv，其中 Σ 是 Ω 的整个边界曲面的外侧。

【注】注 第二型曲面积分与“源”的概念是紧密联系的，所以就有了散度的概念。在空间区域上的某点处的散度是指这个点发散的程度。如果在一个空间区域上，每一点处的三个偏导数加起来都是零，那就说明每一点处的散度都是零，即这个场是没有源头的，也就是说每一点都没有发散，也没有吸收，是个安安静静的场，称之为“无源场”。如 ∬_ΣPdydz+Qdzdx+Rdxdy=0，即任何一点都是没有散度的，是个“无源场”，则 \\frac{\\partial P}{\\partial x}+\\frac{\\partial Q}{\\partial y}+\\frac{\\partial R}{\\partial z}=0。`},"MATH2-GS-000974":{body:`【※方法总结】※ 方法总结 计算三重积分时，利用好概念、对称性。

【2)非封闭曲面，且 div …】2) 非封闭曲面，且 \\mathrm{div}\\vec{F}=\\frac{\\partial P}{\\partial x}+\\frac{\\partial Q}{\\partial y}+\\frac{\\partial R}{\\partial z}\\ne0，补面使其封闭（加面减面）。

【例18.27 题面】例18.27 计算 \\iint_{\\Sigma}\\frac{x\\,dydz+(z+1)^{3}dxdy}{(x^{2}+y^{2}+z^{2})^{3/2}}，其中 Σ 为下半球面 z=-\\sqrt{1-x^{2}-y^{2}} 的上侧。

【★③封闭曲面，有奇点在其内部…】★ ③ 封闭曲面，有奇点在其内部，且除奇点外 \\mathrm{div}\\vec{F}=0，可换一个面积分（边界无须与原曲面重合）。`},"MATH2-GS-000975":{body:`【注】注 为什么可以换个面积分？\\mathrm{div}\\vec{F}=0 是指所给场无“源”，于是通过任何封闭曲面（且无奇点在其内部）的通量为 0。如图18-24所示，由于 ∬_{Σ+Σ_1}=0，于是 ∬_Σ=-∬_{Σ_1}=∬_{Σ_2}（Σ 与 Σ₁ 同向）。

【注（续，完整表述）】有时虽然所给的曲面是一张封闭曲面，法向量指的是外侧，但“在 Σ 所包围的有界闭区域 Ω 的内部有奇点，但除奇点外 P、Q、R 具有连续的一阶偏导数，且满足 \\frac{\\partial P}{\\partial x}+\\frac{\\partial Q}{\\partial y}+\\frac{\\partial R}{\\partial z}\\equiv0”，此时，可以作一封闭曲面 Σ_1\\subset\\Omega，将上述使偏导数不连续的点都包含在 Σ_1 的内部，Σ_1 的法向量指向它所包围的有界区域的外侧，则有公式 \\oint_{\\Sigma}Pdydz+Qdzdx+Rdxdy=\\oint_{\\Sigma_1}Pdydz+Qdzdx+Rdxdy。`},"MATH2-GS-000976":{body:`【该公式（承上）】\\oint_{\\Sigma}Pdydz+Qdzdx+Rdxdy=\\oint_{\\Sigma_1}Pdydz+Qdzdx+Rdxdy。如果后一积分比前一积分容易计算，就达到化难为易的目的了。

【例18.28 题面】设 Σ 是椭球面 x²/a²+y²/b²+z²/c²=1，法向量指向外侧，则 ∬_Σ (x dydz+y dzdx+z dxdy)/(x²+y²+z²)^{3/2}=（填空）。

【※方法总结】※ 方法总结 挖洞后利用高斯公式，在包围奇点的任一曲面上的积分都是相等的。

【例18.29 题面】例18.29 计算 I=\\iint_{\\Sigma}|xy|z^{2}dxdy+|x|y^{2}z\\,dydz，其中 Σ 为 z=x^{2}+y^{2} 与 z=1 所围区域 Ω 的表面，方向向外。`},"MATH2-GS-000977":{body:`【例18.29 · 分项】区域为 $x^2+y^2\\le z\\le1$，取外侧。令 $I_1=\\iint_\\Sigma\\lvert xy\\rvert z^2\\,dx\\,dy$，$I_2=\\iint_\\Sigma\\lvert x\\rvert y^2z\\,dy\\,dz$。

【计算第一项】固定 $(x,y)$ 后，上表面取正号，下表面取负号。故 $I_1=\\iint_{x^2+y^2\\le1}\\lvert xy\\rvert[1-(x^2+y^2)^2]\\,dx\\,dy$。利用四个象限的对称性并转为极坐标，得 $4\\int_0^{\\pi/2}\\sin\\theta\\cos\\theta\\,d\\theta\\int_0^1 r^3(1-r^4)\\,dr=1/4$。

【计算第二项】关于 $x=0$ 对称的两点上，被积函数相同，外法向量的 $x$ 分量互为相反数，因此 $I_2=0$。这样也避开了 $\\lvert x\\rvert$ 在零点不可导的问题。合计 $I=1/4$。`},"MATH2-GS-000978":{body:`【六、空间第二型曲线积分的计算】六、空间第二型曲线积分的计算。

【①一投二代三计算（基本方法）】① 一投二代三计算（基本方法）。

【参数化】设有向曲线 $\\Gamma$ 的参数方程为 $(x(t),y(t),z(t))$，沿曲线从 $t=\\alpha$ 走到 $t=\\beta$。则 $\\int_\\Gamma P\\,dx+Q\\,dy+R\\,dz=\\int_\\alpha^\\beta(Px'+Qy'+Rz')\\,dt$。右侧的 $P,Q,R$ 都沿曲线取值。

【2)用斯托克斯公式——将空间…】2) 用斯托克斯公式——将空间曲线积分与空间有向曲面（边界）互相转换。`},"MATH2-GS-000980":{body:`【斯托克斯公式（第二型曲面积分…】\\oint_{\\Gamma}Pdx+Qdy+Rdz=\\iint_{\\Sigma}\\begin{vmatrix}dydz & dzdx & dxdy\\\\ \\frac{\\partial}{\\partial x} & \\frac{\\partial}{\\partial y} & \\frac{\\partial}{\\partial z}\\\\ P & Q & R\\end{vmatrix}（此为第二型曲面积分形式）。

【斯托克斯公式（第一型曲面积分…】=\\iint_{\\Sigma}\\begin{vmatrix}\\cos\\alpha & \\cos\\beta & \\cos\\gamma\\\\ \\frac{\\partial}{\\partial x} & \\frac{\\partial}{\\partial y} & \\frac{\\partial}{\\partial z}\\\\ P & Q & R\\end{vmatrix}dS（此为第一型曲面积分形式），其中 \\vec{n}^{\\circ}=(\\cos\\alpha,\\cos\\beta,\\cos\\gamma) 为 Σ 的单位外法向量。

【注】注 可以证明（这里不证），公式的成立与绷在 Γ 上的曲面大小、形状无关。如图18-26所示，有 \\oint_{\\Gamma}=\\iint_{\\Sigma_1}=\\iint_{\\Sigma_2}。

【例18.30 题面】例18.30 已知曲线 L 的方程为 z=\\sqrt{2-x^{2}-y^{2}}，z=x，起点为 A(0,\\sqrt{2},0)，终点为 B(0,-\\sqrt{2},0)，计算曲线积分 I=\\int_{L}(y+z)dx+(z^{2}-x^{2}+y)dy+x^{2}y^{2}dz。`},"MATH2-GS-000981":{body:`【例18.30 · 参数化】由 $z=\\sqrt{2-x^2-y^2}$ 和 $z=x$ 得 $2x^2+y^2=2,\\ x\\ge0$。从 $A(0,\\sqrt2,0)$ 走向 $B(0,-\\sqrt2,0)$，可取 $x=z=\\cos t,\\ y=\\sqrt2\\sin t$，其中 $t$ 从 $\\pi/2$ 减到 $-\\pi/2$。

【化简】因为 $z^2-x^2=0$，且 $\\int_L x\\,dx$ 和 $\\int_L y\\,dy$ 都由两端平方差决定，故这两项为零。又 $x^2y^2\\,dz=-2\\cos^2t\\sin^3t\\,dt$，由奇偶性积分为零。

【结果】只剩下 $I=\\int_L y\\,dx=\\sqrt2\\int_{-\\pi/2}^{\\pi/2}\\sin^2t\\,dt=\\frac{\\sqrt2}2\\pi$。积分上下限体现曲线方向，反向时结果变号。`},"MATH2-GS-000983":{body:`【习题18.2】18.2 设 Σ 为球面 (x-1)^{2}+y^{2}+(z+1)^{2}=1，则 \\iint_{\\Sigma}(2x+3y+z)dS=（ ）。(A) 4π (B) 2π (C) π (D) 0

【习题18.3】18.3 设 L 是柱面 x^{2}+y^{2}=1 与平面 z=x+y 的交线，从 z 轴正向往 z 轴负向看去为逆时针方向，则曲线积分 \\oint_{L}xzdx+xdy+\\frac{y^{2}}{2}dz=（填空）。

【习题18.4】18.4 设 L 为取正向的圆 x^{2}+y^{2}=a^{2}，a>0，则曲线积分 \\oint_{L}\\frac{(e^{x^{2}}-x^{2}y)dx+(xy^{2}-\\sin y^{2})dy}{x^{2}+y^{2}}=（填空）。

【习题18.5】18.5 设 Σ 为球面 x^{2}+y^{2}+z^{2}=1，则第一型曲面积分 \\iint_{\\Sigma}x(4x-z)dS=（填空）。`},"MATH2-GS-000984":{body:`【习题18.6】设曲面 Σ:|x|+|y|+|z|=1，则 ∬_Σ(x+|y|)dS=（填空）。

【习题18.7】设 Σ 为球面 x²+y²+z²=a² 的外侧，a>0，则 ∬_Σ (1/(x²+y²+z²))(x³dydz+y³dzdx+z³dxdy)=（填空）。

【习题18.8】设 Ω 是由椭圆抛物面 z=4(x²+y²) 和平面 z=4 所围成的区域，则三重积分 ∭_Ω(x²+y²)dv=（填空）。

【习题18.9】设 L 为自点 O(0,0) 沿曲线 y=sin x 至点 A(π,0) 的有向弧段，计算平面第二型曲线积分 I=∫_L[e^x cos y+2(x+y)]dx+(−e^x sin y+3x/2)dy。`},"MATH2-GS-000985":{body:`【习题18.10】18.10 计算曲面积分 \\iint_{\\Sigma}(2x+z)dydz+z\\,dxdy，其中 Σ 为有向曲面 z=x^{2}+y^{2}(0\\le z\\le1)，其法向量与 z 轴正向夹角为锐角。

【习题18.11】18.11 设 Σ 为任意封闭曲面，I=\\iint_{\\Sigma}\\left(x-\\frac{1}{3}x^{3}\\right)dydz-\\frac{4}{3}y^{3}dzdx+\\left(3y-\\frac{1}{3}z^{3}\\right)dxdy。(1) 证明 Σ 为椭球面 x^{2}+4y^{2}+z^{2}=1 时，I 达到最大值；(2) 求 I 的最大值。

【解答18.1（B）】18.1 (B) 解 由轮换对称性可得 \\int_{L}(3x^{2}-y^{2}-z^{2})ds=\\int_{L}x^{2}ds=\\int_{L}\\frac{x^{2}+y^{2}+z^{2}}{3}ds=3\\int_{L}ds=3(2\\pi\\times3)=18\\pi。

【解答18.2（A）】18.2 (A) 解 \\iint_{\\Sigma}(2x+3y+z)dS=2\\iint_{\\Sigma}x\\,dS+3\\iint_{\\Sigma}y\\,dS+\\iint_{\\Sigma}z\\,dS，又有 \\bar{x}=\\frac{1}{S}\\iint_{\\Sigma}x\\,dS，\\bar{y}=\\frac{1}{S}\\iint_{\\Sigma}y\\,dS，\\bar{z}=\\frac{1}{S}\\iint_{\\Sigma}z\\,dS 是球面 (x-1)^{2}+y^{2}+(z+1)^{2}=1 的形心坐标公式，而球面的形心在球心 (1,0,-1) 处，故 \\iint_{\\Sigma}(2x+3y+z)dS=(2\\bar{x}+3\\bar{y}+\\bar{z})S=(2+0-1)\\times4\\pi=4\\pi。`},"MATH2-GS-000986":{body:`【解答18.3（π）方法一】18.3 π 解 方法一 将 L 的方程化为参数形式 x=\\cos t，y=\\sin t，z=\\cos t+\\sin t（0\\le t\\le2\\pi），则 \\oint_{L}xzdx+xdy+\\frac{y^{2}}{2}dz=\\int_{0}^{2\\pi}\\left[\\cos t(\\cos t+\\sin t)(-\\sin t)+\\cos t\\cdot\\cos t+\\frac{1}{2}\\sin^{2}t(-\\sin t+\\cos t)\\right]dt=\\int_{0}^{2\\pi}\\cos^{2}t\\,dt=\\int_{0}^{2\\pi}\\frac{1+\\cos2t}{2}dt=\\pi。

【解答18.3 方法二（斯托克…】方法二 记 S 是平面 z=x+y 上位于柱面 x^{2}+y^{2}=1 内的部分，则 S 在 xOy 平面上的投影为 D=\\{(x,y)|x^{2}+y^{2}\\le1\\}，平面 z=x+y 向上的单位法向量为 \\left(-\\frac{1}{\\sqrt{3}},-\\frac{1}{\\sqrt{3}},\\frac{1}{\\sqrt{3}}\\right)。`},"MATH2-GS-000987":{body:`【解答18.3 方法二（斯托克…】根据斯托克斯公式，得 \\oint_{L}xzdx+xdy+\\frac{y^{2}}{2}dz=\\iint_{S}\\begin{vmatrix}-\\frac{1}{\\sqrt{3}} & -\\frac{1}{\\sqrt{3}} & \\frac{1}{\\sqrt{3}}\\\\ \\frac{\\partial}{\\partial x} & \\frac{\\partial}{\\partial y} & \\frac{\\partial}{\\partial z}\\\\ xz & x & \\frac{y^{2}}{2}\\end{vmatrix}dS。

【解答18.3】=\\iint_{S}\\frac{1}{\\sqrt{3}}(1-x-y)dS=\\iint_{D}\\frac{1}{\\sqrt{3}}(1-x-y)\\sqrt{3}\\,dxdy=\\iint_{D}(1-x-y)dxdy=\\pi。

【解答18.4（πa²/2）】18.4 \\frac{1}{2}\\pi a^{2} 解 先将 L 的方程 x^{2}+y^{2}=a^{2} 代入，得

【解答18.4】原式=\\frac{1}{a^{2}}\\oint_{L}(e^{x^{2}}-x^{2}y)dx+(xy^{2}-\\sin y^{2})dy。`},"MATH2-GS-000988":{body:`【解答18.4】=\\frac{1}{a^{2}}\\iint_{D}(x^{2}+y^{2})dxdy=\\frac{1}{a^{2}}\\int_{0}^{2\\pi}d\\theta\\int_{0}^{a}r^{2}\\cdot r\\,dr=\\frac{1}{2}\\pi a^{2}。

【解答18.5（16π/3）分…】18.5 \\frac{16\\pi}{3} 分析 本题考查关于轮换对称性的判断。

【解答18.5 ①】① 函数 xz 在 \\Sigma 的 8 个卦限内，4 正 4 负，且对应点有相同的绝对值，故 \\iint_{\\Sigma}xz\\,dS=0。

【解答18.5 ②】② 根据轮换对称性得到 \\iint_{\\Sigma}x^{2}dS=\\iint_{\\Sigma}y^{2}dS=\\iint_{\\Sigma}z^{2}dS。`},"MATH2-GS-000989":{body:`【解答18.5 解】解 \\iint_{\\Sigma}x(4x-z)dS=\\iint_{\\Sigma}4x^{2}dS=\\frac{4}{3}\\iint_{\\Sigma}(x^{2}+y^{2}+z^{2})dS=\\frac{4}{3}\\iint_{\\Sigma}dS=\\frac{16\\pi}{3}。

【解答18.6（4√3/3）解】18.6 \\frac{4}{3}\\sqrt{3} 解 曲面 \\Sigma 对称于 yOz 平面，x 为关于 x 的奇函数，所以 \\iint_{\\Sigma}x\\,dS=0。又因 \\Sigma 关于 x、y、z 轮换对称，所以

【解答18.6】\\iint_{\\Sigma}|y|dS=\\iint_{\\Sigma}|z|dS=\\iint_{\\Sigma}|x|dS，

【解答18.6】\\iint_{\\Sigma}|y|dS=\\frac{1}{3}\\iint_{\\Sigma}(|x|+|y|+|z|)dS=\\frac{1}{3}\\iint_{\\Sigma}dS=\\frac{1}{3}A_{\\Sigma}，`},"MATH2-GS-000990":{body:`【解答18.6】其中 A_{\\Sigma} 为 \\Sigma 的面积，而 \\Sigma 由 8 块同样的等边三角形组成，每块等边三角形的边长为 \\sqrt{2}，所以

【解答18.6】A_{\\Sigma}=8\\times\\frac{1}{2}\\times(\\sqrt{2})^{2}\\times\\sin\\frac{\\pi}{3}=4\\sqrt{3}。`},"MATH2-GS-000991":{body:`【解答18.6 收尾】所以 \\iint_{\\Sigma}|y|dS=\\frac{4}{3}\\sqrt{3}，从而原式=\\frac{4}{3}\\sqrt{3}。

【解答18.7（12πa³/5…】18.7 \\frac{12}{5}\\pi a^{3} 解 记 \\Omega 是 \\Sigma 所围的空间区域，

【解答18.7】\\iint_{\\Sigma}\\frac{x^{3}dydz+y^{3}dzdx+z^{3}dxdy}{x^{2}+y^{2}+z^{2}}=\\frac{1}{a^{2}}\\iint_{\\Sigma}(x^{3}dydz+y^{3}dzdx+z^{3}dxdy)=\\frac{3}{a^{2}}\\iiint_{\\Omega}(x^{2}+y^{2}+z^{2})dxdydz=\\frac{3}{a^{2}}\\int_{0}^{2\\pi}d\\theta\\int_{0}^{\\pi}d\\varphi\\int_{0}^{a}r^{4}\\sin\\varphi\\,dr=\\frac{12}{5}\\pi a^{3}。

【解答18.8（2π/3）解】18.8 \\frac{2}{3}\\pi 解 如图18-28，积分区域 \\Omega 在 xOy 面上的投影是一个圆心在原点的单位圆，所以 \\Omega=\\{(r,\\theta,z)|0\\le r\\le1,\\ 0\\le\\theta\\le2\\pi,\\ 4r^{2}\\le z\\le4\\}。`},"MATH2-GS-000992":{body:`【解答18.8】于是 \\iiint_{\\Omega}(x^{2}+y^{2})dv=\\iiint_{\\Omega}r^{2}\\cdot r\\,dr\\,d\\theta\\,dz=\\int_{0}^{2\\pi}d\\theta\\int_{0}^{1}r^{2}\\cdot r\\,dr\\int_{4r^{2}}^{4}dz=\\int_{0}^{2\\pi}d\\theta\\int_{0}^{1}(4r^{3}-4r^{5})dr=\\frac{2}{3}\\pi。

【解答18.9 解（补线用格林…】18.9 解 补线，用格林公式。I=\\oint_{L+AO}-\\int_{AO}=-\\iint_{D}\\left(-\\frac{1}{2}\\right)dxdy-\\int_{\\pi}^{0}(e^{x}+2x)dx。

【解答18.9】=\\frac{1}{2}\\int_{0}^{\\pi}dx\\int_{0}^{\\sin x}dy-(e^{x}+x^{2})\\Big|_{\\pi}^{0}=\\frac{1}{2}\\times2-\\left[1-(e^{\\pi}+\\pi^{2})\\right]=e^{\\pi}+\\pi^{2}。

【解答18.10 解】18.10 解 以 \\Sigma_1 表示法向量指向 z 轴负向的有向平面 z=1\\,(x^{2}+y^{2}\\le1)，D 为 \\Sigma_1 在 xOy 平面上的投影区域，则 \\iint_{\\Sigma_1}(2x+z)dydz+z\\,dxdy=-\\iint_{D}dxdy=-\\pi。`},"MATH2-GS-000993":{body:`【解答18.10】设 \\Omega 表示由 \\Sigma 和 \\Sigma_1 所围成的空间区域，则由高斯公式知 \\iint_{\\Sigma+\\Sigma_1}(2x+z)dydz+z\\,dxdy=-\\iiint_{\\Omega}(2+1)dv=-3\\int_{0}^{2\\pi}d\\theta\\int_{0}^{1}r\\,dr\\int_{r^{2}}^{1}dz=-6\\pi\\int_{0}^{1}(r-r^{3})dr=-6\\pi\\left(\\frac{1}{2}-\\frac{1}{4}\\right)=-\\frac{3}{2}\\pi。

【解答18.10】因此 \\iint_{\\Sigma}(2x+z)dydz+z\\,dxdy=-\\frac{3}{2}\\pi-(-\\pi)=-\\frac{1}{2}\\pi。

【解答18.11(1) 证明】18.11 (1) 证明 根据高斯公式，I=\\iiint_{\\Omega}(1-x^{2}-4y^{2}-z^{2})dxdydz，其中 \\Omega 为 \\Sigma 所围的空间区域。`},"MATH2-GS-000994":{body:`【解答18.11(1)】使 I 最大，要求 \\Omega 是使得 1-x^{2}-4y^{2}-z^{2}\\ge0 的最大空间区域，即

【解答18.11(1)】\\Omega=\\{(x,y,z)|1-x^{2}-4y^{2}-z^{2}\\ge0\\}。

【解答18.11(1)】\\Sigma 为 \\Omega 的表面，即为椭球面 x^{2}+4y^{2}+z^{2}=1 时，I 最大。

【解答18.11(2) 解】(2) 解 由例18.5 知，I_{\\max}=\\frac{4\\pi}{15}。`},"MATH2-GS-001001":{body:`【例（x³+y³−3xy=0 …】如 x^{3}+y^{3}-3xy=0：关于 y=x 对称，令 F(x,y)=x^{3}+y^{3}-3xy，得 F(x,y)=F(y,x)。

【例（摆线关于 x=π 对称）】如 \\begin{cases}x=t-\\sin t,\\\\ y=1-\\cos t,\\end{cases} 令 t\\to2\\pi-t，得 x_{2}=(2\\pi-t)-\\sin(2\\pi-t)=2\\pi-(t-\\sin t)=2\\pi-x_{1}，y_{2}=1-\\cos(2\\pi-t)=1-\\cos t=y_{1}，即 F(x,y)=F(2\\pi-x,y)，故关于 x=\\pi 对称。

【(3) 伸缩变换①水平伸缩】(3) 伸缩变换 ① 水平伸缩：y=f(kx)(k>1) 的图像，可由 y=f(x) 的图像上每点的横坐标缩短到原来的 \\frac{1}{k} 倍且纵坐标不变得到[见图6(a)]；y=f(kx)(0<k<1) 的图像，可由 y=f(x) 的图像上每点的横坐标伸长到原来的 \\frac{1}{k} 倍且纵坐标不变得到。

【(3) 伸缩变换②垂直伸缩】(3) 伸缩变换 ② 垂直伸缩：y=kf(x)(k>1) 的图像，可由 y=f(x) 的图像上每点的纵坐标伸长到原来的 k 倍且横坐标不变得到[见图6(b)]；y=kf(x)(0<k<1) 的图像，可由 y=f(x) 的图像上每点的纵坐标缩短到原来的 k 倍且横坐标不变得到。`},"MATH2-GS-001003":{body:`【附录2 常用平面图形（附录标…】附录2 常用平面图形。

【(1) 心形线（外摆线的一种…】(1) 心形线（外摆线的一种）：r=a(1-\\cos\\theta)，r=a(1+\\cos\\theta)，r=a(1-\\sin\\theta)，r=a(1+\\sin\\theta)（a>0）。

【心形线四图对照】图 (a) r=a(1-\\cos\\theta)；(b) r=a(1+\\cos\\theta)；(c) r=a(1-\\sin\\theta)；(d) r=a(1+\\sin\\theta)。

【(2) 伯努利双纽线①】(2) 伯努利双纽线：(x^{2}+y^{2})^{2}=a^{2}(x^{2}-y^{2})，极坐标 r^{2}=a^{2}\\cos2\\theta\\ (a>0)。`},"MATH2-GS-001004":{body:`【伯努利双纽线②】(x^{2}+y^{2})^{2}=2a^{2}xy，极坐标 r^{2}=a^{2}\\sin2\\theta\\ (a>0)。

【伯努利双纽线图形】图 (a) r^{2}=a^{2}\\cos2\\theta\\ (a>0)；(b) r^{2}=a^{2}\\sin2\\theta\\ (a>0)。

【(3) 阿基米德螺线】(3) 阿基米德螺线：r=a\\theta\\ (a>0,\\ \\theta\\ge0)。

【(4) 对数螺线】(4) 对数螺线：r=e^{a\\theta}\\ (a>0)。`},"MATH2-GS-001005":{body:`【(5) 双曲螺线】(5) 双曲螺线：r\\theta=a\\ (a>0)。

【(6) 三叶玫瑰线】(6) 三叶玫瑰线：r=a\\sin3\\theta\\ (a>0)，r=a\\cos3\\theta\\ (a>0)。

【(7) 四叶玫瑰线】(7) 四叶玫瑰线：r=a\\sin2\\theta\\ (a>0)，r=a\\cos2\\theta\\ (a>0)。

【(8) 摆线（平摆线）】(8) 摆线（平摆线）：\\begin{cases}x=a(t-\\sin t),\\\\ y=a(1-\\cos t),\\end{cases}(a>0)。`},"MATH2-GS-001006":{body:"\\begin{cases}x=a(t-\\sin t),\\\\ y=a(1-\\cos t),\\end{cases}(a>0)。"},"MATH2-GS-001007":{body:`【(9) 星形线（内摆线的一种…】(9) 星形线（内摆线的一种）：\\begin{cases}x=a\\cos^{3}t,\\\\ y=a\\sin^{3}t,\\end{cases}或 x^{\\frac{2}{3}}+y^{\\frac{2}{3}}=a^{\\frac{2}{3}}\\ (a>0)。

【星形线的参数式与直角坐标式】\\begin{cases}x=a\\cos^{3}t,\\\\ y=a\\sin^{3}t,\\end{cases}或 x^{\\frac{2}{3}}+y^{\\frac{2}{3}}=a^{\\frac{2}{3}}\\ (a>0)。

【(10) 笛卡儿叶形线】(10) 笛卡儿叶形线（图形）：曲线在原点自交，形成环并沿渐近线延伸。

【笛卡儿叶形线方程】x^{3}+y^{3}-3axy=0 或 \\begin{cases}x=\\dfrac{3at}{1+t^{3}},\\\\ y=\\dfrac{3at^{2}}{1+t^{3}},\\end{cases}(a>0)。`},"MATH2-GS-001008":{body:`【附录3 常用空间图形（附录标…】附录3 常用空间图形。

【(1) 上半球面】(1) z=\\sqrt{a^{2}-x^{2}-y^{2}},\\ a>0。

【(2) 四面体平面】(2) \\frac{x}{a}+\\frac{y}{b}+\\frac{z}{c}=1,\\ a,b,c>0；x,y,z\\ge0。

【(3) 上半圆锥面】(3) z=\\sqrt{x^{2}+y^{2}}。`},"MATH2-GS-001010":{body:`【(7) 单叶双曲面】(7) \\frac{x^{2}}{a^{2}}+\\frac{y^{2}}{b^{2}}-\\frac{z^{2}}{c^{2}}=1。

【(8) 双叶双曲面】(8) \\frac{x^{2}}{a^{2}}+\\frac{y^{2}}{b^{2}}-\\frac{z^{2}}{c^{2}}=-1。

【(9) 星形曲面】(9) \\sqrt{x}+\\sqrt{y}+\\sqrt{z}=\\sqrt{a},\\ a>0。

【(10) 双曲抛物面（马鞍面…】(10) z=xy。`},"MATH2-GS-001011":{body:`【(11) 由 {z=xy; …】\\begin{cases}z=xy,\\\\ y=x,\\\\ x=1,\\\\ z=0\\end{cases}围成的区域。

【(12) 由 {z=xy; …】\\begin{cases}z=xy,\\\\ x+y=1,\\\\ z=0\\end{cases}围成的区域。

【(13) 由 {z=xy; …】\\begin{cases}z=xy,\\\\ x^{2}+y^{2}=a^{2}(a>0)\\end{cases}围成的区域。

【(14) 由 {z=x²+y…】\\begin{cases}z=x^{2}+y^{2},\\\\ z=1-x^{2}\\end{cases}围成的区域。`},"MATH2-GS-001012":{body:`【(15) 由 {x²+y²=…】\\begin{cases}x^{2}+y^{2}=1,\\\\ z=1-x^{2}\\end{cases}围成的区域。

【(16) 圆锥面】x^{2}+(y-z)^{2}=(1-z)^{2},\\ 0\\le z\\le1。

【(17) 由 {z=x²+y…】\\begin{cases}z=x^{2}+y^{2},\\\\ x^{2}+(y-1)^{2}=1\\end{cases}围成的区域。

【(18) 由 {z=2(x²…】\\begin{cases}z=2(x^{2}+y^{2}),\\\\ x^{2}+y^{2}=x,\\\\ x^{2}+y^{2}=2x,\\\\ z=0\\end{cases}围成的区域。`},"MATH2-GS-001013":{body:`【附录4 重要公式（附录标题，…】附录4 重要公式。

【三角函数常用公式·诱导公式（…】★小结：\\sin\\left(\\frac{\\pi}{2}\\pm\\alpha\\right)=\\cos\\alpha，\\sin(\\pi\\pm\\alpha)=\\mp\\sin\\alpha，\\cos\\left(\\frac{\\pi}{2}\\pm\\alpha\\right)=\\mp\\sin\\alpha，\\cos(\\pi\\pm\\alpha)=-\\cos\\alpha，这 8 个公式要熟记于心。

【诱导公式表】诱导公式表：\\theta=\\frac{\\pi}{2}-\\alpha,\\frac{\\pi}{2}+\\alpha,\\pi-\\alpha,\\pi+\\alpha,\\frac{3\\pi}{2}-\\alpha,\\frac{3\\pi}{2}+\\alpha,2\\pi-\\alpha 时，\\sin\\theta,\\cos\\theta,\\tan\\theta,\\cot\\theta 的取值见原表（如 \\sin(\\frac{\\pi}{2}-\\alpha)=\\cos\\alpha，\\cos(\\pi+\\alpha)=-\\cos\\alpha，\\tan(\\frac{3\\pi}{2}-\\alpha)=\\cot\\alpha）。

【注(1) 奇变偶不变，符号看…】注 (1) 如上表所示，奇变偶不变，符号看象限（因任一角度均可表示为 \\frac{k\\pi}{2}+\\alpha，k\\in\\mathbb{Z}，|\\alpha|\\le\\frac{\\pi}{4}，故 k 为奇数时得角 \\alpha 的异名函数值，k 为偶数时得角 \\alpha 的同名函数值，然后在前面加上一个把角 \\alpha 看成锐角时原函数值的符号）。`},"MATH2-GS-001014":{body:`【倍角公式】\\sin2\\alpha=2\\sin\\alpha\\cos\\alpha，\\cos2\\alpha=\\cos^{2}\\alpha-\\sin^{2}\\alpha=1-2\\sin^{2}\\alpha=2\\cos^{2}\\alpha-1，

【三倍角公式】\\sin3\\alpha=-4\\sin^{3}\\alpha+3\\sin\\alpha，\\cos3\\alpha=4\\cos^{3}\\alpha-3\\cos\\alpha。`},"MATH2-GS-001015":{body:`【tan2α=2tanα/(1…】an2\\alpha=\\frac{2\\tan\\alpha}{1-\\tan^{2}\\alpha}，\\cot2\\alpha=\\frac{\\cot^{2}\\alpha-1}{2\\cot\\alpha}。

【半角公式（降幂公式）】\\sin^{2}\\frac{\\alpha}{2}=\\frac{1}{2}(1-\\cos\\alpha)，\\cos^{2}\\frac{\\alpha}{2}=\\frac{1}{2}(1+\\cos\\alpha)，（降幂公式）

【半角】\\sin\\frac{\\alpha}{2}=\\pm\\sqrt{\\frac{1-\\cos\\alpha}{2}}，\\cos\\frac{\\alpha}{2}=\\pm\\sqrt{\\frac{1+\\cos\\alpha}{2}}。

【tan(α/2)=(1−co…】an\\frac{\\alpha}{2}=\\frac{1-\\cos\\alpha}{\\sin\\alpha}=\\frac{\\sin\\alpha}{1+\\cos\\alpha}=\\pm\\sqrt{\\frac{1-\\cos\\alpha}{1+\\cos\\alpha}}。`},"MATH2-GS-001016":{body:`【cot(α/2)=sinα/…】\\cot\\frac{\\alpha}{2}=\\frac{\\sin\\alpha}{1-\\cos\\alpha}=\\frac{1+\\cos\\alpha}{\\sin\\alpha}=\\pm\\sqrt{\\frac{1+\\cos\\alpha}{1-\\cos\\alpha}}。

【和差公式】\\sin(\\alpha\\pm\\beta)=\\sin\\alpha\\cos\\beta\\pm\\cos\\alpha\\sin\\beta，\\cos(\\alpha\\pm\\beta)=\\cos\\alpha\\cos\\beta\\mp\\sin\\alpha\\sin\\beta。

【tan(α±β)=(tanα…】an(\\alpha\\pm\\beta)=\\frac{\\tan\\alpha\\pm\\tan\\beta}{1\\mp\\tan\\alpha\\tan\\beta}，\\cot(\\alpha\\pm\\beta)=\\frac{\\cot\\alpha\\cot\\beta\\mp1}{\\cot\\beta\\pm\\cot\\alpha}。

【积化和差公式】\\sin\\alpha\\cos\\beta=\\frac{1}{2}[\\sin(\\alpha+\\beta)+\\sin(\\alpha-\\beta)]，\\cos\\alpha\\sin\\beta=\\frac{1}{2}[\\sin(\\alpha+\\beta)-\\sin(\\alpha-\\beta)]，\\cos\\alpha\\cos\\beta=\\frac{1}{2}[\\cos(\\alpha+\\beta)+\\cos(\\alpha-\\beta)]，\\sin\\alpha\\sin\\beta=-\\frac{1}{2}[\\cos(\\alpha+\\beta)-\\cos(\\alpha-\\beta)]。`},"MATH2-GS-001017":{body:`【和差化积公式】\\sin\\alpha+\\sin\\beta=2\\sin\\frac{\\alpha+\\beta}{2}\\cos\\frac{\\alpha-\\beta}{2}，\\sin\\alpha-\\sin\\beta=2\\sin\\frac{\\alpha-\\beta}{2}\\cos\\frac{\\alpha+\\beta}{2}，\\cos\\alpha+\\cos\\beta=2\\cos\\frac{\\alpha+\\beta}{2}\\cos\\frac{\\alpha-\\beta}{2}，\\cos\\alpha-\\cos\\beta=-2\\sin\\frac{\\alpha+\\beta}{2}\\sin\\frac{\\alpha-\\beta}{2}。

【万能公式】若 u=\\tan\\frac{x}{2}（-\\pi<x<\\pi），则 \\sin x=\\frac{2u}{1+u^{2}}，\\cos x=\\frac{1-u^{2}}{1+u^{2}}。

【一元二次方程基础】一元二次方程 ax^{2}+bx+c=0(a\\ne0)；判别式 \\Delta=b^{2}-4ac。

【Δ≥0 时方程有两个实根 x…】\\Delta\\ge0，方程有两个实根 x_{1,2}=\\frac{-b\\pm\\sqrt{b^{2}-4ac}}{2a}；\\Delta<0，方程有两个共轭的复根 x_{1,2}=\\frac{-b\\pm\\sqrt{4ac-b^{2}}\\,i}{2a}。`},"MATH2-GS-001018":{body:"③ 根与系数的关系（韦达定理）x_{1}+x_{2}=-\\frac{b}{a}，x_{1}x_{2}=\\frac{c}{a}。"},"MATH2-GS-001019":{body:`【因式分解公式①–④】① (a+b)^{2}=a^{2}+2ab+b^{2}；② (a-b)^{2}=a^{2}-2ab+b^{2}；③ (a+b)^{3}=a^{3}+3a^{2}b+3ab^{2}+b^{3}；④ (a-b)^{3}=a^{3}-3a^{2}b+3ab^{2}-b^{3}。

【因式分解公式⑤–⑦】⑤ a^{2}-b^{2}=(a+b)(a-b)；⑥ a^{3}-b^{3}=(a-b)(a^{2}+ab+b^{2})；⑦ a^{3}+b^{3}=(a+b)(a^{2}-ab+b^{2})。

【因式分解公式⑧–⑨】⑧ a^{n}-b^{n}=(a-b)(a^{n-1}+a^{n-2}b+\\cdots+ab^{n-2}+b^{n-1})(n 是正整数)；⑨ n 为正奇数时，a^{n}+b^{n}=(a+b)(a^{n-1}-a^{n-2}b+\\cdots-ab^{n-2}+b^{n-1})。

【二项式定理】(a+b)^{n}=\\sum_{k=0}^{n}C_{n}^{k}a^{n-k}b^{k}=a^{n}+na^{n-1}b+\\frac{n(n-1)}{2!}a^{n-2}b^{2}+\\cdots+\\frac{n(n-1)\\cdots(n-k+1)}{k!}a^{n-k}b^{k}+\\cdots+nab^{n-1}+b^{n}。`},"MATH2-GS-001026":{body:`【图2】图2 \\operatorname{ch}x 与 \\operatorname{sh}x 的图像：\\operatorname{ch}x 是 y=\\frac{1}{2}e^{x} 与 y=\\frac{1}{2}e^{-x} 之和（最低点 (0,1)），\\operatorname{sh}x 是二者之差。

【th x=sh x/ch x…】\\operatorname{th}x=\\frac{\\operatorname{sh}x}{\\operatorname{ch}x}。当 x 从 0 变大时，\\operatorname{sh}x、\\operatorname{ch}x 都取正值，且 \\operatorname{ch}x>\\operatorname{sh}x，故 x>0 时 \\operatorname{th}x 的值总是介于 0 与 1 之间；并且当 x 很大时，\\operatorname{th}x 很接近于 1。由此容易画出右半平面部分，再根据曲线关于原点的对称性画出整个图形（见图3）。

【图3】图3 y=\\operatorname{th}x 的图像：过原点，水平渐近线 y=\\pm1，关于原点对称。

【(2) 关系式】\\operatorname{ch}^{2}x-\\operatorname{sh}^{2}x=1，e^{x}=\\operatorname{ch}x+\\operatorname{sh}x，e^{-x}=\\operatorname{ch}x-\\operatorname{sh}x。`},"MATH2-GS-001034":{body:`【用“⇔”连接命题 A 与命题…】用“⇔”连接命题 A 与命题 B，称为等价，于是 A 与 B 的相互转化，即等价变形。

【(1) 定义法】定义法说，用 A 定义 B，则 B⇔A。给出 B，回归定义 A，这是最基本的方法。

【如 lim_{x→x₀} f…】如 \\lim_{x\\to x_{0}}f(x)=0，用定义：任给 \\varepsilon>0，存在 \\delta>0，当 0<|x|<\\delta 时，恒有 |f(x)|<\\varepsilon，按题意取 \\delta。

【注例】注例 设 f(x) 具有一阶连续导数，且 \\lim_{x\\to+\\infty}[x-f(x)]=0，f(1)<1，证明：(1) 存在 \\xi>1，使得 |\\xi-f(\\xi)|<1-f(1)；(2) 存在 \\eta>1，使得 f'(\\eta)>1。`},"MATH2-GS-001035":{body:`【如①】① 给出 f(x) 在 x=x_{0} 处连续，且 \\lim_{x\\to x_{0}}\\frac{f(x)}{x-x_{0}}=a，则 \\lim_{x\\to x_{0}}f(x)=0=f(x_{0})，于是 f'(x_{0})=\\lim_{x\\to x_{0}}\\frac{f(x)-f(x_{0})}{x-x_{0}}=a。

【如②】② 给出 f(x) 在 x=x_{0} 的某邻域内一阶可导，且 \\lim_{x\\to x_{0}}\\frac{f(x)}{(x-x_{0})^{2}}=a，则 \\lim_{x\\to x_{0}}f(x)=0=f(x_{0})，于是 f'(x_{0})=\\lim_{x\\to x_{0}}\\frac{f(x)}{(x-x_{0})^{2}}(x-x_{0})=a\\cdot0=0。

【如③】③ 给出可导函数 f(x) 在 x=x_{0} 处的切线方程为 y=g(x)，则 f(x_{0})=g(x_{0})，f'(x_{0})=g'(x_{0})。进一步，若 f'(x)>0，且令 F(x)=f(x)-g(x)，则有 F'(x_{0})=f'(x_{0})-g'(x_{0})=0，F''(x_{0})=f''(x_{0})>0，所以 x=x_{0} 为 F(x) 的极小值点。

【如④】④ 给出可导函数 f(x) 与 g(x) 在 x=x_{0} 处相切，则 f(x_{0})=g(x_{0})，f'(x_{0})=g'(x_{0})。进一步，若 f'(x)>0，g'(x)<0，且令 F(x)=f(x)-g(x)，则有 F'(x_{0})=f'(x_{0})-g'(x_{0})=0，F''(x_{0})=f''(x_{0})-g''(x_{0})>0，所以 x=x_{0} 为 F(x) 的极小值点。`},"MATH2-GS-001036":{body:`【(2) 公式法】(2) 公式法 数学公式是用数学思想与方法已经得出的解决问题的简便数学表达。一方面，要注意公式的特征（也就是说，这个数学表达式的独特性在哪里？此独特性就指问题思考的方向）；另一方面，要注意公式的成立条件（也就是说，这个数学表达式在什么条件下使用？对成立条件的思考，可加强对解题方向的把握）。

【如】如：f(x)=f(0)+f'(0)x+\\frac{f''(0)}{2}x^{2}+\\cdots

【泰勒展开式的独特性就在于它用…】泰勒展开式的独特性就在于它用函数在 x=0 处的各阶导数值来近似表示 x=0 附近的值，形式上联系了 f(x) 与 f^{(n)}(x)，n\\ge2。独特性的成立条件是“n 阶可导，n\\ge2”，更可确认用泰勒公式。

【(3) 换元法】(3) 换元法 引入新元，代换掉旧元，使问题在形式或表述上简单化、规范化和常规化，从而解决问题。`},"MATH2-GS-001037":{body:`【1 复杂部分代换】正如前述，引入新元，使表达式简单，易于处理，如计算 \\int\\ln\\left(1+\\sqrt{\\frac{1+x}{x}}\\right)dx，令 t=\\ln\\left(1+\\sqrt{\\frac{1+x}{x}}\\right)，即可打开局面。

【2 平移换元法】2 平移换元法 宏观上，若 x\\to1，令 t=x-1，则 t\\to0；微观上，若 a<b，则令 c=a+\\varepsilon(0<\\varepsilon<b-a)，于是有 a<a+\\varepsilon<b。当 b-a 很小时，可称“见缝插针”，此法常用于研究局部性质。

【3 消元换元法（目的在于消元…】3 消元换元法 目的在于消元。a. 若 x_{1}>x_{2}，可令 x_{1}=x_{2}+t，t>0，则 x_{1}x_{2}=(x_{2}+t)x_{2}。

【3 消元换元法 b. 若 x…】b. 若 x_{1}>x_{2}>0，可令 x_{1}=tx_{2}，t>1，则 x_{1}x_{2}=tx_{2}^{2}。`},"MATH2-GS-001038":{body:`【4 零和换元法】当 x_{1}+x_{2}=a 时，令 x_{1}=\\frac{a}{2}+t，x_{2}=\\frac{a}{2}-t。

【4 零和换元法】当 2x+y=1 时，令 2x=\\frac{1}{2}+t，y=\\frac{1}{2}-t。

【4 零和换元法】当 x+y+z=1 时，令 x=\\frac{1}{3}+t_{1}，y=\\frac{1}{3}+t_{2}，z=\\frac{1}{3}-t_{1}-t_{2}。

【注】注 多说一句，对数学一、数学三的读者，看到 x+y+z=1，可否想到概率的归一性？如下的注例：设 x,y,z 均大于 0，且 x+y+z=1，证明 \\frac{4}{x}+\\frac{1}{y}+\\frac{1}{z}\\ge16。`},"MATH2-GS-001039":{body:`【注例的证】证 设随机变量 X 的分布为 P\\left\\{X=\\frac{2}{x}\\right\\}=x，P\\left\\{X=\\frac{1}{y}\\right\\}=y，P\\left\\{X=\\frac{1}{z}\\right\\}=z，则有 EX=x\\cdot\\frac{2}{x}+y\\cdot\\frac{1}{y}+z\\cdot\\frac{1}{z}=4，E(X^{2})=x\\cdot\\frac{4}{x^{2}}+y\\cdot\\frac{1}{y^{2}}+z\\cdot\\frac{1}{z^{2}}=\\frac{4}{x}+\\frac{1}{y}+\\frac{1}{z}；由于 DX=E(X^{2})-(EX)^{2}\\ge0，因此 \\frac{4}{x}+\\frac{1}{y}+\\frac{1}{z}\\ge16。

【4 消抵换元法】当 x_{1}x_{2}=a^{2} 时，令 x_{1}=ta，x_{2}=\\frac{a}{t}。

【(4) 相消法】加减相消法、乘除相消法和错位相消法是相消法的三种情形。（4）相消法 ① 加减相消法：裂项为 a_{n}-a_{n-1}；创造 a_{n-1}-a_{n}=f(n)，然后得 a_{n-1}=a_{n-1}-a_{n}+a_{n}-a_{n-1}+\\cdots+a_{2}-a_{1}+a_{1}。本质上是通分的逆运算，形式上作同形分解。

【裂项示例】rac{1}{n(n+k)}=\\frac{1}{k}\\left(\\frac{1}{n}-\\frac{1}{n+k}\\right)。`},"MATH2-GS-001040":{body:`【裂项示例】rac{1}{(2n+1)(2n-1)}=\\frac{1}{2}\\left(\\frac{1}{2n-1}-\\frac{1}{2n+1}\\right)，\\frac{1}{n(n+1)(n+2)}=\\frac{1}{2}\\left[\\frac{1}{n(n+1)}-\\frac{1}{(n+1)(n+2)}\\right]，\\frac{e^{n}(e-1)}{(1-e^{n})(e-e^{n})}=\\frac{e^{n}(e-1)}{(e^{n}-1)(e^{n+1}-1)}=\\frac{1}{e^{n}-1}-\\frac{1}{e^{n+1}-1}。

【在思想上还可与其它法则和对数…】rac{1}{\\sqrt{n+1}+\\sqrt{n}}=\\sqrt{n+1}-\\sqrt{n}；\\ln\\left(1+\\frac{1}{n}\\right)=\\ln(n+1)-\\ln n；关键就是有同形分解的意识和办法，如 \\frac{2^{n}}{(1-2^{n})(2-2^{n})}=\\frac{2^{n}}{(2^{n}-1)(2^{n+1}-1)}=\\frac{1}{2^{n}-1}-\\frac{1}{2^{n+1}-1}。`},"MATH2-GS-001041":{body:`【又如 a_{n+1}/n=a…】又如 \\frac{a_{n+1}}{n}=\\frac{a_{n}}{(n+1)(na_{n}+1)}，a_{1}=\\frac{1}{2}，则 (n+1)a_{n+1}=\\frac{na_{n}}{na_{n}+1}，即 \\frac{1}{(n+1)a_{n+1}}=\\frac{1}{na_{n}}+1，故 \\frac{1}{na_{n}}=(n-1)+2=n+1，于是 a_{n}=\\frac{1}{n(n+1)}。

【② 乘除相消法】② 乘除相消法：创造 \\frac{a_{n}}{a_{n-1}}=f(n)，然后得 a_{n}=\\frac{a_{n}}{a_{n-1}}\\cdot\\frac{a_{n-1}}{a_{n-2}}\\cdots\\frac{a_{2}}{a_{1}}\\cdot a_{1}。

【乘除相消示例】如 a_{n}=(n-1)a_{n-1}+\\cdots+3a_{2}+2a_{1}，a_{1}=1，n\\ge2，则 a_{n+1}-a_{n}=na_{n}，\\frac{a_{n+1}}{a_{n}}=n+1，故 a_{n}=\\frac{a_{n}}{a_{n-1}}\\cdot\\frac{a_{n-1}}{a_{n-2}}\\cdots\\frac{a_{2}}{a_{1}}=n(n-1)\\cdots3\\cdot2，且 a_{2}=a_{1}=1，得 a_{n}=\\frac{n!}{2}。

【(5) 同除法或解方程法①】(5) 同除法或解方程法 ① 形如 a_{n+1}=ka_{n}+f(n)(k\\ne0,1)\\Rightarrow\\frac{a_{n+1}}{k^{n+1}}=\\frac{a_{n}}{k^{n}}+\\frac{f(n)}{k^{n+1}}，得 \\left\\{\\frac{a_{n}}{k^{n}}\\right\\}。`},"MATH2-GS-001042":{body:`【例1】例1 设数列 \\{a_{n}\\} 满足 a_{n+1}=2a_{n}+2^{n+2}，a_{1}=2，求 a_{n} 的表达式。

【例1 解】解 由题设可知 \\frac{a_{n+1}}{2^{n+1}}=\\frac{a_{n}}{2^{n}}+2\\Rightarrow\\frac{a_{n+1}}{2^{n+1}}-\\frac{a_{n}}{2^{n}}=2；因此 \\left\\{\\frac{a_{n}}{2^{n}}\\right\\} 是以 1 为首项，2 为公差的等差数列，则 \\frac{a_{n}}{2^{n}}=1+2(n-1)=2n-1，故 a_{n}=2^{n}(2n-1)。

【如例1 中 a_{n+1}−…】如例1 中，a_{n+1}-2a_{n}=4\\cdot2^{n}，则 a_{n}=C\\cdot2^{n}+n\\cdot2^{n}\\cdot D。又 a_{1}=2，有 a_{2}=2a_{1}+2^{3}=12，因此有…`},"MATH2-XD-000005":{body:`【②点积运算例】如$\\alpha =[-1,1]$，$\\beta =[0,-1]$，则 ⟨α,β⟩=-1×0+1×(-1)=-1。

【一行乘一列】行向量与列向量长度相等时，对应分量相乘后求和。例如 $[a_1,a_2]\\begin{bmatrix}b_1\\\\b_2\\end{bmatrix}=a_1b_1+a_2b_2$。

【一行乘多列】对右矩阵的每一列分别计算，得 $[a_1,a_2]\\begin{bmatrix}b_1&c_1\\\\b_2&c_2\\end{bmatrix}=[a_1b_1+a_2b_2,\\ a_1c_1+a_2c_2]$。

【多行乘一列】对左矩阵的每一行分别计算，得 $\\begin{bmatrix}a_1&a_2\\\\b_1&b_2\\end{bmatrix}\\begin{bmatrix}c_1\\\\c_2\\end{bmatrix}=\\begin{bmatrix}a_1c_1+a_2c_2\\\\b_1c_1+b_2c_2\\end{bmatrix}$。`},"MATH2-XD-000006":{body:`【多行乘多列】设 $A$ 为 $m\\times n$ 矩阵，$B$ 为 $n\\times p$ 矩阵，则 $C=AB$ 为 $m\\times p$ 矩阵。用 $A$ 的第 $i$ 行与 $B$ 的第 $j$ 列相乘，得到 $c_{ij}=\\sum_{k=1}^n a_{ik}b_{kj}$。

【二阶情形】$\\begin{bmatrix}a_1&a_2\\\\b_1&b_2\\end{bmatrix}\\begin{bmatrix}c_1&d_1\\\\c_2&d_2\\end{bmatrix}=\\begin{bmatrix}a_1c_1+a_2c_2&a_1d_1+a_2d_2\\\\b_1c_1+b_2c_2&b_1d_1+b_2d_2\\end{bmatrix}$。`},"MATH2-XD-000008":{body:`【表达信息 2】表达信息 2：假设一个人投篮两次，投中记为 1，未投中记为 0，卡在篮筐上记为 -1，则矩阵 \\begin{bmatrix}1&0\\\\0&-1\\end{bmatrix} 也可理解为：1,0 代表一个人投篮，第一次投中，第二次未投中；0,-1 代表第一次未投中，第二次卡在篮筐上。

【需要注意的是】需要注意的是：矩阵中数的位置不能随便改动，否则会影响信息的表达。

【如矩阵 [40 15; 12…】如 \\begin{bmatrix}40&15\\\\12&8\\end{bmatrix}（商品价格、卡路里）可赋予如下信息。`},"MATH2-XD-000032":{body:`【几何上理解】几何上理解：一个平行六面体的体积可以拆成两个平行六面体的体积之和。易错：|A+B|\\neq|A|+|B|。

【拓展】拓展：注意与矩阵作区分。\\begin{bmatrix}1+2&3+4\\\\5+6&7+8\\end{bmatrix}=\\begin{bmatrix}1&3\\\\5&7\\end{bmatrix}+\\begin{bmatrix}2&4\\\\6&8\\end{bmatrix}，但 \\begin{vmatrix}1+2&3+4\\\\5+6&7+8\\end{vmatrix}\\neq\\begin{vmatrix}1&3\\\\5&7\\end{vmatrix}+\\begin{vmatrix}2&4\\\\6&8\\end{vmatrix}（两行同时拆开不成立）。

【性质5】性质5：行列式中两行（列）互换，行列式变号。注：上述运算称为“互换”性质。若 |A| 的某行（列）互换 n 次，则行列式的值变为 (-1)^{n}|A|。示例：\\begin{vmatrix}1&2\\\\2&3\\end{vmatrix}=-1（负向面积），如图 1-14(a) 所示；互换 1、2 行后 \\begin{vmatrix}2&3\\\\1&2\\end{vmatrix}=1（正向面积），如图 1-14(b) 所示。`},"MATH2-GS-000001":{body:`【函数的定义】设 x 与 y 是两个变量，D 是一个给定的数集，若对于每一个 x∈D，按照一定的法则 f，有一个确定的 y 值与之对应，则称 y 为 x 的函数，记作 y=f(x)，称 x 为自变量，y 为因变量，称数集 D 为此函数的定义域，定义域一般由实际背景中变量的具体意义或者函数对应法则的要求确定，称 {f(x)|x∈D} 为值域。

【单值与一一对应】函数的单值性要求每个定义域内的自变量恰好对应一个函数值。一一映射还要求不同自变量的函数值不同。例如 $f(x)=x^2$ 在实数集上满足单值性，但 $f(-1)=f(1)$，所以它在实数集上不是一一映射。把定义域限制为 $[0,+\\infty)$ 后，它是一一映射。

【铅垂线法判断单值函数】数与形：如何判断一个函数是单值还是多值呢？数与形是辩证统一的关系，用铅垂线法——作铅垂线，若任一条铅垂线与 f(x) 至多有一个交点，则 f(x) 为单值函数。`},"MATH2-XD-000119":{body:`【初等变换的由来（类比初等函数…】矩阵作用在一个向量或者一个矩阵上，相当于一个对应法则。这个“对应法则”在代数学里是怎样提出来的呢？实际上，就像高等数学里学初等函数一样，初等函数是由基本初等函数（如幂函数、指数函数、对数函数、三角函数、反三角函数）经过有限次的四则运算或有限次的函数复合所构成，并可以用一个解析式表示的函数。那么，初等变换就是代数学里的对应法则，它也有最基本的三种初等变换。

【三种初等行（列）变换】①一个非零常数乘矩阵的某一行（列）；（2）互换矩阵中某两行（列）的位置；（3）将矩阵的某一行（列）的 k 倍加到另一行（列）。以上三种变换称为矩阵的初等行（列）变换，且分别称为倍乘、互换、倍加初等行（列）变换。

【注（用途区分）】注：不要把矩阵的初等变换与矩阵的运算相混，也不要与行列式的性质、运算相混。要掌握矩阵的初等变换，应能熟练地用来求秩（行、列变换可混用），求逆矩阵（只用行或只用列变换），求线性方程组的解（只能用行变换）。

【初等矩阵的定义】②初等矩阵的定义：由单位矩阵经过一次初等变换得到的矩阵称为初等矩阵，以 3 阶矩阵为例。`},"MATH2-GS-000947":{body:`【题面】例18.15 设 D 是由曲线$L:x=\\cos ^{3}t$，$y=\\sin ^{3}t$（$0\\le t\\le 2\\pi$）与 x 轴所围平面有界区域在第一、二象限的部分，∂D 为其边界，取逆时针方向，计算 ∮_{∂D}|x|dy+|y|dx。

【分析】从物理背景出发，在边界线上做功，分为 3 段进行处理，其中 F=|y|i+|x|j。

【解】如图18-15所示，对于曲线 L₁、L₂，在水平方向上，由于点 (x,y) 和点 (−x,y) 处的功的微元均为 |y|(−dx)，则 |y|(−dx)+|y|(−dx)=−2y\\,dx；在铅直方向上，功的微元分别为 |x|dy 与 |x|(−dy)，则 |x|dy+|x|(−dy)=0。对于曲线 L₃：y=0，x 从 −1→1，于是 ∫_{L₃}|x|dy+|y|dx=0。

【计算】左右两段的 $\\lvert x\\rvert\\,dy$ 相消。上半弧从右向左，故积分为 $-2\\int_0^1 y\\,dx$。第一象限取 $x=\\cos^3t,\\ y=\\sin^3t$，得到 $-6\\int_0^{\\pi/2}\\sin^4t\\cos^2t\\,dt=-3\\pi/16$。`},"MATH2-GS-000967":{body:`【c. 假设已知“b”剖分好了…】c. 假设已知“b”剖分好了，不妨将剖分之后的曲面片仍记为 Σ，此时将 Σ 的方程写成 z=z(x,y) 的形式（只有投影到 xOy 平面上的投影点不重合时，Σ 的方程才能写成 z=z(x,y) 的形式）。

【③一投二代三计算】③ 一投二代三计算。a. 一投：确定出 Σ 在 xOy 平面上的投影域$D_{xy}$。b. 二代：将 z=z(x,y) 代入 R(x,y,z)。

【c. 三计算】c. 三计算：将 dxdy 写成 ±dxdy，其中“±”号选取方式如下：当$\\cos \\gamma >0$，即 Σ 的法向量与 z 轴交角为锐角，亦即当 Σ 的指定侧为上侧时，取“+”；当$\\cos \\gamma <0$，即 Σ 的法向量与 z 轴交角为钝角，亦即当 Σ 的指定侧为下侧时，取“−”。

【投影公式】$\\iint_\\Sigma R(x,y,z)\\,dx\\,dy=\\pm\\iint_{D_{xy}}R(x,y,z(x,y))\\,dx\\,dy$，上侧取正，下侧取负。`},"MATH2-XD-000248":{body:`【习题 4.4】\\text{4.4 设 } \\xi_{1},\\xi_{2},\\xi_{3} \\text{ 是 } Ax=0 \\text{ 的基础解系，则该方程组的基础解系还可以表示成（\\quad ）。(A)}\\xi_{1},\\xi_{2},\\xi_{3} \\text{ 的一个等价向量组；(B)}\\xi_{1},\\xi_{2},\\xi_{3} \\text{ 的一个等秩向量组；(C)}\\xi_{1}+\\xi_{2},\\xi_{1}+\\xi_{2}+\\xi_{3},\\xi_{1}+\\xi_{3}；(D) \\xi_{1}-\\xi_{2},\\xi_{2}-\\xi_{3},\\xi_{3}-\\xi_{1}。

【习题 4.5】\\text{4.5 设 } \\alpha_{1},\\alpha_{2},\\alpha_{3} \\text{ 是四元非齐次线性方程组 } Ax=b \\text{ 的三个解向量，且 } r(A)=3，\\alpha_{1}=[1,2,3,4]^{T}，\\alpha_{2}+\\alpha_{3}=[0,1,2,3]^{T}，C \\text{ 表示任意常数，则 } Ax=b \\text{ 的通解 } x=（\\quad ）。

【习题 4.6】\\text{4.6 已知 } \\xi_{1}=[-9,1,2,11]^{T}，\\xi_{2}=[1,-5,13,0]^{T}，\\xi_{3}=[-7,-9,24,11]^{T} \\text{ 是方程组 }\\begin{cases}2x_{1}+ax_{2}+3x_{3}+ax_{4}=d_{1}\\\\3x_{1}+bx_{2}+2x_{3}+bx_{4}=d_{2}\\\\9x_{1}+4x_{2}+x_{3}+cx_{4}=d_{3}\\end{cases}\\text{的三个解，则此方程组的通解为\\underline{\\quad\\quad}。}

【习题 4.7】\\text{4.7 设 } \\xi_{1}=[1,3,-2]^{T}，\\xi_{2}=[2,-1,3]^{T} \\text{ 是 } Ax=0 \\text{ 的基础解系，已知 } \\eta=[2,a,b]^{T} \\text{ 是方程组 }\\begin{cases}Ax=0\\\\x_{1}+2x_{2}+x_{3}=-2\\end{cases}\\text{的解，则 } \\eta=\\underline{\\quad\\quad}。}`},"MATH2-XD-000335":{body:`【考研只研究系数 aᵢⱼ∈R（…】a_{ij}\\in\\mathbf{R}\\Rightarrow f\\ \\text{是实二次型}

【因 xᵢxⱼ=xⱼxᵢ，若令…】f=\\sum_{i=1}^{n}\\sum_{j=1}^{n}a_{ij}x_{i}x_{j}\\quad (**)

【二次型的矩阵表示】f(x)=x^{T}Ax,\\ A=A^{T}\\ (***)

【写出实二次型的对称矩阵】对角元 $a_{ii}$ 等于平方项 $x_i^2$ 的系数。对 $i<j$，交叉项 $x_ix_j$ 的系数等于 $2a_{ij}$，因此 $a_{ij}=a_{ji}$ 都取该系数的一半。`},"MATH2-XD-000337":{body:`【这样，代表二次型的矩阵就不唯…】立规矩：二次型的矩阵必须是对称矩阵，以保证唯一性。

【写出实二次型的对称矩阵】对角元 $a_{ii}$ 等于平方项 $x_i^2$ 的系数。对 $i<j$，交叉项 $x_ix_j$ 的系数等于 $2a_{ij}$，因此 $a_{ij}=a_{ji}$ 都取该系数的一半。

【例6.1 的结果】A=\\begin{pmatrix}2&-1&1\\\\-1&2&-1\\\\1&-1&2\\end{pmatrix}

【注】r(f)\\triangleq r(A)`},"MATH2-XD-000164":{body:`【正交矩阵的等价刻画】设 $A$ 是实方阵。以下条件等价。① $A$ 是正交矩阵。② $A^TA=E$。③ $A^T=A^{-1}$。④ $A$ 的列向量构成标准正交基。⑤ $A$ 的行向量构成标准正交基。

【注（正交矩阵的六个等式）】注：设 A=\\begin{pmatrix}a_{1}&a_{2}&a_{3}\\\\b_{1}&b_{2}&b_{3}\\\\c_{1}&c_{2}&c_{3}\\end{pmatrix}，且记 \\alpha=[a_{1},a_{2},a_{3}]^{T}，\\beta=[b_{1},b_{2},b_{3}]^{T}，\\gamma=[c_{1},c_{2},c_{3}]^{T}，则由 AA^{T}=E 可得 a_{1}^{2}+a_{2}^{2}+a_{3}^{2}=1\\Rightarrow\\|\\alpha\\|=1，同理 \\|\\beta\\|=\\|\\gamma\\|=1；a_{1}b_{1}+a_{2}b_{2}+a_{3}b_{3}=0\\Rightarrow(\\alpha,\\beta)=0，同理 (\\alpha,\\gamma)=(\\beta,\\gamma)=0，即 A 是由两两正交的单位向量组（称为规范正交基）组成的。

【正交矩阵的作用】正交矩阵的作用：将数据进行旋转。不妨看正交矩阵 \\begin{pmatrix}\\cos\\theta&-\\sin\\theta\\\\\\sin\\theta&\\cos\\theta\\end{pmatrix}，如果将 2 阶正交矩阵作用在向量上，则可以理解为将向量旋转 \\theta 角。`}},p={"2021-22":{answer:"$(a,b)=(1,1)$ 或 $(-1,3)$。",study:["特征多项式为 $(\\lambda-1)(\\lambda-3)(\\lambda-b)$，故 $b=1$ 或 $3$。重根的特征子空间必须是二维的。","当 $b=1$，令 $x_2=-x_1$ 代入第三行，得 $a=1$。取 $P=\\begin{pmatrix}1&0&1\\\\-1&0&1\\\\0&1&1\\end{pmatrix}$，对角元依次为 $1,1,3$。","当 $b=3$，令 $x_2=x_1$ 代入第三行，得 $a=-1$。取 $P=\\begin{pmatrix}1&0&1\\\\1&0&-1\\\\0&1&-1\\end{pmatrix}$，对角元依次为 $3,3,1$。"],stem:"（本题满分 12 分）设矩阵 $A=\\begin{pmatrix}2&1&0\\\\1&2&0\\\\1&a&b\\end{pmatrix}$ 仅有两个不同的特征值. 若 $A$ 相似于对角矩阵，求常数 $a,b$ 的值，并求可逆矩阵 $P$，使得 $P^{-1}AP$ 为对角矩阵."},"2022-21":{answer:"用对称区间上的积分平均值刻画 $f''\\ge0$。",study:["不妨设 $a<b$，记 $m=(a+b)/2$，$h=(b-a)/2$。若 $f''\\ge0$，则 $f'$ 单调不减，$f(m+t)+f(m-t)$ 在 $t\\ge0$ 时单调不减。","因此 $f(m+t)+f(m-t)\\ge2f(m)$。对 $t$ 从 $0$ 到 $h$ 积分，再除以 $2h$ 即得所求。","反过来，对任意 $m$ 在 $[m-h,m+h]$ 上应用题设。由二阶泰勒展开，积分平均值减去 $f(m)$ 等于 $\\frac16f''(m)h^2+o(h^2)\\ge0$。除以 $h^2$ 再令 $h\\to0^+$，得 $f''(m)\\ge0$。"]},"2023-21":{answer:"两问分别在零点和极值点作二阶泰勒展开。",study:["在 $0$ 处对两端点展开并相加，得 $\\frac{f(a)+f(-a)}{a^2}=\\frac{f''(\\xi_1)+f''(\\xi_2)}2$，其中 $-a<\\xi_1<0<\\xi_2<a$。由 $f''$ 连续和介值定理可取到该平均值。","设内点 $c$ 为极值点，则 $f'(c)=0$。在 $c$ 处向两端展开，令 $M$ 为两个拉格朗日余项中二阶导数绝对值的较大者。","于是 $\\lvert f(a)-f(-a)\\rvert\\le\\frac M2[(a-c)^2+(a+c)^2]\\le2a^2M$。取达到 $M$ 的那个余项中间点为 $\\eta$ 即可。"]},"2024-11":{answer:"$x^2+y^2=x$",study:["用 $y=t$ 参数化，曲线为 $(t^2,t)$。原点处的切线竖直，主法线指向正 $x$ 轴，曲率 $\\kappa(0)=2$。","曲率半径为 $1/2$，圆心为 $(1/2,0)$。展开 $(x-1/2)^2+y^2=1/4$ 即得。"]},"2024-12":{answer:"极大值点 $(1,1)$，无极小值点。",study:["由 $f_x=6(x-1)(x-2)$ 与 $f_y=24(1-y^3)$ 得两个驻点 $(1,1)$、$(2,1)$。","海森矩阵为 $\\operatorname{diag}(12x-18,-72y^2)$，在前者负定，在后者不定。因此 $(2,1)$ 是鞍点。"]},"2024-13":{answer:"$y=\\arctan(x+y)-\\pi/4$，$x>\\pi/4$。",study:["令 $u=x+y$，则 $u'=1+1/u^2$。分离变量得 $dx=(1-\\frac1{1+u^2})\\,du$。","积分并代入 $u(1)=1$，得 $u-\\arctan u=x-\\pi/4$。初值所在分支满足 $u>0$。"]},"2024-14":{answer:"$31e$",study:["多项式 $x^2$ 的五阶导数为零。对 $x^2e^x$ 用莱布尼茨公式，只保留 $x^2$ 被求导 $0,1,2$ 次的三项。","代入 $x=1$ 得 $e[1+5\\cdot2+\\binom52\\cdot2]=31e$。"]},"2024-15":{answer:"$k=3\\pi/2$",study:["平均速度为位移除以时间。由 $\\int_0^3\\sin(\\pi t)\\,dt=2/\\pi$，得 $\\frac13(\\frac92+\\frac{2k}{\\pi})=\\frac52$，解出 $k$。"]},"2024-16":{answer:"$ab=-4$",study:["由两两无关，$a\\ne1$，且可设 $\\alpha_2=s\\alpha_1+t\\alpha_3$。由第三、四分量得 $s+t=a=-b$。","前两分量相减得 $(a-1)(s-t)=0$，故 $s=t=a/2$。代回得 $a(a+1)=2$，排除 $a=1$，余下 $a=-2,b=2$。"]},"2024-17":{answer:"$\\frac83\\ln 3$",study:["区域关于 $y=x$ 对称，$x-y$ 的积分为零，只需求面积。","令 $u=xy,\\ v=y/x$，则 $1/3\\le u,v\\le3$，逆变换的雅可比行列式绝对值为 $1/(2v)$。积分为 $(3-1/3)\\int_{1/3}^3\\frac{dv}{2v}=\\frac83\\ln3$。"]},"2024-18":{answer:"$y=2x^3$，积分为 $\\frac{22\\sqrt3}{5}$。",study:["记 $Y(t)=y(e^t)$。因 $Y'=xy'$，$Y''=x^2y''+xy'$，故 $Y''-9Y=0$。由 $Y(0)=2,\\ Y'(0)=6$ 得 $Y=2e^{3t}$。","代入积分，令 $u=4-x^2$，得到 $\\int_0^3(4-u)\\sqrt u\\,du=[\\frac83u^{3/2}-\\frac25u^{5/2}]_0^3$。"]},"2024-19":{answer:"$t=\\ln4$ 时，$V_{\\max}=\\frac{\\pi}{16}(2\\ln4+3)$。",study:["用圆盘法得 $V(t)=\\pi\\int_t^{2t}xe^{-x}\\,dx$。上下限都随 $t$ 变化，故 $V'(t)=\\pi t e^{-2t}(4-e^t)$。","导数在 $\\ln4$ 左正右负。由原函数 $-(x+1)e^{-x}$ 计算 $V(\\ln4)$。"]},"2024-20":{answer:"$f_{uv}=\\frac1{25}$，$f=\\frac{uv}{25}-(u+1)e^{-u}+\\frac{v^2}{50}$。",study:["由 $\\partial_x=2\\partial_u+3\\partial_v$，$\\partial_y=\\partial_u-\\partial_v$，原算子化为 $(\\partial_x+3\\partial_y)(\\partial_x-2\\partial_y)=25\\partial_u\\partial_v$。","先对 $v$ 积分并代入第一条边界条件，得 $f_u=v/25+ue^{-u}$。再对 $u$ 从 $0$ 到 $u$ 积分，加上 $f(0,v)$ 即得。"]},"2024-21":{answer:"线性插值误差不超过 $\\frac{x(1-x)}2$，积分误差不超过 $\\frac1{12}$。",study:["记 $L(t)=(1-t)f(0)+tf(1)$。固定 $0<x<1$，取 $K=\\frac{f(x)-L(x)}{x(x-1)}$。辅助函数 $f(t)-L(t)-Kt(t-1)$ 在 $0,x,1$ 三处为零。","两次使用罗尔定理，得 $2K=f''(\\xi)$，故 $\\lvert f(x)-L(x)\\rvert\\le x(1-x)/2$。","由积分的三角不等式，误差至多为 $\\int_0^1 x(1-x)/2\\,dx=1/12$，且 $\\int_0^1L(x)\\,dx=[f(0)+f(1)]/2$。"]},"2024-22":{answer:"$a=1,\\ b=2$，标准形为 $6y_1^2$。",study:["$\\ker A$ 由 $(-1,-a,1)^T$ 张成，且真包含于 $\\ker B^T$。由维数得 $r(B)=1$，所以 $b=2$。再代入 $B^Tx=0$ 得 $a=1$。","此时 $BA=vv^T$，其中 $v=(1,1,2)^T$。沿 $v$ 的特征值为 $6$，其正交补对应特征值 $0$。","取 $Q$ 的三列依次为 $v/\\sqrt6$、$(1,-1,0)^T/\\sqrt2$、$(1,1,-1)^T/\\sqrt3$，令 $x=Qy$。"]},"2025-11":{answer:"$a=2$",study:["收敛要求 $a>-2$，否则在积分区间内或端点出现极点。","拆分为 $\\frac1x-\\frac2{2x+a}$，积分得 $[\\ln\\frac{x}{2x+a}]_1^\\infty=\\ln\\frac{2+a}{2}$，令其等于 $\\ln2$。"]},"2025-12":{answer:"$y=x-1$",study:["函数在有限实数处连续。对正负无穷均有 $y=x\\sqrt[3]{1-3/x+1/x^3}$。","在 $1$ 附近展开立方根得 $y=x-1+O(1/x)$，两端渐近线相同。"]},"2025-13":{answer:"$-\\frac14$",study:["写成 $\\frac1n\\sum_{k=1}^{n-1}\\frac{k}{n}\\ln\\frac{k}{n}$。函数 $t\\ln t$ 在 $0$ 处可连续补为 $0$，在 $1$ 处也为 $0$。","由黎曼和定义和分部积分，极限为 $\\int_0^1t\\ln t\\,dt=[\\frac12t^2\\ln t-\\frac14t^2]_0^1=-\\frac14$。"]},"2025-14":{answer:"$e-\\frac12$",study:["代入 $t=0$ 得 $y=1$。对积分等式求导得 $2=e^{-(y+t)^2}(dy/dt+1)$。","此时 $dy/dt=2e-1$，$dx/dt=2$，两者相除即得。"]},"2025-15":{answer:"$y=\\frac{2x+\\sqrt{20-11x^2}}5$",study:["原式左端是 $2xy-\\frac32x^2-\\frac52y^2$ 的全微分。代入 $(1,1)$ 得 $3x^2-4xy+5y^2=4$。","解关于 $y$ 的二次方程，取经过初值点的正号分支，解区间为 $-\\sqrt{20/11}<x<\\sqrt{20/11}$。"]},"2025-16":{answer:"$x=(1,0,0,4)^T+t(1,1,-1,-1)^T$，$t\\in\\mathbb R$。",study:["由右端可直接写出特解 $(1,0,0,4)^T$。已知列关系给出齐次解 $(1,1,-1,-1)^T$。","前三列线性无关，第四列可由前三列表示，所以秩为 $3$，齐次解空间维数为 $1$。"]},"2025-17":{answer:"$\\frac{3\\ln2+\\pi}{10}$",study:["拆成 $\\frac15[\\frac1{x+1}+\\frac{3-x}{(x-1)^2+1}]$。第二项的分子写为 $-(x-1)+2$。","原函数可取 $\\frac15[\\ln(x+1)-\\frac12\\ln((x-1)^2+1)+2\\arctan(x-1)]$。代入上、下限并作差。"]},"2025-18":{answer:"$f(0)=2$，$f'(0)=5$。",study:["分母 $\\ln(1-x^2)=-x^2+o(x^2)$，由给定极限得分子为 $3x^2+o(x^2)$。","利用 $e^{2\\sin x}=1+2x+2x^2+o(x^2)$，得到 $f(x)=2+5x+o(x)$。由连续性得 $f(0)=2$，差商趋于 $5$，故可导。"]},"2025-19":{answer:"$f=(y+2-x^2)e^{-y}$，在 $(0,-1)$ 处取极大值 $e$，无极小值。",study:["对 $f_x$ 积分得到 $f=-x^2e^{-y}+C(y)$。由 $f_y$ 得 $C'=-(y+1)e^{-y}$，再用 $f(0,0)=2$ 确定常数。","唯一驻点是 $(0,-1)$。对固定的 $y$，有 $f(x,y)\\le(y+2)e^{-y}$，右边在 $y=-1$ 达到最大值 $e$，取等要求 $x=0$。"]},"2025-20":{answer:"$12\\pi-\\frac{112}{3}$",study:["区域与被积函数关于 $y=x$ 对称。只取 $0\\le\\theta\\le\\pi/4$ 的一半，此时 $0\\le r\\le4\\sin\\theta$，面积元为 $r\\,dr\\,d\\theta$。","先对 $r$ 积分再乘 $2$，得 $128\\int_0^{\\pi/4}\\sin^4\\theta(1-\\sin2\\theta)\\,d\\theta$。","降幂得 $\\int_0^{\\pi/4}\\sin^4\\theta\\,d\\theta=3\\pi/32-1/4$，换元得 $\\int_0^{\\pi/4}\\sin^4\\theta\\sin2\\theta\\,d\\theta=1/24$，相减再乘 $128$。"]},"2025-21":{answer:"导数严格递增等价于相邻两段割线的斜率严格递增。",study:["记 $s(u,v)=[f(v)-f(u)]/(v-u)$。若 $f'$ 严格递增，在两相邻区间分别用拉格朗日中值定理。两个中间点有严格的先后顺序，故斜率严格递增。","反之，对 $u<t<v$，由假设和加权平均得 $s(u,t)<s(u,v)<s(t,v)$。分别令 $t\\to u^+$ 和 $t\\to v^-$，得 $f'(u)\\le s(u,v)\\le f'(v)$。","任取 $x<z<y$，则 $f'(x)\\le s(x,z)<s(z,y)\\le f'(y)$。保留中间的严格不等号即可。"]},"2025-22":{answer:"合同要求 $a=4,\\ k>0$。正交变换时 $k=3$。",study:["由 $\\det A=3(a-4)=0$ 得 $a=4$。左上二阶主子矩阵正定，故 $A$ 的秩为 $2$，正惯性指数为 $2$。由惯性定律知 $k>0$ 且充分。","正交相似保持迹，所以 $k+6=9$。按特征值 $3,6,0$ 的顺序选取单位正交特征向量。","可取 $Q$ 的三列依次为 $(1,1,1)^T/\\sqrt3$、$(1,0,-1)^T/\\sqrt2$、$(1,-2,1)^T/\\sqrt6$。"]},"2026-18":{answer:"$f'(0)=0$，$f'$ 在零点连续。",study:["令 $G(u)=\\int_0^u g(s)\\,ds$。当 $x\\ne0$ 时，换元得 $f(x)=G(x^4)/x$，所以 $f'(x)=4x^2g(x^4)-G(x^4)/x^2$。","连续性给出 $G(x^4)=g(0)x^4+o(x^4)$。由 $f(0)=0$ 及差商得 $f'(0)=0$，上式两项也都趋于零。"]},"2026-21":{answer:"$y=11-\\frac{x^2}2-2x-4\\ln(x-2)$，$x>2$。",study:["令 $p=y'$，方程化为 $x^2p'-2xp-p^2=0$。由 $p(3)=-9$，在初值附近令 $w=1/p$，得 $w'+2w/x=-1/x^2$。","两边乘 $x^2$，积分并代入初值得 $x^2w=2-x$。故 $p=x^2/(2-x)=-x-2-4/(x-2)$。","再次积分，再用 $y(3)=1/2$ 得常数为 $11$。此解在整个 $x>2$ 上满足原方程。"],stem:"（本题满分 12 分）求微分方程 $x^2y''-2xy'-(y')^2=0\\ (x>2)$ 满足条件 $y|_{x=3}=\\frac12,\\ y'|_{x=3}=-9$ 的解."},"2026-22":{answer:"$A^{10}=G\\begin{pmatrix}1&-9\\\\0&1\\end{pmatrix}H$。",study:["前两列的前两行构成的子式为 $-1$，且 $\\alpha_3=\\alpha_2-\\alpha_1,\\ \\alpha_4=-\\alpha_3$，所以前两列构成极大无关组。","由列关系，$H=\\begin{pmatrix}1&0&-1&1\\\\0&1&1&-1\\end{pmatrix}$。又 $HG=\\begin{pmatrix}1&-1\\\\0&1\\end{pmatrix}$，与单位阵之差的平方为零。","由 $A^{10}=G(HG)^9H$ 即得。"]}},o={"2009-21":{subject:"计算机组成原理"},"2009-22":{subject:"计算机组成原理"},"2009-31":{subject:"操作系统"},"2009-32":{subject:"操作系统"},"2010-11":{subject:"数据结构"},"2010-21":{subject:"计算机组成原理"},"2010-22":{subject:"计算机组成原理"},"2010-31":{subject:"操作系统"},"2010-32":{subject:"操作系统"},"2010-44":{clearKey:!0},"2011-11":{subject:"数据结构"},"2011-21":{subject:"计算机组成原理"},"2011-22":{subject:"计算机组成原理"},"2011-31":{subject:"操作系统"},"2011-32":{subject:"操作系统"},"2012-11":{subject:"数据结构"},"2012-21":{subject:"计算机组成原理"},"2012-22":{subject:"计算机组成原理"},"2012-24":{subject:"计算机组成原理"},"2012-31":{subject:"操作系统"},"2012-32":{subject:"操作系统"},"2012-46":{clearKey:!0},"2013-11":{subject:"数据结构"},"2013-21":{subject:"计算机组成原理"},"2013-22":{subject:"计算机组成原理"},"2013-31":{subject:"操作系统"},"2013-32":{subject:"操作系统"},"2014-11":{subject:"数据结构"},"2014-21":{subject:"计算机组成原理"},"2014-22":{subject:"计算机组成原理"},"2014-31":{subject:"操作系统"},"2014-32":{subject:"操作系统"},"2014-42":{subject:"计算机网络"},"2014-43":{subject:"计算机网络"},"2014-46":{clearKey:!0},"2014-47":{subject:"操作系统"},"2015-11":{subject:"数据结构"},"2015-21":{subject:"计算机组成原理"},"2015-22":{subject:"计算机组成原理"},"2015-23":{subject:"计算机组成原理"},"2015-31":{subject:"操作系统"},"2015-32":{subject:"操作系统"},"2016-11":{subject:"数据结构"},"2016-21":{subject:"计算机组成原理"},"2016-22":{subject:"计算机组成原理"},"2016-31":{subject:"操作系统"},"2016-32":{subject:"操作系统"},"2016-41":{subject:"计算机网络"},"2016-43":{subject:"数据结构"},"2016-47":{subject:"操作系统"},"2017-11":{subject:"数据结构"},"2017-21":{subject:"计算机组成原理"},"2017-22":{subject:"计算机组成原理"},"2017-31":{subject:"操作系统"},"2017-32":{subject:"操作系统"},"2018-11":{subject:"数据结构"},"2018-21":{subject:"计算机组成原理"},"2018-22":{subject:"计算机组成原理"},"2018-31":{subject:"操作系统"},"2018-32":{subject:"操作系统"},"2018-44":{clearKey:!0},"2019-11":{subject:"数据结构"},"2019-14":{subject:"操作系统"},"2019-21":{subject:"计算机组成原理"},"2019-22":{subject:"计算机组成原理"},"2019-31":{subject:"操作系统"},"2019-32":{subject:"操作系统"},"2019-43":{subject:"操作系统"},"2019-44":{subject:"操作系统"},"2019-45":{subject:"计算机组成原理"},"2020-11":{subject:"数据结构"},"2020-21":{subject:"计算机组成原理"},"2020-22":{subject:"计算机组成原理"},"2020-31":{subject:"操作系统"},"2020-32":{subject:"操作系统"},"2021-11":{subject:"数据结构"},"2021-31":{subject:"操作系统"},"2021-32":{subject:"操作系统"},"2021-44":{subject:"操作系统"},"2022-1":{subject:"数据结构"},"2022-2":{subject:"数据结构"},"2022-3":{subject:"数据结构"},"2022-4":{subject:"数据结构"},"2022-5":{subject:"数据结构"},"2022-6":{subject:"数据结构"},"2022-7":{subject:"数据结构"},"2022-8":{subject:"数据结构"},"2022-9":{subject:"数据结构"},"2022-10":{subject:"数据结构"},"2022-11":{subject:"数据结构"},"2022-12":{subject:"计算机组成原理"},"2022-13":{subject:"计算机组成原理"},"2022-14":{subject:"计算机组成原理"},"2022-15":{subject:"操作系统"},"2022-16":{subject:"计算机组成原理"},"2022-17":{subject:"计算机组成原理"},"2022-18":{subject:"计算机组成原理"},"2022-19":{subject:"计算机组成原理"},"2022-20":{subject:"计算机组成原理"},"2022-21":{subject:"计算机组成原理"},"2022-22":{subject:"操作系统"},"2022-23":{subject:"操作系统"},"2022-24":{subject:"操作系统"},"2022-25":{subject:"操作系统"},"2022-26":{subject:"操作系统"},"2022-27":{subject:"操作系统"},"2022-28":{subject:"操作系统"},"2022-29":{subject:"操作系统"},"2022-30":{subject:"操作系统"},"2022-31":{subject:"操作系统"},"2022-32":{subject:"操作系统"},"2022-33":{subject:"计算机网络"},"2022-34":{subject:"计算机网络"},"2022-35":{subject:"计算机网络"},"2022-36":{subject:"计算机网络"},"2022-37":{subject:"计算机网络"},"2022-38":{subject:"计算机网络"},"2022-39":{subject:"计算机网络"},"2022-40":{subject:"计算机网络"},"2022-41":{subject:"数据结构"},"2022-42":{subject:"数据结构"},"2022-43":{subject:"计算机组成原理"},"2022-44":{subject:"计算机组成原理"},"2022-45":{subject:"操作系统"},"2022-46":{subject:"操作系统"},"2022-47":{subject:"计算机网络"},"2023-4":{text:`4.在由6个字符组成的字符集S中，各字符出现的频次分别为3、4、5、6、8、10，为S构造的哈夫曼
编码的加权平均长度为
A2.4 B2.5 C2.67 D2.75`},"2023-9":{text:`9.散列函数hey=（x+4}%5，处理冲突采用线性探测法，插入2022，12.25，再删除25，求查找失
收时平均查找次数
A1 B1.6 C1.8 D2.2`},"2023-11":{subject:"数据结构"},"2023-14":{text:`14.float型变量X用IEEE754单精度浮点数格式表示。X的机器数为80200000H，X的值是多
少？
A-2-128 B-1.01*2-7 C-1.01*2· D非数NaN`},"2023-21":{subject:"计算机组成原理",text:`21.以下关于中断的说法错误的是
A指令执行过程中会检测是否有异常
B指令执行结束会检测是否有中断
C开中断时一旦检测到有中断就会立刻响应
D由中断控制器向CPU报告中断结束`},"2023-22":{subject:"计算机组成原理",text:`22.以下关于IO控制方法的说法错误的是？
A程序查询方式是由CPU控制查询
B中断方式是由CPU控制中断
CDMA方式中CPU执行DMA程序控制数据传输
DDMA方式常用于SSD和网络适配器`},"2023-31":{subject:"操作系统"},"2023-32":{subject:"操作系统"},"2023-41":{text:`41.（13分）对于有向图，如果一个顶点的出度大于入度，则这个顶点称为K顶点。有向图用
邻接矩阵存储，数据结构定义如下：
typedefstruct{
2 intnumVertex,numedqe; //顶点数，边数
charVertexList[MAXV]； //顶点表
4 intEdge[MAXV][MAXV]； //邻接矩阵
Lr MGraph；
要求实现函数intprintVertices（MGraphG，输出有向图中所有K顶点，并返回K顶点的总数。
（1） 说明算法思想（预计占5-6分）
（2) 用C/C++实现算法（预计占7-8分`},"2023-42":{text:`42.（10分）在进行外部排序时，可使用置换选择排序生成初始归并段。内存工作区可存储m
个记录，某文件含n个记录
（1）若n=19，m=4。文件记录关键字为
51,94,3792,1463159948.562360311743,8.90166，100。使用置换选择排序，可
生成几个初始归并段？每个归并段客是什么
2）对于任意m（n>>m>0），使用置换选择排序生成第一个初始归并段的最大可能长度
最小可能长度分别是？`},"2023-43":{text:`43.（14分）某机器字长为32位的计算机M，采用请求调页存储管理。虚拟地址32位，页面大
小4KB。Cache采用4路组相联映射，内存块大小为32B，Cache数据区大小为8KB。二维数组
inta[24]64]按行优先存储，数组的起始虚拟地址为00422000H。数组a的数据初始时未调入
内存，按如下方式访问数组a：
1 for（inti=0：i<24:i++）
2 for（int=0；j<64；j++）
a[i][j]=10；
（1） 数组a分为几个页面存储？访问数组a缺页几次？页故障地址各是什么
（2） 不考虑对变量ij的访问，访问数组a的过程是否具有时间局部性？为什么
3） 在计算机M的32位地址中，块内地址是哪儿位？Cache组号是哪几位？数组元房
a110的虚拟地址是什么？对应的Cache组号是什么
（4） 数组a总共占多少块？访问a的Cache命中率是多少？若采用如下方式访问数组a，则
命中率又是多少？
for（intj=0；1<64;]++）
2 for（inti=0；i<24；i++）
3 a[1][j]=10)`},"2023-44":{text:`44.（9分）43题的C语言代码，对应的机器级代码如下，请回答问题。
fouCti-0ji<24ii）
1 00401070 C7.. movlebp-8],0
2 00401079 EB09 jmp00401084h
3 0040107B 8B55F8 moveax.[ebp-8]
7 00401088 7D32 jge004010bch
or（cmtfalj<64it
8 0040108A C745... movfebp-4].0
200=10
19 004010AE C78482002042000A000000movfecx+edx*4+004220001.0Ah
（1）第20条指令的虚拟地址是什么？
2） 第2条指令jmp的操作码是EBH它的转移目标地址是00401084h。第7条指令jge的
操作码是7DH，它的转移目标地址是004010bch。这两条指令分别采用什么寻址方
式？请给出mp指令的转移目标地址计算过程
3）第19条指令，实现了apn+10。该指令的源操作数采用什么寻址方式？已知edx存放
j的值，ecx存放的是什么？该系统采用大端还是小端存储
（4）第一次取第19条指令时，是否发生缺页？为什么`},"2023-45":{text:`45.（7分）采用swap指令实现进程互斥。lock为TRUE时，不可进入临界区：lock为
FALSE时，可以进入临界区。某学生写的代码如下
boollock=FAISE； //共享变量
3 /进入区
4 boolkey=TRUE；
5 if(key==TRUE）
6 swap（key，lock）；
7 //临界区
9 退出区
10 lcck=TRUE；
A newSwap（bool*a，bool*b）
2 booltemp=*a；
3 *a=*b；
*b=temp；
（1） 请修改代码，正确实现互片（不增加语句条数
2）是否可以用函数newSwap&a.&b代替swap指令？为什么`},"2023-46":{text:`46.（8分）进程P通过系统调用请求从键盘读入一个字符。题目乱序给出6个处理步骤：①将进程
p插入就绪队列；②将进程r插入阻塞队列；③将字符从键盘控制器读入系统缓冲区；启动中断
处理程序：系统调用返回：用户通过键盘输入字符
（1）①的前、后分别是哪个步骤？的后面是什么步骤？
(2）哪个步骤一定会使CPU从P进程切换到其他进程？哪个步骤之后调度器可以调度进程户
？
（3）哪个步骤是由键盘驱动程序完成的？
（4）中断处理时，进程P是什么状态？CPU处于内核态还是用户态`},"2023-47":{text:`47.（9分）如图，主机H登录FTP服务器后自服务器上下载一个大小为18000B的文件F，假设传输 F 建立数据连接时，选择的初始序号为100，MTU=1000B，拥塞控制初始阈值为4MSS，
RTT=10ms，忽略TCP的传输时延，在F的传输过程中，H以MSS段向服务器发送数据，且未
发生差错。丢包和乱序
（1）FTP的控制连接是持久的还是非持久的？FTP的数据连接是持久的还是非持久的？H登
录FTP服务器时，建立的TCP连接是控制连持还是数据连接
（2） H通过数据连接发送F时，F的第一个字节序号是多少？在断开数据连接的过程中，FTF
发达的第二次挥手的ACK序号是
3） F发送过程中，当H收到确认序号为2101的确认段时，H的拥塞窗口调整为多少？收到确
认序号为7101的确认段时，H的拥塞窗口调整为多少？
(4） H从请求建立数据连接开始，到确认F已被服务器全部接收为止，至少需要多长时间
期间应用层数据平均发送速率是多少？`},"2024-11":{subject:"数据结构"},"2024-21":{subject:"计算机组成原理"},"2024-22":{subject:"计算机组成原理"},"2024-31":{subject:"操作系统"},"2024-32":{subject:"操作系统"},"2025-11":{subject:"数据结构"},"2025-21":{subject:"计算机组成原理"},"2025-22":{subject:"计算机组成原理"},"2025-31":{subject:"操作系统"},"2025-32":{subject:"操作系统"},"2026-11":{subject:"数据结构"},"2026-22":{subject:"计算机组成原理"},"2026-31":{subject:"操作系统"},"2026-32":{subject:"操作系统"}},l={M01:{steps:["先代入判型。遇到 0/0 或 ∞/∞ 可尝试约分、有理化、等价替换或泰勒展开。","用洛必达法则前，检查去心邻域内可导、分母导数非零、导数之比的极限存在或趋于无穷等条件。","当底数 u 在考察范围内为正时，先算 v·ln u 的极限，再取指数。仅当 u→1 时才有 ln u ~ u−1。","两项相减时先看首项是否抵消。若抵消，继续展开到第一个未消去的阶。"],key:"判型后跟踪主项，正底数幂指函数可先取对数。",trap:"加减中的替换要控制总误差。例如 x→0 时，sin x+x ~ 2x，但 sin x−x ~ −x³/6，直接换成 x 会丢掉三阶项。"},M03:{steps:["先比较两个无穷小的比值。若能展开为 a·xᵏ（a≠0）等形式，再用首项比较。","α/β 的极限为 1 时二者等价，为非零有限常数时同阶，为 0 时 α 是较 β 高阶的无穷小。","不能写成幂函数主项时可保留对数、指数等因子。例如 x→0⁺ 时，x·ln x 与 x 的比值趋于负无穷。"]},M05:{key:"左右差商有相同的有限极限，函数才在分段点可导。",trap:"先检查连续性。连续且两侧导函数趋于同一有限值时，可用中值定理推出可导。反过来，点上可导不保证附近的导函数有极限。"},M10:{steps:["先定定义域。找出区间内一阶导数为零或不存在的点，再分区间判断导数符号。","在连续的内点附近，若一阶导数左正右负则为极大值点，左负右正则为极小值点。","二阶导数在区间内为正时曲线凹，为负时曲线凸。检查连续点两侧的凹凸性是否改变。","含参数时按临界点的位置及重数分类，闭区间最值还要比较端点。"],trap:"二阶导数为零仅给出候选点。x⁴ 在零点处凹凸性不变，x³ 在零点处凹凸性改变。"},M14:{steps:["先看切线方向。若 y 是 x 的二阶可导函数，曲率 K=|y″|/(1+y′²)^(3/2)。","竖直切线可改用 x=x(y)。例如 x=y² 在原点有 dx/dy=0，d²x/dy²=2，故 K=2。","若 K>0，曲率半径 R=1/K。沿主法线从切点走 R 得到圆心，再写圆方程。"],key:"曲率取绝对值，圆心方向由曲线弯向哪一侧决定。",trap:"在竖直切线处直接套 y 对 x 的导数公式可能无意义。曲率为零时没有有限半径的曲率圆。"},M17:{steps:["先确认要求原函数的区间，各段分别积分并保留积分常数。","若分界点在该区间内，用连续性连接两侧常数，再检验左右导数均等于该点被积函数值。","若被积函数有跳跃间断点，由导数的介值性，跨过该点的区间上不存在原函数。"],key:"原函数必须处处可导，同一连通区间内任意两个原函数只差常数。",trap:"定义域若分成互不相连的区间，各区间的常数可独立取值。例如 1/x 在正、负半轴上的原函数常数可以不同。"},M20:{trap:"端点处未定义时，先检查能否连续补值。例如 t·ln t 在 0 处可补为 0。若函数无界，需另证收敛性，不能直接套普通黎曼和公式。"},M22:{steps:["找出无穷端点和使被积函数无界的点。先检查能否约分或连续延拓。","∫₁^∞ x⁻ᵖ dx 收敛当且仅当 p>1。∫₀¹ x⁻ᵖ dx 收敛当且仅当 p<1。","若两函数在所考察端点附近为正，且比值趋于非零有限常数，则两积分同敛散。变号函数可先研究绝对收敛。","遇到多个瑕点，分段取极限。两侧发散项相消不能证明反常积分收敛。"]},M27:{steps:["二阶偏导连续时，先找驻点。记 D=fₓₓfᵧᵧ−(fₓᵧ)²，D>0 时由 fₓₓ 的正负判极小或极大，D<0 时为鞍点。","若 D=0，改用定义或沿不同路径比较函数值。还要单独检查不可导的内点。","等式约束 g=0 上，梯度非零处可用拉格朗日乘数法。另查约束的奇异点。","连续函数在有界闭区域上的最值，须比较内部候选点、边界各段及端点。"]},M28:{steps:["先验证所求点满足 F(x,y,z)=0。若该点附近一阶偏导连续且该点 F_z≠0，则局部可解出可微函数 z=z(x,y)。","对等式分别关于 x 和 y 求导，得 z_x=−F_x/F_z，z_y=−F_y/F_z。","求二阶偏导时继续用链式法则，等式中的 z 仍依赖 x 和 y。"],trap:"F_z=0 时上述充分条件不适用，仍可能存在可微隐函数。例如 (z−x)³=0 直接给出 z=x。"},M32:{steps:["欧拉方程 x²y″+axy′+by=f(x) 在 x>0 时令 x=eᵗ，在 x<0 时令 x=−eᵗ。两种情形都有 Y′=xy′，Y″=x²y″+xy′。","缺 y 时令 p=y′，先解 p 的一阶方程，再积分求 y。若需除以 p，另查 p=0。","缺 x 时在 y 单调且 y′≠0 的区间把 p 视为 y 的函数，代入 y″=p·dp/dy。单独检查常值解。"]},L09:{steps:["对实二次型写出对称矩阵，交叉项系数平分到对称位置。","配方或对矩阵做对应的行、列变换得到标准形。只做行变换不能保证合同。","数出正、负平方项个数 p、q，秩为 p+q。将非零系数分别化为 1 和 −1 得规范形。","同阶实对称矩阵合同当且仅当正负惯性指数分别相同。若要求正交相似，还须特征值含重数一致。"],key:"合同看惯性指数，实对称矩阵的正交相似看全部特征值及重数。"},L10:{steps:["对实对称矩阵，正定等价于所有顺序主子式均为正，也等价于所有特征值均为正。","含参矩阵要联立各阶顺序主子式的严格不等式，取解集交集。","也可写成 A=BBᵀ，其中 B 为可逆实方阵。此时非零 x 满足 xᵀAx=‖Bᵀx‖²>0。"],trap:"行列式为正不足以推出正定。例如二阶负单位矩阵的行列式为 1，但两个特征值均为 −1。"}},m={2:{stem:`设 n＝2ᵏ（k 为正整数），函数 F 如下所示。执行 F(n) 时，F 的调用总次数（含初
始调用）和辅助空间复杂度分别是（　）。
void F(int n) {
if (n == 1) return;
F(n / 2);
F(n / 2);
}`,explain:`F(n)的两个递归调用均将参数减半，直到参数为1。递归调用树共有k+1 层，第0～k 层的结
点数依次为1、2、…、2ᵏ，因此调用总次数为1+2+…+2ᵏ=2ᵏ⁺¹−1=2n−1。
两个递归调用依次执行，同一时刻只需保存从根到当前结点的一条调用路径。每层栈帧占用常量空
间，最大调用层数为k+1，故辅助空间复杂度为O(log n)，选D。`},19:{stem:`有向图包含顶点 s、a、b、c、d，全部弧及权值见下表，其中 x 为正整数。从 s
运行 Dijkstra 算法，不计源点 s，顶点永久标记的次序为 a、c、b、d，且其最短路径长度互不相
同。x 的所有可能取值是（　）。`,table:[["弧","权值"],["s→a","2"],["s→b","7"],["a→c","x"],["b→c","1"],["c→d","3"],["a→d","12"]]},26:{stem:`长度为10 的散列表采用 H(key)=key mod 10 和线性探查法，当前状态如下
表，其中 DEL 为删除标记，空表示从未占用的单元。查找遇到 DEL 时继续探查，遇到空单元时
判定失败。若只将一个 DEL 直接改为空，以下哪一位置的修改不会使任何现存关键字被误判为
不存在（　）？`,table:[["地址","内容"],["0","18"],["1","DEL"],["2","22"],["3","11"],["4","DEL"],["5","14"],["6","DEL"],["7","空"],["8","DEL"],["9","19"]]},70:{stem:`某单CPU 系统采用非抢占式高响应比优先调度。12ms 时CPU 空闲，就绪进程
如下表，之后不再有进程到达，进程运行期间无I/O 操作。忽略调度开销，从12ms 开始的进程
执行顺序为（　）。`,table:[["进程","到达时刻","所需 CPU 时间"],["P1","0 ms","6 ms"],["P2","6 ms","2 ms"],["P3","8 ms","1 ms"]]},76:{stem:`某系统当前可用的A、B 两类资源均为1 个，各进程的资源情况如下表。每个选
项的申请均单独从该状态出发。按银行家算法，下列申请中可立即批准的是（　）。`,table:[["进程","已分配 (A,B)","尚需 (A,B)"],["P1","(1,0)","(1,2)"],["P2","(0,1)","(2,0)"],["P3","(1,1)","(1,1)"]]},95:{explain:`根据香农定理，信道的极限数据传输速率为4000log₂(1＋63)＝24000bit/s。奈奎斯特定理给
出的最高码元速率为2×4000＝8000Baud，而设备将码元速率进一步限制为6000Baud。
要在6000Baud 下达到24000bit/s，每个码元至少应携带24000/6000＝4bit 信息，所需离散状态数至少
为2⁴＝16，故选C。`},98:{stem:`一条采用CSMA/CD 的总线连接甲、乙两站，站间距离为2km，信号传播速度
为2×10⁸m/s，数据传输速率为100Mbit/s。甲在t＝0 开始发送，乙在t＝6μs 开始发送。两帧均足
够长，忽略设备处理时延。两站各自在首次检测到本次碰撞时，已经发送的比特数分别为
（　）。`,explain:`两站之间的单向传播时延为τ＝2000/(2×10⁸)s＝10μs。甲的信号在t＝10μs 时到达乙，此时乙
从t＝6μs 起已发送了4μs。乙的信号则在t＝6＋10＝16μs 时到达甲，甲已发送了16μs。
因此，甲、乙首次检测到碰撞时已经发送的比特数分别为100×10⁶×16×10⁻⁶＝1600bit 和
100×10⁶×4×10⁻⁶＝400bit，故选B。两站的起发时刻不同，不能都按往返传播时延计算。`},123:{stem:`某带权有向图的顶点为v0、v1、v2、v3、v4，全部弧及权值如下表所示。
采用Floyd 算法，依次将v0、v1、v2、v3、v4纳入允许的中间顶点。仅完成以v0、v1为中间顶点的
前两轮后，矩阵中记录的v0到v4的最短路径长度为（　）。`,table:[["弧","权值"],["v0→v1","3"],["v1→v4","2"],["v0→v2","1"],["v2→v3","1"],["v3→v4","1"],["v0→v4","9"]]},141:{stem:`某系统有A、B 两类可重复使用的资源，分别有3 个和2 个。某时刻各进程已占
有的资源及当前尚未满足的请求如下表所示。各进程在当前请求得到满足后均可运行结束，并
释放其占有的全部资源。根据死锁检测结果，此时处于死锁状态的进程是（ ）。`,table:[["进程","已占有 A","已占有 B","请求 A","请求 B"],["P0","1","0","0","0"],["P1","1","0","0","2"],["P2","1","1","2","0"],["P3","0","1","0","0"]]}},i={library:f,exam:p,cs:o,types:l,pred:m};function z(x,r){var s;const c=r,t=c.questions;if(x==="library.json"){const n=i.library;for(const a of c.knowledge??[])n[a.id]&&Object.assign(a,n[a.id])}else if(x==="exam.json"&&Array.isArray(t)){const n=i.exam;for(const a of t)Object.assign(a,n[a.year+"-"+a.no])}else if(x==="qtype.json"){const n=i.types;for(const a of((s=c.math)==null?void 0:s.groups)??[])for(const e of a.types)Object.assign(e,n[e.id])}else if(x==="pred408.json"&&Array.isArray(t)){const n=i.pred;for(const a of t)Object.assign(a,n[a.no])}else if(t&&/^exam408(?:\/\d{4})?\.json$/.test(x)){const n=i.cs,a=Array.isArray(t)?{[x.slice(8,12)]:t}:t;for(const[e,_]of Object.entries(a))for(const $ of _){const y=n[e+"-"+$.no];if(!y)continue;const{clearKey:d,...b}=y;Object.assign($,b),d&&$.ans&&($.ans.key="见解析")}}return r}export{z as applyContent};
