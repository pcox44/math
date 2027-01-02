// THE PACKET BOXES AT THE TOP OF EACH NOTES BOX, copied from the unit packets.
// Each box is [color, title, words]. The color is blue, red or green, like the packet. An empty title means the packet box has none.
// To change a box, edit the words between the ` marks. Math goes between \( and \), or \[ and \] for its own line. Lab names match lessons.js.
// Pictures from the packet are in the pk folder next to this file.
const BOXES = (T => ({
  instant: [
    ['blue', T`The Big Idea`, T`The slope formula gives an error at a single point, so instead we find what the slope <i>approaches</i>. This is called a <b>limit</b>, and in Calculus we write it as \(\lim_{x\to a}\frac{f(x)-f(a)}{x-a}\).`]],
  notation: [
    ['blue', T`Limit Notation`, T`Approach \(x=c\) from the <b>left</b> of \(f(x)\): \(\lim_{x\to c^-}f(x)\) &nbsp; from the <b>right</b>: \(\lim_{x\to c^+}f(x)\) &nbsp; from <b>both sides</b>: \(\lim_{x\to c}f(x)\)<br>The first two are one-sided limits. The last is a two-sided limit.`],
    ['blue', T`Existence of a Limit`, T`\(\lim_{x\to c}f(x)\) exists if and only if \(\lim_{x\to c^-}f(x)=\lim_{x\to c^+}f(x)=L\). If the one-sided limits do not agree, the limit <b>does not exist (DNE)</b>.`]],
  limits: [
    ['blue', T`Existence of a Limit`, T`\(\lim_{x\to c}f(x)\) exists if and only if \(\lim_{x\to c^-}f(x)=\lim_{x\to c^+}f(x)=L\). If the one-sided limits do not agree, the limit <b>does not exist (DNE)</b>.`],
    ['red', T`Why Limits Do Not Exist`, T`<div class="pk-cols"><p><b>Case 1:</b> \(\lim_{x\to c^-}f(x)\neq\lim_{x\to c^+}f(x)\). This is a “jump” and typically happens with piecewise functions.</p><p><b>Case 2:</b> \(f(x)\) increases or decreases without bound as \(x\) approaches \(c\) (a vertical asymptote).</p><p><b>Case 3:</b> \(f(x)\) oscillates between two fixed values as \(x\) approaches \(c\).</p></div>`]],
  table: [
    ['green', T``, T`We were able to evaluate \(f(2)\), but not \(f(1)\). However, both \(\lim_{x\to2}f(x)\) and \(\lim_{x\to1}f(x)\) exist. This brings up the concept of continuity, which we will learn more about later in this unit.`]],
  laws: [
    ['green', T``, T`If \(\lim_{x\to c}f(x)\) and \(\lim_{x\to c}g(x)\) both exist, the limit of a sum, difference, product, or quotient can be split into separate limits (for a quotient, the bottom limit cannot be 0). If one of the limits DNE, <b>test the one-sided limits</b> of the whole expression!`]],
  algebra: [
    ['red', T`Evaluating Limits`, T`When evaluating \(\lim_{x\to a}f(x)\) by plugging in \(x=a\), typically one of three things will occur (here \(n\neq0\)):<ol><li>You get a <b>real number</b>. That is the limit.</li><li>You get \(\frac n0\), which is undefined. There is a vertical asymptote at \(x=a\). (Note that \(\frac0n\) is just 0.)</li><li>You get \(\frac00\), which is <b>indeterminate</b>. This does not mean the limit does not exist, it means more work must be done: factor, rationalize the numerator or denominator, or use another method.</li></ol>`]],
  whichlimit: [
    ['red', T`Evaluating Limits`, T`When evaluating \(\lim_{x\to a}f(x)\) by plugging in \(x=a\), typically one of three things will occur (here \(n\neq0\)):<ol><li>You get a <b>real number</b>. That is the limit.</li><li>You get \(\frac n0\), which is undefined. There is a vertical asymptote at \(x=a\). (Note that \(\frac0n\) is just 0.)</li><li>You get \(\frac00\), which is <b>indeterminate</b>. This does not mean the limit does not exist, it means more work must be done: factor, rationalize the numerator or denominator, or use another method.</li></ol>`],
    ['red', T`Why Limits Do Not Exist`, T`<div class="pk-cols"><p><b>Case 1:</b> \(\lim_{x\to c^-}f(x)\neq\lim_{x\to c^+}f(x)\). This is a “jump” and typically happens with piecewise functions.</p><p><b>Case 2:</b> \(f(x)\) increases or decreases without bound as \(x\) approaches \(c\) (a vertical asymptote).</p><p><b>Case 3:</b> \(f(x)\) oscillates between two fixed values as \(x\) approaches \(c\).</p></div>`]],
  squeeze: [
    ['blue', T`Squeeze Theorem`, T`<div class="pk-side"><div>If \(f(x)\le g(x)\le h(x)\) for all \(x\) in an open interval containing \(a\), except possibly at \(a\) itself, and if \[\lim_{x\to a}f(x)=L=\lim_{x\to a}h(x),\] then \(\lim_{x\to a}g(x)\) exists and is equal to \(L\).</div><img class="pk-img" src="lab/pk/7.png" alt="Figure from the packet" style="width:292px"></div>`],
    ['green', T``, T`The Squeeze Theorem can be used to prove two special trigonometric limits: \[\lim_{x\to0}\frac{\sin x}{x}=1\qquad\text{and}\qquad\lim_{x\to0}\frac{1-\cos x}{x}=0\]`]],
  types: [
    ['blue', T`Types of Discontinuities`, T`<div class="pk-cols"><p><b>Removable:</b> a hole in the graph</p><p><b>Non-removable:</b> a jump or a vertical asymptote</p></div>`],
    ['red', T`Three Ways a Function Can Be Discontinuous`, T`<img class="pk-img" src="lab/pk/13.png" alt="Figure from the packet" style="width:738px"><div class="pk-cols"><p><b>1.</b> \(f(c)\) is undefined</p><p><b>2.</b> \(\lim_{x\to c}f(x)\) does not exist</p><p><b>3.</b> \(f(c)\neq\lim_{x\to c}f(x)\)</p></div>`]],
  discont: [
    ['blue', T`Definition of Continuity at a Point`, T`A function \(f\) is continuous at \(x=c\) if all three conditions are true:<div class="pk-cols"><p>I. \(f(c)\) is defined</p><p>II. \(\lim_{x\to c}f(x)\) exists</p><p>III. \(\lim_{x\to c}f(x)=f(c)\)</p></div>`],
    ['blue', T`Recall: Continuity at \(x=c\)`, T`<div class="pk-cols"><p>I. \(f(c)\) is defined</p><p>II. \(\lim_{x\to c}f(x)\) exists</p><p>III. \(\lim_{x\to c}f(x)=f(c)\)</p></div>For a piecewise function, check condition II by finding the limit from the left <i>and</i> from the right.`]],
  span: [
    ['blue', T`Definition of Continuity over an Interval`, T`A function is continuous on a given interval if \(f(c)=\lim_{x\to c}f(x)\) for all values of \(c\) in the interval. (At an endpoint that is included, use the one-sided limit from inside the interval.)`]],
  patch: [
    ['red', T`Three Ways a Function Can Be Discontinuous`, T`<img class="pk-img" src="lab/pk/13.png" alt="Figure from the packet" style="width:738px"><div class="pk-cols"><p><b>1.</b> \(f(c)\) is undefined</p><p><b>2.</b> \(\lim_{x\to c}f(x)\) does not exist</p><p><b>3.</b> \(f(c)\neq\lim_{x\to c}f(x)\)</p></div>`]],
  asymptotes: [
    ['blue', T`Definition of a Vertical Asymptote`, T`If \(\lim_{x\to c^-}f(x)=\infty\) or \(-\infty\), or \(\lim_{x\to c^+}f(x)=\infty\) or \(-\infty\), then \(x=c\) is a vertical asymptote of \(y=f(x)\).`]],
  infinity: [
    ['blue', T`Definition of a Horizontal Asymptote`, T`The line \(y=L\) is a horizontal asymptote of the graph of \(f(x)\) if \(\lim_{x\to-\infty}f(x)=L\) or \(\lim_{x\to\infty}f(x)=L\).`],
    ['red', T`Limits at Infinity of Rational Functions`, T`<ol><li>Numerator degree is <b>less</b> than denominator degree: \(\lim_{x\to\pm\infty}\frac{f(x)}{g(x)}=0\).</li><li>Numerator degree is <b>greater</b> than denominator degree: \(\lim_{x\to\pm\infty}\frac{f(x)}{g(x)}=\infty\) or \(-\infty\).</li><li>Degrees are the <b>same</b>: \(\lim_{x\to\pm\infty}\frac{f(x)}{g(x)}\) equals the ratio of the leading coefficients.</li></ol>`],
    ['red', T`Relative Growth Rates of Functions`, T`For non-rational functions, compare growth rates as \(x\to\infty\): &nbsp; \(\ln x\lt x^1\lt x^2\lt x^3\lt \cdots\lt x^n\lt e^x\)`]],
  ivt: [
    ['blue', T`Intermediate Value Theorem (IVT)`, T`If \(f\) is continuous on the closed interval \([a,b]\) and \(k\) is any number between \(f(a)\) and \(f(b)\), then there is at least one number \(c\) in \((a,b)\) such that \(f(c)=k\).<p>IVT guarantees at least one \(c\) (there could be more). It does not tell you what \(c\) is, only that it exists. For this reason, IVT is called an “existence” theorem.</p>`]],
  aroc: [
    ['green', T``, T`In Calculus, the instantaneous rate of change, or slope of the tangent line, is called the <u class="pk-blank">derivative</u>.`]],
  derivative: [
    ['blue', T`Definition of the Derivative`, T`<div class="pk-cols"><p><b>Limit definition:</b> \(f'(x)=\lim_{h\to0}\frac{f(x+h)-f(x)}{h}\)</p><p><b>Alternate form:</b> \(f'(c)=\lim_{x\to c}\frac{f(x)-f(c)}{x-c}\)</p></div>The derivative gives the instantaneous rate of change, also known as the slope of the tangent line (a slope at one point only).`],
    ['red', T`Linear Functions and Tangent Lines`, T`If \(f(x)=mx+b\), then \(f'(x)=m\), the slope of the line.<br>The equation of the tangent line to \(f(x)\) at \(x=c\) is \(y-f(c)=f'(c)(x-c)\).`],
    ['red', T`Horizontal Tangent`, T`The graph of \(f(x)\) has a horizontal tangent at \(x=c\) if \(f'(c)=0\).`]],
  estimate: [
    ['green', T``, T`If \(f(x)\) is differentiable on an interval, then \(f'(x)\) exists and \(f(x)\) is continuous at every point there. Think of a safe roller coaster for differentiability: no gaps and no sharp points!`]],
  glue: [
    ['green', T``, T`If \(f(x)\) is differentiable on an interval, then \(f'(x)\) exists and \(f(x)\) is continuous at every point there. Think of a safe roller coaster for differentiability: no gaps and no sharp points!`],
    ['red', T`Reasons Why a Derivative Fails to Exist at \(x=c\)`, T`<ol><li>\(f(x)\) is not continuous at \(x=c\).</li><li>\(f(x)\) has a vertical tangent at \(x=c\).</li><li>\(\lim_{x\to c^-}f'(x)\neq\lim_{x\to c^+}f'(x)\). If these are two different real numbers, the point is a <b>corner</b>. If one is \(\infty\) and the other is \(-\infty\), the point is a <b>vertical cusp</b>.</li></ol>`],
    ['blue', T`Differentiability Implies Continuity`, T`If \(f\) is differentiable at \(x=c\), then \(f\) is continuous at \(x=c\).`],
    ['blue', T`Showing a Function is Differentiable at \(x=c\)`, T`I. Show \(f(x)\) is continuous at \(x=c\): \(f(c)\) is defined, \(\lim_{x\to c}f(x)\) exists, and \(\lim_{x\to c}f(x)=f(c)\).<br>II. Show \(\lim_{x\to c^-}f'(x)=\lim_{x\to c^+}f'(x)=L\), where \(L\) is a real number.`]],
  power: [
    ['red', T`Power Rule`, T`If \(f(x)=x^n\), then \(f'(x)=nx^{n-1}\).`],
    ['green', T`Tips and Common Mistakes`, T`<ol><li>Rewrite radicals as fractional exponents, and move exponents in the denominator to the numerator, <i>before</i> taking the derivative.</li><li>The Power Rule only applies when \(x\) is in the base.</li><li>Don’t forget to subtract 1 from the power!</li></ol>`]],
  linearity: [
    ['blue', T`Derivative Properties (for any real number \(c\))`, T`<div class="pk-cols"><p>\(\frac{d}{dx}[c]=0\)</p><p>\(\frac{d}{dx}[x]=1\)</p><p>\(\frac{d}{dx}[f(x)+g(x)]=f'(x)+g'(x)\)</p><p>\(\frac{d}{dx}[cf(x)]=cf'(x)\)</p></div>`]],
  basic: [
    ['red', T`Trigonometric Derivatives`, T`\[\frac{d}{dx}[\sin x]=\cos x\qquad\qquad\frac{d}{dx}[\cos x]=-\sin x\]Use S, C, −S, −C (<b>S</b>anta <b>C</b>laus <b>S</b>anta <b>C</b>laus) to remember the order of derivatives!`],
    ['red', T`Transcendental Derivatives`, T`\[\frac{d}{dx}[e^x]=e^x\qquad\qquad\frac{d}{dx}[\ln x]=\frac1x\]`]],
  product: [
    ['red', T`Product Rule`, T`\[\frac{d}{dx}\left[f(x)\cdot g(x)\right]=f'(x)g(x)+f(x)g'(x)\]`]],
  quotient: [
    ['red', T`Quotient Rule`, T`\[\frac{d}{dx}\left[\frac{f(x)}{g(x)}\right]=\frac{g(x)f'(x)-f(x)g'(x)}{(g(x))^2}\]Remember it as “low d-high minus high d-low, over low low.”`]],
  trig: [
    ['red', T`Other Trigonometric Derivatives`, T`<div class="pk-cols pk-c2"><p>\(\frac{d}{dx}[\tan x]=\sec^2x\)</p><p>\(\frac{d}{dx}[\sec x]=\sec x\tan x\)</p><p>\(\frac{d}{dx}[\cot x]=-\csc^2x\)</p><p>\(\frac{d}{dx}[\csc x]=-\csc x\cot x\)</p></div>`]],
  chain: [
    ['red', T`Chain Rule`, T`\[\frac{d}{dx}\left[f(g(x))\right]=f'(g(x))\cdot g'(x)\]`],
    ['red', T`Chain Rule: the original rules with \(u\) instead of \(x\)`, T`<div class="pk-cols"><p>\(\frac{d}{dx}[u^n]=n\,u^{n-1}\cdot u'\)</p><p>\(\frac{d}{dx}[\sin u]=\cos u\cdot u'\)</p><p>\(\frac{d}{dx}[\cos u]=-\sin u\cdot u'\)</p><p>\(\frac{d}{dx}[e^u]=e^u\cdot u'\)</p><p>\(\frac{d}{dx}[\ln u]=\frac{u'}{u}\)</p></div>`]],
  implicit: [
    ['red', T`Steps for Implicit Differentiation`, T`<ol><li>Differentiate both sides of the equation with respect to \(x\). (Every time you differentiate a \(y\), multiply by \(\tfrac{dy}{dx}\).)</li><li>Collect all terms with \(\tfrac{dy}{dx}\) on the left side and all other terms on the right.</li><li>Factor out \(\tfrac{dy}{dx}\), then divide to solve for it.</li></ol>`]],
  inverse: [
    ['red', T`Derivative of Inverse Functions`, T`If \(f\) and \(g\) are inverse functions, then \(f(g(x))=x\), and therefore \(g'(x)=\frac{1}{f'(g(x))}\).`],
    ['red', T`Exponential and Logarithm Derivatives with a Base Other Than \(e\)`, T`<div class="pk-cols"><p>\(\frac{d}{dx}[a^u]=a^u\cdot\ln a\cdot u'\)</p><p>\(\frac{d}{dx}[\log_a u]=\frac{1}{u\cdot\ln a}\cdot u'\)</p><p>\((a\gt 0,\ a\neq1)\)</p></div>`]],
  invtrig: [
    ['red', T`Inverse Trig Derivatives`, T`<div class="pk-cols"><p>\(\frac{d}{dx}[\sin^{-1}u]=\frac{u'}{\sqrt{1-u^2}}\)</p><p>\(\frac{d}{dx}[\cos^{-1}u]=\frac{-u'}{\sqrt{1-u^2}}\)</p><p>\(\frac{d}{dx}[\tan^{-1}u]=\frac{u'}{1+u^2}\)</p></div>`]],
  higher: [
    ['red', T`Notation for Higher Order Derivatives`, T`<div class="pk-cols pk-c2"><p>Second: \(f''(x)\) or \(y''\) or \(\tfrac{d^2y}{dx^2}\)</p><p>Third: \(f'''(x)\) or \(y'''\) or \(\tfrac{d^3y}{dx^3}\)</p><p>Fourth: \(f^{(4)}(x)\) or \(y^{(4)}\) or \(\tfrac{d^4y}{dx^4}\)</p><p>\(n\)th: \(f^{(n)}(x)\) or \(y^{(n)}\) or \(\tfrac{d^ny}{dx^n}\)</p></div>`]],
  context: [
    ['red', T`Unit Analysis`, T`The units for \(f'(t)\) are the units of \(f(t)\) divided by the units for \(t\).`],
    ['red', T`N.U.T. (when explaining a derivative in context)`, T`<b>N</b>oun/Number: the subject of the problem and the numerical value<div class="pk-cols pk-c2"><p><b>U</b>nits: label with appropriate units</p><p><b>T</b>ime: the time <i>at</i> which the derivative was computed</p></div>`]],
  particle: [
    ['red', T`Position, Velocity, and Acceleration`, T`<div class="pk-cols"><p>Position: \(x(t)\)</p><p>Velocity: \(v(t)=x'(t)\)</p><p>Acceleration: \(a(t)=v'(t)=x''(t)\)</p></div>If \(v(t)\gt 0\), the particle is moving to the <b>right</b>. If \(v(t)\lt 0\), the particle is moving to the <b>left</b>.<br>A particle is <b>at rest</b> when \(v(t)=0\). To <b>change direction</b>, \(v(t)\) must change signs.<br>If \(a(t)\gt 0\), velocity is increasing. If \(a(t)\lt 0\), velocity is decreasing. <b>Speed</b> is \(|v(t)|\).`],
    ['green', T``, T`Speed is <b>increasing</b> when velocity and acceleration have the <b>same</b> sign.<br>Speed is <b>decreasing</b> when velocity and acceleration have <b>opposite</b> signs.`]],
  rateapps: [
    ['green', T``, T`To find a derivative at a point on a TI-84 calculator, press MATH, then 8 (nDeriv).`]],
  linear: [
    ['red', T`Concavity of a Function`, T`\(f(x)\) is <b>concave up</b> at \(x=c\) if the tangent line lies <b>below</b> the graph near the point of tangency.<br>\(f(x)\) is <b>concave down</b> at \(x=c\) if the tangent line lies <b>above</b> the graph near the point of tangency.`],
    ['red', T`Over and Under Approximations with Tangent Lines`, T`If \(f\) is <b>concave up</b>, a tangent line is <u class="pk-blank">below</u> the graph and gives an <u class="pk-blank">under</u> estimate.<br>If \(f\) is <b>concave down</b>, a tangent line is <u class="pk-blank">above</u> the graph and gives an <u class="pk-blank">over</u> estimate.`]],
  lhospital: [
    ['red', T`L’Hospital’s Rule`, T`If \(f\) and \(g\) are differentiable near \(x=c\) and \(\lim_{x\to c}f(x)\) and \(\lim_{x\to c}g(x)\) are <b>both</b> 0 or <b>both</b> \(\pm\infty\), then \[\lim_{x\to c}\frac{f(x)}{g(x)}=\lim_{x\to c}\frac{f'(x)}{g'(x)}\quad\text{(if the limit on the right exists or is }\pm\infty\text{).}\]`],
    ['green', T``, T`L’Hospital’s Rule can be applied more than once if the conditions hold each time.<br>On the AP exam, never write \(\frac00\). Instead, show the two limits approach 0 separately.`]],
  mvt: [
    ['blue', T`Mean Value Theorem (MVT)`, T`If \(f\) is continuous on \([a,b]\) and differentiable on \((a,b)\), then there is a number \(c\) in \((a,b)\) such that \(f'(c)=\frac{f(b)-f(a)}{b-a}\).<br>In words: at some point, the slope of the tangent line equals the slope of the secant line. This is an <b>existence</b> theorem.`]],
  evthm: [
    ['blue', T`Extreme Value Theorem (EVT)`, T`If \(f\) is continuous on the closed interval \([a,b]\), then \(f\) has a maximum value and a minimum value on \([a,b]\). These can occur at an endpoint or at a critical value inside the interval.`],
    ['blue', T`Critical Values`, T`Let \(f(c)\) be defined. If \(f'(c)=0\) or \(f'(c)\) does not exist, then \(c\) is a <b>critical value</b> of \(f\).<br>If \(f\) has a relative minimum or maximum at \(x=c\), then \(c\) is a critical value. But a critical value is not always a relative extremum: \(y=x^3\) has a critical value at \(x=0\) that is neither.`]],
  signs: [
    ['blue', T`Increasing and Decreasing (let \(f\) be differentiable)`, T`If \(f'(x)\gt 0\) on \((a,b)\), then \(f\) is <b>increasing</b> on \([a,b]\). If \(f'(x)\lt 0\) on \((a,b)\), then \(f\) is <b>decreasing</b> on \([a,b]\).`],
    ['red', T`Finding Intervals of Increase and Decrease with a Number Line`, T`<ol><li>Find the critical values of \(f\) (where \(f'(x)=0\) or \(f'(x)\) is undefined).</li><li>Place each critical value on a number line. Label the bottom \(f'\) and the top \(f\).</li><li>Use a test value in each interval to find the sign of \(f'(x)\). The sign tells you if \(f\) is increasing or decreasing.</li></ol>`],
    ['green', T``, T`<b>Example:</b> \(f(x)=x^3-6x^2\) &emsp; \(f'(x)=3x^2-12x=3x(x-4)=0\) when \(x=0\) and \(x=4\)<img class="pk-img" src="lab/pk/60.png" alt="Figure from the packet" style="width:425px">\(f\) is increasing on \((-\infty,0]\) and \([4,\infty)\) because \(f'(x)\gt 0\), and decreasing on \([0,4]\) because \(f'(x)\lt 0\).<br>\(f\) has a relative maximum at \(x=0\) (\(f'\) changes from \(+\) to \(-\)) and a relative minimum at \(x=4\) (\(f'\) changes from \(-\) to \(+\)).`]],
  firsttest: [
    ['blue', T`First Derivative Test (let \(x=c\) be a critical value of \(f\))`, T`If \(f'\) changes from <b>negative to positive</b> at \(x=c\), then \(f\) has a <b>relative minimum</b> at \(x=c\).<br>If \(f'\) changes from <b>positive to negative</b> at \(x=c\), then \(f\) has a <b>relative maximum</b> at \(x=c\).<br>If \(f'\) does not change sign at \(x=c\), then \(f\) has neither.`],
    ['red', T`Finding Intervals of Increase and Decrease with a Number Line`, T`<ol><li>Find the critical values of \(f\) (where \(f'(x)=0\) or \(f'(x)\) is undefined).</li><li>Place each critical value on a number line. Label the bottom \(f'\) and the top \(f\).</li><li>Use a test value in each interval to find the sign of \(f'(x)\). The sign tells you if \(f\) is increasing or decreasing.</li></ol>`],
    ['green', T``, T`<b>Example:</b> \(f(x)=x^3-6x^2\) &emsp; \(f'(x)=3x^2-12x=3x(x-4)=0\) when \(x=0\) and \(x=4\)<img class="pk-img" src="lab/pk/60.png" alt="Figure from the packet" style="width:425px">\(f\) is increasing on \((-\infty,0]\) and \([4,\infty)\) because \(f'(x)\gt 0\), and decreasing on \([0,4]\) because \(f'(x)\lt 0\).<br>\(f\) has a relative maximum at \(x=0\) (\(f'\) changes from \(+\) to \(-\)) and a relative minimum at \(x=4\) (\(f'\) changes from \(-\) to \(+\)).`]],
  evt: [
    ['blue', T`Extreme Value Theorem (EVT)`, T`If \(f\) is continuous on the closed interval \([a,b]\), then \(f\) has a maximum value and a minimum value on \([a,b]\). These can occur at an endpoint or at a critical value inside the interval.`],
    ['red', T`Finding Absolute Extrema of \(f\) on \([a,b]\) (the Candidates Test)`, T`<ol><li>Find the critical values of \(f\) on \((a,b)\) (where \(f'(x)=0\) or is undefined).</li><li>Make a table with the critical values <i>and</i> the endpoints.</li><li>Evaluate \(f(x)\) at each one. The largest \(y\)-value is the absolute maximum and the smallest is the absolute minimum.</li></ol>`],
    ['green', T``, T`The actual maximum or minimum is the \(y\)-value. <i>Where</i> it occurs is the \(x\)-value. Always substitute into \(f(x)\), not \(f'(x)\)!`],
    ['green', T``, T`<div class="pk-side"><div><b>Example:</b> Find the absolute extrema of \(f(x)=2x^2+8x\) on \([-5,0]\).<br>\(f'(x)=4x+8=0\) when \(x=-2\). Test \(x=-2\) and the endpoints in \(f(x)\).<br>The absolute maximum is 10 and occurs at \(x=-5\). The absolute minimum is \(-8\) and occurs at \(x=-2\).</div><table class="pk-t pk-c"><tr><th>\(x\)</th><th>\(f(x)\)</th></tr><tr><td>\(-5\)</td><td>\(10\)</td></tr><tr><td>\(-2\)</td><td>\(-8\)</td></tr><tr><td>\(0\)</td><td>\(0\)</td></tr></table></div>`]],
  concave: [
    ['blue', T`Concavity and Points of Inflection (let \(f\) be twice-differentiable)`, T`If \(f''(x)\gt 0\) (or \(f'\) is increasing) on \((a,b)\), then \(f\) is <b>concave up</b> on \((a,b)\).<br>If \(f''(x)\lt 0\) (or \(f'\) is decreasing) on \((a,b)\), then \(f\) is <b>concave down</b> on \((a,b)\).<br>If \(f''\) changes sign at \(x=c\) (or \(f'\) changes from increasing to decreasing or vice versa), then \(f\) has a <b>point of inflection</b> at \(x=c\).`],
    ['green', T``, T`<b>The FUN chart:</b> read down a column to see how \(f\), \(f'\), and \(f''\) are connected.<table class="pk-t pk-c"><tr><td>\(f\)</td><td>\(+\)</td><td>\(-\)</td><td>\(\nearrow\)</td><td>\(\searrow\)</td><td>\(\cup\)</td><td>\(\cap\)</td></tr><tr><td>\(f'\)</td><td></td><td></td><td>\(+\)</td><td>\(-\)</td><td>\(\nearrow\)</td><td>\(\searrow\)</td></tr><tr><td>\(f''\)</td><td></td><td></td><td></td><td></td><td>\(+\)</td><td>\(-\)</td></tr></table>`],
    ['red', T`Finding Intervals of Concavity with a Number Line`, T`<ol><li>Find where \(f''(x)=0\) or \(f''(x)\) is undefined.</li><li>Place each \(x\)-value on a number line. Label the bottom \(f''\) and the top \(f\).</li><li>Use a test value in each interval to find the sign of \(f''(x)\). The sign tells you if \(f\) is concave up or concave down.</li></ol>`],
    ['green', T``, T`<b>Example:</b> \(f(x)=\frac1{12}x^4-2x^2\) &emsp; \(f'(x)=\frac13x^3-4x\) &emsp; \(f''(x)=x^2-4=0\) when \(x=\pm2\)<img class="pk-img" src="lab/pk/62.png" alt="Figure from the packet" style="width:425px">\(f\) is concave up on \((-\infty,-2)\) and \((2,\infty)\) because \(f''(x)\gt 0\), and concave down on \((-2,2)\) because \(f''(x)\lt 0\).<br>\(f\) has points of inflection at \(x=-2\) and \(x=2\) because \(f''\) changes sign.`]],
  secondtest: [
    ['blue', T`Second Derivative Test (Relative Extrema)`, T`Let \(f'(c)=0\), and let \(f''\) exist near \(x=c\).<ol><li>If \(f''(c)\gt 0\) (\(f\) is concave up), then \(f\) has a relative <b>minimum</b> at \(x=c\).</li><li>If \(f''(c)\lt 0\) (\(f\) is concave down), then \(f\) has a relative <b>maximum</b> at \(x=c\).</li></ol>(If \(f''(c)=0\), the test is inconclusive.)`]],
  match: [
    ['green', T``, T`<b>The FUN chart:</b> read down a column to see how \(f\), \(f'\), and \(f''\) are connected.<table class="pk-t pk-c"><tr><td>\(f\)</td><td>\(+\)</td><td>\(-\)</td><td>\(\nearrow\)</td><td>\(\searrow\)</td><td>\(\cup\)</td><td>\(\cap\)</td></tr><tr><td>\(f'\)</td><td></td><td></td><td>\(+\)</td><td>\(-\)</td><td>\(\nearrow\)</td><td>\(\searrow\)</td></tr><tr><td>\(f''\)</td><td></td><td></td><td></td><td></td><td>\(+\)</td><td>\(-\)</td></tr></table>`]],
  optsetup: [
    ['red', T`Optimization Problems`, T`<ol><li>Identify the <b>primary equation</b> (what you want to maximize or minimize) and a <b>secondary equation</b> (a constraint), if needed.</li><li>Substitute until the primary equation has only one variable.</li><li>Find the absolute maximum or minimum by testing critical values and endpoints.</li></ol>`]],
  optimize: [
    ['red', T`Optimization Problems`, T`<ol><li>Identify the <b>primary equation</b> (what you want to maximize or minimize) and a <b>secondary equation</b> (a constraint), if needed.</li><li>Substitute until the primary equation has only one variable.</li><li>Find the absolute maximum or minimum by testing critical values and endpoints.</li></ol>`]],
  implicit2: [
    ['red', T`Horizontal and Vertical Tangents of Implicit Relations`, T`Horizontal tangent: set \(\frac{dy}{dx}=0\) (set the numerator equal to 0). &emsp; Vertical tangent: set the denominator of \(\frac{dy}{dx}\) equal to 0.`]],
  accrue: [
    ['green', T``, T`In Calculus, we write the answer to question 2 as \(\int_0^8w(t)\,dt\). This is called a <b>definite integral</b>.`]],
  sigma: [
    ['red', T`Integrals as a Limit of Riemann Sums (using right endpoints)`, T`<div class="pk-cols pk-c2"><p>Width of 1 rectangle: \(\frac{b-a}{n}\)</p><p>Height of 1 rectangle: \(f\left(a+\frac{b-a}{n}i\right)\)</p></div>Area of all rectangles: \(\lim_{n\to\infty}\sum_{i=1}^n\frac{b-a}{n}\,f\left(a+\frac{b-a}{n}i\right)=\int_a^bf(x)\,dx\)`],
    ['green', T``, T`<b>Example:</b> Write a limit for the area between \(f(x)=x^2\) and the \(x\)-axis on \([0,1]\).<div class="pk-cols"><p>Width: \(\frac{1-0}{n}=\frac1n\)</p><p>Height: \(f\left(0+\frac1ni\right)=\left(\frac in\right)^2\)</p><p>Area: \(\lim_{n\to\infty}\sum_{i=1}^n\frac1n\left(\frac in\right)^2=\int_0^1x^2\,dx\)</p></div>`]],
  accumulation: [
    ['blue', T`Fundamental Theorem of Calculus (FTC)`, T`If \(f\) is continuous on \([a,b]\), then<ol><li>If \(g(x)=\int_a^xf(t)\,dt\), then \(g'(x)=\frac{d}{dx}\left[\int_a^xf(t)\,dt\right]=f(x)\).</li><li>\(\int_a^bf'(x)\,dx=f(b)-f(a)\).</li></ol>`],
    ['blue', T`FTC with the Chain Rule`, T`If \(f\) is continuous and \(h(x)=\int_a^{g(x)}f(t)\,dt\), then \(h'(x)=f(g(x))\cdot g'(x)\).`]],
  props: [
    ['blue', T`Properties of Integrals`, T`<ol class="pk-c2"><li>Zero: \(\int_a^af(x)\,dx=0\)</li><li>Reversing: \(\int_b^af(x)\,dx=-\int_a^bf(x)\,dx\)</li><li>Constant multiple: \(\int_a^bk\,f(x)\,dx=k\int_a^bf(x)\,dx\)</li><li>Integral of a constant: \(\int_a^bk\,dx=k(b-a)\)</li><li>Sum: \(\int_a^b[f\pm g]\,dx=\int_a^bf\,dx\pm\int_a^bg\,dx\)</li><li>Additivity: \(\int_a^bf\,dx+\int_b^cf\,dx=\int_a^cf\,dx\)</li></ol>`]],
  ftc2: [
    ['blue', T`Fundamental Theorem of Calculus`, T`<div class="pk-cols pk-c2"><p>\(\int_a^bf'(x)\,dx=f(b)-f(a)\)</p><p>Initial condition form: \(f(b)=f(a)+\int_a^bf'(x)\,dx\)</p></div>`],
    ['green', T``, T`<b>FTC Example:</b> \(\int_1^3(x^2+4x)\,dx=\left[\frac13x^3+2x^2\right]_1^3=\left[\frac13(3)^3+2(3)^2\right]-\left[\frac13(1)^3+2(1)^2\right]=27-\frac73=\frac{74}3\)`],
    ['green', T``, T`To find a definite integral on a TI-84 calculator, press MATH, then 9 (fnInt).`]],
  family: [
    ['red', T`Basic Integral Rules`, T`<div class="pk-cols"><p>\(\int x^n\,dx=\frac1{n+1}x^{n+1}+C\ \ (n\neq-1)\)</p><p>\(\int\frac1x\,dx=\ln|x|+C\)</p><p>\(\int e^x\,dx=e^x+C\)</p><p>\(\int\sin x\,dx=-\cos x+C\)</p><p>\(\int\cos x\,dx=\sin x+C\)</p></div>For integrals without bounds, always include \(+C\). For definite integrals, it is not needed.`],
    ['red', T`Integrals of Other Trig Functions`, T`<div class="pk-cols pk-c3"><p>\(\int\sec^2x\,dx=\tan x+C\)</p><p>\(\int\sec x\tan x\,dx=\sec x+C\)</p><p>\(\int\tan x\,dx=-\ln|\cos x|+C\)</p><p>\(\int\csc^2x\,dx=-\cot x+C\)</p><p>\(\int\csc x\cot x\,dx=-\csc x+C\)</p><p>\(\int\cot x\,dx=\ln|\sin x|+C\)</p></div>`],
    ['green', T``, T`<b>FTC Example:</b> \(\int_1^3(x^2+4x)\,dx=\left[\frac13x^3+2x^2\right]_1^3=\left[\frac13(3)^3+2(3)^2\right]-\left[\frac13(1)^3+2(1)^2\right]=27-\frac73=\frac{74}3\)`]],
  usub: [
    ['red', T`Integration by \(u\)-Substitution`, T`<ol><li>Identify \(u\) and find \(du\).</li><li>Solve for \(dx\).</li><li>Rewrite everything in terms of \(u\) (for a definite integral, change the bounds too).</li><li>Integrate in terms of \(u\).</li><li>For an indefinite integral, substitute back to \(x\).</li></ol>`]],
  rewrite: [
    ['red', T`Integrals of Inverse Trig Functions`, T`\[\int\frac1{\sqrt{a^2-u^2}}\,du=\arcsin\left(\frac ua\right)+C\qquad\qquad\int\frac1{a^2+u^2}\,du=\frac1a\arctan\left(\frac ua\right)+C\]`]],
  parts: [
    ['blue', T`Integration by Parts`, T`\[\int u\,dv=uv-\int v\,du\]<b>LIATE Rule:</b> choose \(u\) to be whichever type of function comes first in this list. The rest is \(dv\).<div class="pk-cols"><p><b>L</b>ogarithmic</p><p><b>I</b>nverse trig</p><p><b>A</b>lgebraic (polynomial)</p><p><b>T</b>rigonometric</p><p><b>E</b>xponential</p></div>`]],
  partial: [
    ['blue', T`Integration by Partial Fractions`, T`When the denominator has two distinct linear factors: \(\frac{\text{numerator}}{(ax+b)(cx+d)}=\frac A{ax+b}+\frac B{cx+d}\)<ol><li>Factor the denominator.</li><li>Write the fraction with \(A\) and \(B\).</li><li>Clear denominators and solve for \(A\) and \(B\).</li><li>Integrate each part.</li></ol>`],
    ['green', T``, T`<b>Example:</b> \(\int\frac{3x+1}{(x+1)(x-2)}\,dx\). &emsp; \(3x+1=A(x-2)+B(x+1)\). &emsp; At \(x=2\): \(7=3B\). &emsp; At \(x=-1\): \(-2=-3A\). So \(A=\frac23\), \(B=\frac73\).\[\int\frac{2/3}{x+1}\,dx+\int\frac{7/3}{x-2}\,dx=\frac23\ln|x+1|+\frac73\ln|x-2|+C\]`]],
  improper: [
    ['blue', T`Improper Integrals`, T`<ol><li>Infinite bound: \(\int_a^\infty f(x)\,dx=\lim_{b\to\infty}\int_a^bf(x)\,dx\)</li><li>Infinite discontinuity at \(b\): \(\int_a^bf(x)\,dx=\lim_{c\to b^-}\int_a^cf(x)\,dx\) &emsp; At \(a\): \(\int_a^bf(x)\,dx=\lim_{c\to a^+}\int_c^bf(x)\,dx\)</li><li>Infinite discontinuity at \(c\) inside \((a,b)\): split into \(\int_a^cf(x)\,dx+\int_c^bf(x)\,dx\). If either part diverges, the integral diverges.</li></ol>If the limit exists, the integral <b>converges</b>. If not, it <b>diverges</b>.`],
    ['green', T``, T`<b>Example:</b> \(\int_1^\infty\frac1{x^2}\,dx=\lim_{b\to\infty}\int_1^b\frac1{x^2}\,dx=\lim_{b\to\infty}\left[-\frac1x\right]_1^b=\lim_{b\to\infty}\left(1-\frac1b\right)=1\) &nbsp;(converges)`]],
  modelde: [
    ['blue', T`Differential Equation`, T`A <b>differential equation</b> is an equation that involves \(x\), \(y\), and one or more derivatives of \(y\).<div class="pk-cols"><p><b>Examples:</b></p><p>\(y''+y'+y=0\)</p><p>\(\frac{dy}{dx}=x^2y^3\)</p><p>\(\frac{d^2y}{dx^2}+2\frac{dy}{dx}=5\)</p></div>`]],
  verify: [
    ['blue', T`Differential Equation`, T`A <b>differential equation</b> is an equation that involves \(x\), \(y\), and one or more derivatives of \(y\).<div class="pk-cols"><p><b>Examples:</b></p><p>\(y''+y'+y=0\)</p><p>\(\frac{dy}{dx}=x^2y^3\)</p><p>\(\frac{d^2y}{dx^2}+2\frac{dy}{dx}=5\)</p></div>`]],
  slope: [
    ['red', T`Drawing Solution Curves`, T`Go through the given point and follow the slopes. The curve must be a <b>function</b> and should reach the edge of the slope field if possible.`],
    ['red', T`Sketching Slope Fields`, T`Plug each point into \(\tfrac{dy}{dx}\). Slopes of 0 are horizontal, and slopes of 1 and \(-1\) are at \(45^\circ\). Draw the others with the correct relative steepness.`]],
  slopereason: [
    ['red', T`Drawing Solution Curves`, T`Go through the given point and follow the slopes. The curve must be a <b>function</b> and should reach the edge of the slope field if possible.`]],
  euler: [
    ['red', T`Euler’s Method`, T`Approximates the solution of \(\frac{dy}{dx}=F(x,y)\) through \((x_0,y_0)\) by taking small steps along tangent lines:<div class="pk-cols pk-c2"><p>new \(y\) = old \(y\) + (step size \(h\))\(\cdot\frac{dy}{dx}\)</p><p>new \(x\) = old \(x\) + \(h\)</p></div>`]],
  general: [
    ['green', T``, T`<b>Separation of variables</b> means moving each variable to its own side of the equation. You may only use multiplication or division to separate the variables.`],
    ['red', T`General Solutions to Differential Equations`, T`<ol class="pk-row"><li>Separate the variables.</li><li>Integrate each side. (Don’t forget \(+C\).)</li><li>Solve for \(y\).</li></ol>`]],
  separate: [
    ['green', T``, T`<b>Separation of variables</b> means moving each variable to its own side of the equation. You may only use multiplication or division to separate the variables.`],
    ['red', T`Particular Solutions to Differential Equations`, T`<ol class="pk-row"><li>Separate.</li><li>Integrate each side. (Don’t forget \(+C\).)</li><li>Find \(C\).</li><li>Solve for \(y\).</li></ol>`]],
  growth: [
    ['blue', T`Exponential Growth and Decay Models`, T`If \(y\gt 0\) and \(\frac{dy}{dt}=ky\), then the general solution is \(y=Ce^{kt}\), where \(C\) is the initial value of \(y\) and \(k\) is the constant of proportionality.<br>It is exponential <b>growth</b> when \(k\gt 0\) and exponential <b>decay</b> when \(k\lt 0\).`]],
  logistic: [
    ['blue', T`Logistic Growth Models`, T`<div class="pk-cols pk-c2"><p>Differential equation: \(\frac{dy}{dt}=ky\left(1-\frac yL\right)\)</p><p>Solution: \(y=\frac L{1+be^{-kt}}\)</p></div>\(L\) is the <b>carrying capacity</b> (the upper limit). The growth is fastest when \(y=\frac L2\).`]],
  average: [
    ['blue', T`Average Value`, T`<b>Mean Value Theorem for Integrals:</b> If \(f\) is continuous on \([a,b]\), there is a number \(c\) in \([a,b]\) such that \(\int_a^bf(x)\,dx=f(c)(b-a)\).<br><b>Average value</b> of \(f\) on \([a,b]\): \(\frac1{b-a}\int_a^bf(x)\,dx\)`]],
  motion2: [
    ['blue', T`Particle Motion with Antiderivatives`, T`<div class="pk-cols pk-c2"><p>Total distance on \([a,b]\): \(\int_a^b|v(t)|\,dt\)</p><p>Displacement on \([a,b]\): \(\int_a^bv(t)\,dt\)</p><p>Position at \(t=b\): \(x(b)=x(a)+\int_a^bv(t)\,dt\)</p><p>Average velocity on \([a,b]\): \(\frac1{b-a}\int_a^bv(t)\,dt\)</p><p>Average acceleration on \([a,b]\): \(\frac1{b-a}\int_a^ba(t)\,dt\)</p></div>`]],
  tank: [
    ['red', T`Unit Analysis`, T`Make a units chart for every contextual problem. <b>Example:</b> \(W(t)\) is the rate at which water flows into a tank, in gallons per hour.<div class="pk-cols"><p>\(\int W(t)\,dt\): gallons</p><p>\(W(t)\): gallons per hour</p><p>\(W'(t)\): gallons per hour\(^2\)</p></div>`],
    ['red', T`Rate-In Rate-Out Functions`, T`\[\text{Final Amount}=\text{Initial Amount}+\int\left[\text{Rate In}-\text{Rate Out}\right]dt\]`]],
  between: [
    ['blue', T`Area Between Two Curves with Vertical Rectangles (Top − Bottom)`, T`If \(f(x)\ge g(x)\) on \([a,b]\), the area between \(f\) and \(g\) from \(x=a\) to \(x=b\) is \(\int_a^b[f(x)-g(x)]\,dx\).`]],
  betweeny: [
    ['blue', T`Area Between Two Curves with Horizontal Rectangles (Right − Left)`, T`If \(f(y)\ge g(y)\) on \([c,d]\), the area between \(f\) and \(g\) from \(y=c\) to \(y=d\) is \(\int_c^d[f(y)-g(y)]\,dy\).`]],
  multiarea: [
    ['green', T``, T`If the curves intersect at more than two points, split the area into multiple regions and add the areas together.`]],
  cross: [
    ['blue', T`Volume of Solids with Known Cross Sections`, T`<div class="pk-cols pk-c2"><p>Cross sections perpendicular to the \(x\)-axis: \(V=\int_a^bA(x)\,dx\)</p><p>To the \(y\)-axis: \(V=\int_c^dA(y)\,dy\)</p></div>`]],
  cross2: [
    ['blue', T`Volume of Solids with Known Cross Sections`, T`<div class="pk-cols pk-c2"><p>Cross sections perpendicular to the \(x\)-axis: \(V=\int_a^bA(x)\,dx\)</p><p>To the \(y\)-axis: \(V=\int_c^dA(y)\,dy\)</p></div>`]],
  disc: [
    ['blue', T`Volume of Solids of Revolution: Discs`, T`If a region \(S\) <b>shares a side</b> with the line it is revolved about, each cross section is a disc with radius \(R\).<div class="pk-cols pk-c2"><p>Revolved about a horizontal line: \(V=\pi\int_a^b[R(x)]^2\,dx\)</p><p>Vertical line: \(V=\pi\int_c^d[R(y)]^2\,dy\)</p></div>`]],
  disc2: [
    ['blue', T`Volume of Solids of Revolution: Discs`, T`If a region \(S\) <b>shares a side</b> with the line it is revolved about, each cross section is a disc with radius \(R\).<div class="pk-cols pk-c2"><p>Revolved about a horizontal line: \(V=\pi\int_a^b[R(x)]^2\,dx\)</p><p>Vertical line: \(V=\pi\int_c^d[R(y)]^2\,dy\)</p></div>`]],
  washer1: [
    ['blue', T`Volume of Solids of Revolution: Washers`, T`If a region \(S\) <b>does not share a side</b> with the line it is revolved about, each cross section is a washer, where \(R\) is the big (outer) radius and \(r\) is the small (inner) radius.<div class="pk-cols pk-c2"><p>Horizontal line: \(V=\pi\int_a^b\left([R(x)]^2-[r(x)]^2\right)dx\)</p><p>Vertical line: \(V=\pi\int_c^d\left([R(y)]^2-[r(y)]^2\right)dy\)</p></div>`]],
  washer: [
    ['blue', T`Volume of Solids of Revolution: Washers`, T`If a region \(S\) <b>does not share a side</b> with the line it is revolved about, each cross section is a washer, where \(R\) is the big (outer) radius and \(r\) is the small (inner) radius.<div class="pk-cols pk-c2"><p>Horizontal line: \(V=\pi\int_a^b\left([R(x)]^2-[r(x)]^2\right)dx\)</p><p>Vertical line: \(V=\pi\int_c^d\left([R(y)]^2-[r(y)]^2\right)dy\)</p></div>`]],
  arc: [
    ['blue', T`Arc Length`, T`The length of the curve \(y=f(x)\) from \(x=a\) to \(x=b\) is \(L=\int_a^b\sqrt{1+\left(\frac{dy}{dx}\right)^2}\,dx\).`],
    ['green', T``, T`<b>Example:</b> Write an expression for the arc length of \(y=\frac12x^2\) from \(x=0\) to \(x=1\).<br>\(\frac{dy}{dx}=x\), so \(L=\int_0^1\sqrt{1+x^2}\,dx\)`]],
  paramdef: [
    ['blue', T`Parametric Equations`, T`If \(f\) and \(g\) are continuous functions of \(t\), the equations \(x=f(t)\) and \(y=g(t)\) are <b>parametric equations</b>, and \(t\) is the <b>parameter</b>. When you sketch the curve, plot points in order of increasing \(t\) and draw arrows to show the direction, or <b>orientation</b>.`],
    ['blue', T`Parametric Form of the Derivative`, T`If a smooth curve is given by \(x=f(t)\) and \(y=g(t)\), the slope at \((x,y)\) is \(\frac{dy}{dx}=\frac{dy/dt}{dx/dt}\), where \(\frac{dx}{dt}\neq0\).<div class="pk-cols pk-c2"><p><b>Horizontal tangent:</b> \(\frac{dy}{dt}=0\) but \(\frac{dx}{dt}\neq0\)</p><p><b>Vertical tangent:</b> \(\frac{dx}{dt}=0\) but \(\frac{dy}{dt}\neq0\)</p></div>`]],
  param2: [
    ['blue', T`Second Derivative in Parametric Form`, T`\[\frac{d^2y}{dx^2}=\frac{\frac{d}{dt}\left[\frac{dy}{dx}\right]}{dx/dt}\]`]],
  paramarc: [
    ['blue', T`Arc Length in Parametric Form (and Distance Traveled)`, T`If a smooth curve is given by \(x=f(t)\) and \(y=g(t)\) and does not intersect itself on \(a\le t\le b\) (except possibly at the endpoints), then its arc length is \[L=\int_a^b\sqrt{\left(\frac{dx}{dt}\right)^2+\left(\frac{dy}{dt}\right)^2}\,dt\] The total <b>distance traveled</b> by a particle on \(a\le t\le b\) is given by the same integral.`]],
  vecdiff: [
    ['green', T``, T`Work with each component of a vector-valued function separately. If \(f(t)=\langle x(t),y(t)\rangle\), then \(f'(t)=\langle x'(t),y'(t)\rangle\).`]],
  vector: [
    ['green', T``, T`Work with each component of a vector-valued function separately. If \(f(t)=\langle x(t),y(t)\rangle\), then \(f'(t)=\langle x'(t),y'(t)\rangle\).`]],
  parametric: [
    ['blue', T`Velocity, Acceleration, and Speed`, T`For a particle with position \(\mathbf r(t)=\langle x(t),y(t)\rangle\):<div class="pk-cols"><p><b>Velocity:</b> \(\mathbf v(t)=\langle x'(t),y'(t)\rangle\)</p><p><b>Acceleration:</b> \(\mathbf a(t)=\langle x''(t),y''(t)\rangle\)</p><p><b>Speed:</b> \(\sqrt{[x'(t)]^2+[y'(t)]^2}\)</p></div>`]],
  polarslope: [
    ['blue', T`Polar Coordinates`, T`A point \(P\) is named by \((r,\theta)\), where \(|r|\) is its distance from the pole (origin) and \(\theta\) is the angle from the polar axis (the positive \(x\)-axis). If \(r\) is negative, plot the point in the opposite direction.`],
    ['red', T`Coordinate Conversions`, T`<div class="pk-cols pk-c2"><p>Polar to rectangular: \(x=r\cos\theta\) and \(y=r\sin\theta\)</p><p>Rectangular to polar: \(r=\sqrt{x^2+y^2}\) and \(\tan\theta=\frac yx\)</p></div>(Check the quadrant: if \(x\lt 0\), add \(\pi\) to \(\tan^{-1}\left(\frac yx\right)\).)`],
    ['red', T`Slope in Polar Form`, T`Use \(x=r\cos\theta\) and \(y=r\sin\theta\) as parametric equations. If \(r=f(\theta)\), then \[\frac{dy}{dx}=\frac{dy/d\theta}{dx/d\theta}=\frac{f(\theta)\cos\theta+f'(\theta)\sin\theta}{-f(\theta)\sin\theta+f'(\theta)\cos\theta}\]`]],
  polar: [
    ['blue', T`Area in Polar Coordinates`, T`If \(f\) is continuous on \([\alpha,\beta]\), the area of the region bounded by \(r=f(\theta)\) between \(\theta=\alpha\) and \(\theta=\beta\) is \(A=\frac12\int_\alpha^\beta[f(\theta)]^2\,d\theta\).`]],
  twopolar: [
    ['blue', T`Area Between Two Polar Curves`, T`Find where the curves intersect, then subtract the inside from the outside:<br>\(A=\frac12\int_\alpha^\beta\left([r_{\text{outer}}]^2-[r_{\text{inner}}]^2\right)d\theta\).`]],
  series: [
    ['blue', T`Limit of a Sequence`, T`If the terms of a sequence \(\{a_n\}\) approach a real number \(L\) as \(n\) increases, then \(\lim_{n\to\infty}a_n=L\) and the sequence <b>converges</b> to \(L\). If the limit does not exist, the sequence <b>diverges</b>.`],
    ['blue', T`Infinite Series and Partial Sums`, T`An <b>infinite series</b> is the sum of the terms of a sequence: \(\sum_{n=1}^\infty a_n=a_1+a_2+a_3+\cdots\)<br>Its <b>partial sums</b> are \(S_1=a_1\), &ensp; \(S_2=a_1+a_2\), &ensp; \(S_n=a_1+a_2+\cdots+a_n\). If \(\lim_{n\to\infty}S_n=L\), the series converges to \(L\).`]],
  geometric: [
    ['blue', T`Convergence of a Geometric Series`, T`\[\sum_{n=0}^\infty ar^n=a+ar+ar^2+\cdots+ar^n+\cdots,\quad a\neq0\]<ul class="pk-c2"><li>If \(|r|\lt 1\), the series converges to \(\frac{\text{first term}}{1-r}\).</li><li>If \(|r|\ge1\), the series diverges.</li></ul>`]],
  nthterm: [
    ['blue', T`\(n\)th Term Test for Divergence`, T`<p class="pk-mid">If \(\lim_{n\to\infty}a_n\neq0\), then \(\sum_{n=1}^\infty a_n\) <b>diverges</b>.</p>`],
    ['green', T``, T`If \(\lim_{n\to\infty}a_n=0\), the test is <b>inconclusive</b>. The series might converge or it might diverge. You need another test.`]],
  integraltest: [
    ['blue', T`The Integral Test`, T`If \(f\) is <b>positive, continuous, and decreasing</b> for \(x\ge m\) and \(a_n=f(n)\), then \(\sum_{n=m}^\infty a_n\) and \(\int_m^\infty f(x)\,dx\) either both converge or both diverge.`]],
  pseries: [
    ['blue', T`\(p\)-Series`, T`A <b>\(p\)-series</b> has the form \(\sum_{n=1}^\infty\frac1{n^p}=\frac1{1^p}+\frac1{2^p}+\frac1{3^p}+\cdots\), where \(p\gt 0\). It <b>converges</b> if \(p\gt 1\) and <b>diverges</b> if \(0\lt p\le1\).<br>The <b>harmonic series</b> \(\sum_{n=1}^\infty\frac1n\) is a \(p\)-series with \(p=1\), so it diverges.`]],
  compare: [
    ['green', T``, T`Small changes can stop our earlier tests from working. \(\sum_{n=1}^\infty\frac1{n^3}\) is a \(p\)-series, but \(\sum_{n=1}^\infty\frac1{n^3+1}\) is not. \(\sum_{n=0}^\infty\frac1{2^n}\) is geometric, but \(\sum_{n=0}^\infty\frac n{2^n}\) is not. In these cases, try comparing to a series you know.`],
    ['blue', T`Direct Comparison Test`, T`Let \(0\lt a_n\le b_n\) for all \(n\).<ol><li>If the larger series \(\sum b_n\) converges, then the smaller series \(\sum a_n\) converges.</li><li>If the smaller series \(\sum a_n\) diverges, then the larger series \(\sum b_n\) diverges.</li></ol>`],
    ['blue', T`Limit Comparison Test`, T`If \(a_n\gt 0\), \(b_n\gt 0\), and \(\lim_{n\to\infty}\frac{a_n}{b_n}=L\), where \(L\) is <b>finite and positive</b>, then \(\sum a_n\) and \(\sum b_n\) either both converge or both diverge.`]],
  alternating: [
    ['blue', T`Alternating Series Test (AST)`, T`An <b>alternating series</b> has terms that alternate signs: \(\sum_{n=1}^\infty(-1)^na_n\) or \(\sum_{n=1}^\infty(-1)^{n+1}a_n\), where \(a_n\gt 0\).<br>It converges if (1) \(\lim_{n\to\infty}a_n=0\) and (2) \(a_{n+1}\le a_n\) for all \(n\) (the terms are nonincreasing).`],
    ['green', T``, T`<b>To show that terms are nonincreasing</b>, show one of these: &ensp; \(a_{n+1}-a_n\le0\), &ensp; \(\frac{a_{n+1}}{a_n}\le1\), &ensp; or \(f'(x)\le0\), where \(a_n=f(n)\).`]],
  ratio: [
    ['blue', T`The Ratio Test`, T`Let \(L=\lim_{n\to\infty}\left|\frac{a_{n+1}}{a_n}\right|\).<ul><li>If \(L\lt 1\), \(\sum a_n\) converges.</li><li>If \(L\gt 1\) or \(L=\infty\), \(\sum a_n\) diverges.</li><li>If \(L=1\), the test is inconclusive.</li></ul>`],
    ['red', T`Strategies for Testing Series: A Recap of Unit 10A`, T`<ol><li>Does the \(n\)th term approach 0? If not, the series diverges.</li><li>Is the series one of the special types: geometric, \(p\)-series, or alternating?</li><li>Can the Integral Test or the Ratio Test be applied?</li><li>Can the series be compared to a \(p\)-series or a geometric series?</li></ol>`]],
  absolute: [
    ['red', T`Strategies for Testing Series: A Recap of Unit 10A`, T`<ol><li>Does the \(n\)th term approach 0? If not, the series diverges.</li><li>Is the series one of the special types: geometric, \(p\)-series, or alternating?</li><li>Can the Integral Test or the Ratio Test be applied?</li><li>Can the series be compared to a \(p\)-series or a geometric series?</li></ol>`],
    ['blue', T`Absolute and Conditional Convergence`, T`<ul><li>\(\sum a_n\) is <b>absolutely convergent</b> if \(\sum|a_n|\) converges. (If \(\sum|a_n|\) converges, then \(\sum a_n\) also converges.)</li><li>\(\sum a_n\) is <b>conditionally convergent</b> if \(\sum a_n\) converges but \(\sum|a_n|\) diverges. <b>Example:</b> \(\sum_{n=1}^\infty\frac{(-1)^{n+1}}n\)</li></ul>`]],
  alterror: [
    ['blue', T`Alternating Series Error Bound`, T`If a series converges by the Alternating Series Test, then the error from approximating the sum \(S\) with the partial sum \(S_n\) is at most the size of the <b>first term left out</b>: \(|S-S_n|\le|a_{n+1}|\).`]],
  center: [
    ['green', T``, T`A tangent line at \(x=c\), \(P_1(x)=f(c)+f'(c)(x-c)\), matches the value and slope of \(f\) at \(c\). Adding terms that match \(f''(c)\), \(f'''(c)\), and so on makes a better approximation: \(P_2(x)=f(c)+f'(c)(x-c)+\frac{f''(c)}2(x-c)^2\)`],
    ['blue', T`Taylor and Maclaurin Polynomials`, T`The <b>\(n\)th Taylor polynomial</b> for \(f\) centered at \(c\) is \[P_n(x)=f(c)+f'(c)(x-c)+\frac{f''(c)}{2!}(x-c)^2+\cdots+\frac{f^{(n)}(c)}{n!}(x-c)^n\] If \(c=0\), it is also called the <b>\(n\)th Maclaurin polynomial</b>.`]],
  lagrange: [
    ['blue', T`Taylor’s Theorem and the Lagrange Error Bound`, T`The error in using \(P_n(x)\) to approximate \(f(x)\) is \(|R_n(x)|=|f(x)-P_n(x)|\). If \(f\) is differentiable through order \(n+1\), then \[|R_n(x)|\le\left|\frac{\max f^{(n+1)}(z)}{(n+1)!}(x-c)^{n+1}\right|\] where \(\max f^{(n+1)}(z)\) is the largest value of \(\left|f^{(n+1)}(z)\right|\) for \(z\) between \(c\) and \(x\).`]],
  interval: [
    ['blue', T`Power Series`, T`A <b>power series</b> centered at \(c\) has the form \(\sum_{n=0}^\infty a_n(x-c)^n=a_0+a_1(x-c)+a_2(x-c)^2+\cdots\). Exactly one of these is true:<ul><li>It converges only at \(x=c\) \((R=0)\).</li><li>It converges for all \(x\) \((R=\infty)\).</li><li>It converges for \(|x-c|\lt R\) and diverges for \(|x-c|\gt R\). Test each endpoint separately.</li></ul>\(R\) is the <b>radius of convergence</b>. All \(x\) where the series converges make up the <b>interval of convergence</b>.`],
    ['blue', T`Differentiating and Integrating Power Series`, T`Differentiate or integrate a power series term by term. The <b>radius</b> of convergence stays the same, but the endpoints may change.<div class="pk-cols"><p>\(f(x)=\sum_{n=0}^\infty a_n(x-c)^n\)</p><p>\(f'(x)=\sum_{n=1}^\infty na_n(x-c)^{n-1}\)</p><p>\(\int f(x)\,dx=C+\sum_{n=0}^\infty a_n\frac{(x-c)^{n+1}}{n+1}\)</p></div>`]],
  taylor: [
    ['blue', T`Taylor and Maclaurin Series`, T`The <b>Taylor series</b> for \(f(x)\) at \(c\) is \(\sum_{n=0}^\infty\frac{f^{(n)}(c)}{n!}(x-c)^n=f(c)+f'(c)(x-c)+\frac{f''(c)}{2!}(x-c)^2+\cdots\). If \(c=0\), it is the <b>Maclaurin series</b>.`]],
  manip: [
    ['blue', T`Differentiating and Integrating Power Series`, T`Differentiate or integrate a power series term by term. The <b>radius</b> of convergence stays the same, but the endpoints may change.<div class="pk-cols"><p>\(f(x)=\sum_{n=0}^\infty a_n(x-c)^n\)</p><p>\(f'(x)=\sum_{n=1}^\infty na_n(x-c)^{n-1}\)</p><p>\(\int f(x)\,dx=C+\sum_{n=0}^\infty a_n\frac{(x-c)^{n+1}}{n+1}\)</p></div>`],
    ['blue', T`Taylor and Maclaurin Series`, T`The <b>Taylor series</b> for \(f(x)\) at \(c\) is \(\sum_{n=0}^\infty\frac{f^{(n)}(c)}{n!}(x-c)^n=f(c)+f'(c)(x-c)+\frac{f''(c)}{2!}(x-c)^2+\cdots\). If \(c=0\), it is the <b>Maclaurin series</b>.`]],
}))(String.raw);
