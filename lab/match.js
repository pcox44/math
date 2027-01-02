// MATCH THEM UP: a matching activity under the quick checks, so students see a whole set of problems at once.
// Each topic has one or more sets. A set has:
//   b: the button name (only needed when a topic has more than one set)
//   p: the directions
//   h: the two column headings
//   m: the pairs, [left, right]. The left column stays in this order and the right column is shuffled.
// A third item in a pair is only for the automatic math check (it isn't shown). Put 'bc' as the fourth item to show a pair on the BC page only.
// Every pair in a set needs a different right side.
(()=>{
'use strict';
const T=String.raw;
const MATCH={
/* ---------- Unit 1 ---------- */
whichlimit:[{p:'Match each limit to the first step that works.',h:['Limit','First step'],m:[
 [T`\(\lim_{x\to3}(x^2+1)\)`,'Plug in'],
 [T`\(\lim_{x\to2}\frac{x^2-4}{x-2}\)`,'Factor and cancel'],
 [T`\(\lim_{x\to0}\frac{\sqrt{x+4}-2}{x}\)`,'Multiply by the conjugate'],
 [T`\(\lim_{x\to0}\frac{\frac1{x+2}-\frac12}{x}\)`,'Combine the fractions on top'],
 [T`\(\lim_{x\to0}\frac{\sin3x}{x}\)`,T`Use \(\lim_{\theta\to0}\frac{\sin\theta}{\theta}=1\)`],
 [T`\(\lim_{x\to5}\frac{x+1}{x-5}\)`,'It gives a number over 0, so check each side']]}],
/* ---------- Units 2 and 3 ---------- */
power:[{p:'Match each function to its derivative.',h:[T`\(f(x)\)`,T`\(f'(x)\)`],m:[
 [T`\(x^7\)`,T`\(7x^6\)`,'D(x=>7*x**6,x=>x**7)'],
 [T`\(\frac1{x^2}\)`,T`\(-\frac2{x^3}\)`,'D(x=>-2/x**3,x=>1/x**2)'],
 [T`\(\sqrt x\)`,T`\(\frac1{2\sqrt x}\)`,'D(x=>1/(2*Math.sqrt(x)),x=>Math.sqrt(x))'],
 [T`\(\sqrt[3]{x^2}\)`,T`\(\frac2{3\sqrt[3]x}\)`,'D(x=>2/(3*Math.cbrt(x)),x=>Math.cbrt(x*x))'],
 [T`\(\frac5x\)`,T`\(-\frac5{x^2}\)`,'D(x=>-5/x**2,x=>5/x)'],
 [T`\(\pi^2\)`,T`\(0\)`,'D(x=>0,x=>Math.PI**2)']]}],
basic:[{p:'Match each function to its derivative.',h:[T`\(f(x)\)`,T`\(f'(x)\)`],m:[
 [T`\(\sin x\)`,T`\(\cos x\)`,'D(Math.cos,Math.sin)'],
 [T`\(\cos x\)`,T`\(-\sin x\)`,'D(x=>-Math.sin(x),Math.cos)'],
 [T`\(-\cos x\)`,T`\(\sin x\)`,'D(Math.sin,x=>-Math.cos(x))'],
 [T`\(e^x+x\)`,T`\(e^x+1\)`,'D(x=>Math.exp(x)+1,x=>Math.exp(x)+x)'],
 [T`\(\ln x\)`,T`\(\frac1x\)`,'D(x=>1/x,Math.log)'],
 [T`\(3\ln x\)`,T`\(\frac3x\)`,'D(x=>3/x,x=>3*Math.log(x))']]}],
trig:[{p:'Match each function to its derivative.',h:[T`\(f(x)\)`,T`\(f'(x)\)`],m:[
 [T`\(\tan x\)`,T`\(\sec^2x\)`,'D(x=>1/Math.cos(x)**2,Math.tan)'],
 [T`\(\sec x\)`,T`\(\sec x\tan x\)`,'D(x=>Math.tan(x)/Math.cos(x),x=>1/Math.cos(x))'],
 [T`\(\cot x\)`,T`\(-\csc^2x\)`,'D(x=>-1/Math.sin(x)**2,x=>1/Math.tan(x))'],
 [T`\(\csc x\)`,T`\(-\csc x\cot x\)`,'D(x=>-1/Math.sin(x)/Math.tan(x),x=>1/Math.sin(x))'],
 [T`\(\sin x\)`,T`\(\cos x\)`,'D(Math.cos,Math.sin)'],
 [T`\(\cos x\)`,T`\(-\sin x\)`,'D(x=>-Math.sin(x),Math.cos)']]}],
chain:[{p:'Match each function to its derivative.',h:[T`\(f(x)\)`,T`\(f'(x)\)`],m:[
 [T`\((3x+1)^5\)`,T`\(15(3x+1)^4\)`,'D(x=>15*(3*x+1)**4,x=>(3*x+1)**5)'],
 [T`\(\sin(x^2)\)`,T`\(2x\cos(x^2)\)`,'D(x=>2*x*Math.cos(x*x),x=>Math.sin(x*x))'],
 [T`\(e^{3x}\)`,T`\(3e^{3x}\)`,'D(x=>3*Math.exp(3*x),x=>Math.exp(3*x))'],
 [T`\(\ln(x^2+1)\)`,T`\(\frac{2x}{x^2+1}\)`,'D(x=>2*x/(x*x+1),x=>Math.log(x*x+1))'],
 [T`\(\sqrt{4x+1}\)`,T`\(\frac2{\sqrt{4x+1}}\)`,'D(x=>2/Math.sqrt(4*x+1),x=>Math.sqrt(4*x+1))'],
 [T`\(\cos^3x\)`,T`\(-3\cos^2x\sin x\)`,'D(x=>-3*Math.cos(x)**2*Math.sin(x),x=>Math.cos(x)**3)']]}],
invtrig:[{p:'Match each function to its derivative.',h:[T`\(f(x)\)`,T`\(f'(x)\)`],m:[
 [T`\(\arcsin x\)`,T`\(\frac1{\sqrt{1-x^2}}\)`,'D(x=>1/Math.sqrt(1-x*x),Math.asin,[.1,.2,.3,.4])'],
 [T`\(\arccos x\)`,T`\(-\frac1{\sqrt{1-x^2}}\)`,'D(x=>-1/Math.sqrt(1-x*x),Math.acos,[.1,.2,.3,.4])'],
 [T`\(\arctan x\)`,T`\(\frac1{1+x^2}\)`,'D(x=>1/(1+x*x),Math.atan)'],
 [T`\(\arcsin(2x)\)`,T`\(\frac2{\sqrt{1-4x^2}}\)`,'D(x=>2/Math.sqrt(1-4*x*x),x=>Math.asin(2*x),[.1,.2,.3,.4])'],
 [T`\(\arctan(x^2)\)`,T`\(\frac{2x}{1+x^4}\)`,'D(x=>2*x/(1+x**4),x=>Math.atan(x*x))'],
 [T`\(\arctan(3x)\)`,T`\(\frac3{1+9x^2}\)`,'D(x=>3/(1+9*x*x),x=>Math.atan(3*x))']]}],
select:[{p:'Match each function to the rule you use first.',h:['Function','Start with'],m:[
 [T`\(y=x^3\sin x\)`,'Product rule'],
 [T`\(y=\frac{x^2}{x+1}\)`,'Quotient rule'],
 [T`\(y=\sin(x^3)\)`,'Chain rule'],
 [T`\(y=\frac{x^4+1}{x^2}\)`,'Split the fraction, then use the power rule'],
 [T`\(x^2+y^2=25\)`,'Implicit differentiation'],
 [T`\(y=5x^4-3x\)`,'Power rule only']]}],
/* ---------- Unit 4 ---------- */
lhospital:[{p:'Each limit gives 0/0 or ∞/∞. Match it to its value.',h:['Limit','Value'],m:[
 [T`\(\lim_{x\to0}\frac{e^x-1}x\)`,T`\(1\)`,'L(x=>(Math.exp(x)-1)/x,0,1)'],
 [T`\(\lim_{x\to0}\frac{1-\cos x}{x^2}\)`,T`\(\frac12\)`,'L(x=>(1-Math.cos(x))/x**2,0,.5)'],
 [T`\(\lim_{x\to\infty}\frac{\ln x}x\)`,T`\(0\)`,'L(x=>Math.log(x)/x,Infinity,0)'],
 [T`\(\lim_{x\to0}\frac{\sin3x}x\)`,T`\(3\)`,'L(x=>Math.sin(3*x)/x,0,3)'],
 [T`\(\lim_{x\to2}\frac{x^3-8}{x-2}\)`,T`\(12\)`,'L(x=>(x**3-8)/(x-2),2,12)'],
 [T`\(\lim_{x\to0}\frac{e^{2x}-1}x\)`,T`\(2\)`,'L(x=>(Math.exp(2*x)-1)/x,0,2)']]}],
/* ---------- Unit 6: integration ---------- */
accrue:[{p:T`Water flows into a tank at \(r(t)\) gallons per minute, with \(t\) in minutes. Match each expression to what it means.`,h:['Expression','Meaning'],m:[
 [T`\(r(3)\)`,'How fast water flows in at 3 minutes, in gallons per minute'],
 [T`\(r'(3)\)`,'How fast the flow rate is changing at 3 minutes, in gallons per minute per minute'],
 [T`\(\int_0^3r(t)\,dt\)`,'Gallons that flow in during the first 3 minutes'],
 [T`\(\int_3^6r(t)\,dt\)`,'Gallons that flow in from minute 3 to minute 6'],
 [T`\(50+\int_0^3r(t)\,dt\)`,'Gallons in the tank at 3 minutes, if it started with 50'],
 [T`\(r(t)\cdot\Delta t\)`,'Gallons that flow in during one short stretch of time']]}],
riemann:[{p:T`Each sum estimates \(\int_0^2x^2\,dx\). Match each one to its setup.`,h:['Estimate','Setup'],m:[
 ['Left sum, 4 equal intervals',T`\(0.5(0+0.25+1+2.25)\)`,'N(.5*(0+.25+1+2.25),1.75)'],
 ['Right sum, 4 equal intervals',T`\(0.5(0.25+1+2.25+4)\)`,'N(.5*(.25+1+2.25+4),3.75)'],
 ['Midpoint sum, 4 equal intervals',T`\(0.5(0.0625+0.5625+1.5625+3.0625)\)`,'N(.5*(.0625+.5625+1.5625+3.0625),2.625)'],
 ['Trapezoidal sum, 4 equal intervals',T`\(\frac{0.5}2\big(0+2(0.25)+2(1)+2(2.25)+4\big)\)`,'N(.25*(0+.5+2+4.5+4),2.75)'],
 ['Left sum, 2 equal intervals',T`\(1(0+1)\)`],
 ['Right sum, 2 equal intervals',T`\(1(1+4)\)`]]}],
sigma:[{p:'Match each limit of a Riemann sum to its definite integral. Read the bounds carefully.',h:['Riemann sum','Integral'],m:[
 [T`\(\lim_{n\to\infty}\sum_{k=1}^n\frac3n\left(2+\frac{3k}n\right)^2\)`,T`\(\int_2^5x^2\,dx\)`,'S((k,n)=>3/n*(2+3*k/n)**2,39)'],
 [T`\(\lim_{n\to\infty}\sum_{k=1}^n\frac3n\left(\frac{3k}n\right)^2\)`,T`\(\int_0^3x^2\,dx\)`,'S((k,n)=>3/n*(3*k/n)**2,9)'],
 [T`\(\lim_{n\to\infty}\sum_{k=1}^n\frac2n\left(1+\frac{2k}n\right)^2\)`,T`\(\int_1^3x^2\,dx\)`,'S((k,n)=>2/n*(1+2*k/n)**2,26/3)'],
 [T`\(\lim_{n\to\infty}\sum_{k=1}^n\frac2n\sqrt{1+\frac{2k}n}\)`,T`\(\int_1^3\sqrt x\,dx\)`,'S((k,n)=>2/n*Math.sqrt(1+2*k/n),2/3*(3**1.5-1))'],
 [T`\(\lim_{n\to\infty}\sum_{k=1}^n\frac4n\left(\frac{4k}n\right)^3\)`,T`\(\int_0^4x^3\,dx\)`,'S((k,n)=>4/n*(4*k/n)**3,64)'],
 [T`\(\lim_{n\to\infty}\sum_{k=1}^n\frac5ne^{5k/n}\)`,T`\(\int_0^5e^x\,dx\)`,'S((k,n)=>5/n*Math.exp(5*k/n),Math.exp(5)-1)']]}],
accumulation:[{p:'Match each derivative to its answer.',h:['Derivative','Answer'],m:[
 [T`\(\frac d{dx}\int_1^x\sqrt{t^3+1}\,dt\)`,T`\(\sqrt{x^3+1}\)`,'A(t=>Math.sqrt(t**3+1),x=>1,x=>x,x=>Math.sqrt(x**3+1))'],
 [T`\(\frac d{dx}\int_x^1\sqrt{t^3+1}\,dt\)`,T`\(-\sqrt{x^3+1}\)`,'A(t=>Math.sqrt(t**3+1),x=>x,x=>1,x=>-Math.sqrt(x**3+1))'],
 [T`\(\frac d{dx}\int_1^{x^2}\sqrt{t^3+1}\,dt\)`,T`\(2x\sqrt{x^6+1}\)`,'A(t=>Math.sqrt(t**3+1),x=>1,x=>x*x,x=>2*x*Math.sqrt(x**6+1))'],
 [T`\(\frac d{dx}\int_1^{3x}\sqrt{t^3+1}\,dt\)`,T`\(3\sqrt{27x^3+1}\)`,'A(t=>Math.sqrt(t**3+1),x=>1,x=>3*x,x=>3*Math.sqrt(27*x**3+1))'],
 [T`\(\frac d{dx}\int_1^{\sin x}\sqrt{t^3+1}\,dt\)`,T`\(\cos x\sqrt{\sin^3x+1}\)`,'A(t=>Math.sqrt(t**3+1),x=>1,Math.sin,x=>Math.cos(x)*Math.sqrt(Math.sin(x)**3+1))'],
 [T`\(\frac d{dx}\int_x^{x^2}\sqrt{t^3+1}\,dt\)`,T`\(2x\sqrt{x^6+1}-\sqrt{x^3+1}\)`,'A(t=>Math.sqrt(t**3+1),x=>x,x=>x*x,x=>2*x*Math.sqrt(x**6+1)-Math.sqrt(x**3+1))']]}],
gbehave:[{p:T`\(g(x)=\int_0^xf(t)\,dt\). Match each fact about \(f\) to what it tells you about \(g\).`,h:[T`The graph of \(f\)`,T`So \(g\)`],m:[
 [T`\(f\) is positive`,T`\(g\) is increasing`],
 [T`\(f\) is negative`,T`\(g\) is decreasing`],
 [T`\(f\) changes from positive to negative`,T`\(g\) has a relative maximum`],
 [T`\(f\) changes from negative to positive`,T`\(g\) has a relative minimum`],
 [T`\(f\) is increasing`,T`\(g\) is concave up`],
 [T`\(f\) changes from increasing to decreasing`,T`\(g\) has a point of inflection`]]}],
props:[{p:T`\(\int_0^3f(x)\,dx=5\), \(\int_3^7f(x)\,dx=-2\) and \(\int_0^3g(x)\,dx=4\). Match each integral to its value.`,h:['Integral','Value'],m:[
 [T`\(\int_0^7f(x)\,dx\)`,T`\(3\)`],
 [T`\(\int_3^0f(x)\,dx\)`,T`\(-5\)`],
 [T`\(\int_7^3f(x)\,dx\)`,T`\(2\)`],
 [T`\(\int_0^3\big(2f(x)-g(x)\big)\,dx\)`,T`\(6\)`],
 [T`\(\int_0^3\big(f(x)+1\big)\,dx\)`,T`\(8\)`],
 [T`\(\int_3^3f(x)\,dx\)`,T`\(0\)`]]}],
ftc2:[{p:'Match each definite integral to its value.',h:['Integral','Value'],m:[
 [T`\(\int_1^32x\,dx\)`,T`\(8\)`,'V(x=>2*x,1,3,8)'],
 [T`\(\int_0^\pi\sin x\,dx\)`,T`\(2\)`,'V(Math.sin,0,Math.PI,2)'],
 [T`\(\int_1^e\frac1x\,dx\)`,T`\(1\)`,'V(x=>1/x,1,Math.E,1)'],
 [T`\(\int_0^1e^x\,dx\)`,T`\(e-1\)`,'V(Math.exp,0,1,Math.E-1)'],
 [T`\(\int_0^2(x^2-1)\,dx\)`,T`\(\frac23\)`,'V(x=>x*x-1,0,2,2/3)'],
 [T`\(\int_{-1}^1x^3\,dx\)`,T`\(0\)`,'V(x=>x**3,-1,1,0)']]}],
family:[
 {b:'Powers',p:'Match each integral to its antiderivative.',h:['Integral','Antiderivative'],m:[
 [T`\(\int x^5\,dx\)`,T`\(\frac{x^6}6+C\)`,'D(x=>x**5,x=>x**6/6)'],
 [T`\(\int\frac1{x^3}\,dx\)`,T`\(-\frac1{2x^2}+C\)`,'D(x=>1/x**3,x=>-1/(2*x*x))'],
 [T`\(\int\sqrt x\,dx\)`,T`\(\frac23x^{3/2}+C\)`,'D(Math.sqrt,x=>2/3*x**1.5)'],
 [T`\(\int\frac1{\sqrt x}\,dx\)`,T`\(2\sqrt x+C\)`,'D(x=>1/Math.sqrt(x),x=>2*Math.sqrt(x))'],
 [T`\(\int7\,dx\)`,T`\(7x+C\)`,'D(x=>7,x=>7*x)'],
 [T`\(\int\frac1x\,dx\)`,T`\(\ln|x|+C\)`,'D(x=>1/x,Math.log)']]},
 {b:'Trig',p:'Match each integral to its antiderivative.',h:['Integral','Antiderivative'],m:[
 [T`\(\int\sin x\,dx\)`,T`\(-\cos x+C\)`,'D(Math.sin,x=>-Math.cos(x))'],
 [T`\(\int\cos x\,dx\)`,T`\(\sin x+C\)`,'D(Math.cos,Math.sin)'],
 [T`\(\int\sec^2x\,dx\)`,T`\(\tan x+C\)`,'D(x=>1/Math.cos(x)**2,Math.tan)'],
 [T`\(\int\sec x\tan x\,dx\)`,T`\(\sec x+C\)`,'D(x=>Math.tan(x)/Math.cos(x),x=>1/Math.cos(x))'],
 [T`\(\int\csc^2x\,dx\)`,T`\(-\cot x+C\)`,'D(x=>1/Math.sin(x)**2,x=>-1/Math.tan(x))'],
 [T`\(\int\csc x\cot x\,dx\)`,T`\(-\csc x+C\)`,'D(x=>1/Math.sin(x)/Math.tan(x),x=>-1/Math.sin(x))']]},
 {b:'e, ln and inverse trig',p:'Match each integral to its antiderivative.',h:['Integral','Antiderivative'],m:[
 [T`\(\int e^x\,dx\)`,T`\(e^x+C\)`,'D(Math.exp,Math.exp)'],
 [T`\(\int e^{3x}\,dx\)`,T`\(\frac13e^{3x}+C\)`,'D(x=>Math.exp(3*x),x=>Math.exp(3*x)/3)'],
 [T`\(\int2^x\,dx\)`,T`\(\frac{2^x}{\ln2}+C\)`,'D(x=>2**x,x=>2**x/Math.LN2)'],
 [T`\(\int\frac3x\,dx\)`,T`\(3\ln|x|+C\)`,'D(x=>3/x,x=>3*Math.log(x))'],
 [T`\(\int\frac1{1+x^2}\,dx\)`,T`\(\arctan x+C\)`,'D(x=>1/(1+x*x),Math.atan)'],
 [T`\(\int\frac1{\sqrt{1-x^2}}\,dx\)`,T`\(\arcsin x+C\)`,'D(x=>1/Math.sqrt(1-x*x),Math.asin,[.1,.2,.3,.4])']]}],
usub:[
 {b:'Choose u',p:T`Match each integral to the best choice of \(u\). That's the first step.`,h:['Integral',T`Let \(u=\)`],m:[
 [T`\(\int x(x^2+1)^3\,dx\)`,T`\(x^2+1\)`],
 [T`\(\int e^{\sin x}\cos x\,dx\)`,T`\(\sin x\)`],
 [T`\(\int\frac{\ln x}x\,dx\)`,T`\(\ln x\)`],
 [T`\(\int\frac{x^2}{x^3+5}\,dx\)`,T`\(x^3+5\)`],
 [T`\(\int\tan^3x\sec^2x\,dx\)`,T`\(\tan x\)`],
 [T`\(\int\frac{e^{\sqrt x}}{\sqrt x}\,dx\)`,T`\(\sqrt x\)`]]},
 {b:'Antiderivatives',p:'Now match the same integrals to their antiderivatives.',h:['Integral','Antiderivative'],m:[
 [T`\(\int x(x^2+1)^3\,dx\)`,T`\(\frac18(x^2+1)^4+C\)`,'D(x=>x*(x*x+1)**3,x=>(x*x+1)**4/8)'],
 [T`\(\int e^{\sin x}\cos x\,dx\)`,T`\(e^{\sin x}+C\)`,'D(x=>Math.exp(Math.sin(x))*Math.cos(x),x=>Math.exp(Math.sin(x)))'],
 [T`\(\int\frac{\ln x}x\,dx\)`,T`\(\frac12(\ln x)^2+C\)`,'D(x=>Math.log(x)/x,x=>Math.log(x)**2/2)'],
 [T`\(\int\frac{x^2}{x^3+5}\,dx\)`,T`\(\frac13\ln|x^3+5|+C\)`,'D(x=>x*x/(x**3+5),x=>Math.log(x**3+5)/3)'],
 [T`\(\int\tan^3x\sec^2x\,dx\)`,T`\(\frac14\tan^4x+C\)`,'D(x=>Math.tan(x)**3/Math.cos(x)**2,x=>Math.tan(x)**4/4)'],
 [T`\(\int\frac{e^{\sqrt x}}{\sqrt x}\,dx\)`,T`\(2e^{\sqrt x}+C\)`,'D(x=>Math.exp(Math.sqrt(x))/Math.sqrt(x),x=>2*Math.exp(Math.sqrt(x)))']]}],
rewrite:[
 {b:'Rewrite first',p:'Match each fraction to the way you rewrite it before you integrate.',h:['Integrand','Rewritten'],m:[
 [T`\(\frac{x^2+3}{x+1}\)`,T`\(x-1+\frac4{x+1}\)`,'E(x=>(x*x+3)/(x+1),x=>x-1+4/(x+1))'],
 [T`\(\frac{2x+5}{x+2}\)`,T`\(2+\frac1{x+2}\)`,'E(x=>(2*x+5)/(x+2),x=>2+1/(x+2))'],
 [T`\(\frac{x^2}{x^2+1}\)`,T`\(1-\frac1{x^2+1}\)`,'E(x=>x*x/(x*x+1),x=>1-1/(x*x+1))'],
 [T`\(\frac{x^3-1}{x-1}\)`,T`\(x^2+x+1\)`,'E(x=>(x**3-1)/(x-1),x=>x*x+x+1)'],
 [T`\(\frac1{x^2+4x+13}\)`,T`\(\frac1{(x+2)^2+9}\)`,'E(x=>1/(x*x+4*x+13),x=>1/((x+2)**2+9))'],
 [T`\(\frac1{x^2-6x+10}\)`,T`\(\frac1{(x-3)^2+1}\)`,'E(x=>1/(x*x-6*x+10),x=>1/((x-3)**2+1))']]},
 {b:'Antiderivatives',p:'Now match each integral to its antiderivative.',h:['Integral','Antiderivative'],m:[
 [T`\(\int\frac{x^2+3}{x+1}\,dx\)`,T`\(\frac{x^2}2-x+4\ln|x+1|+C\)`,'D(x=>(x*x+3)/(x+1),x=>x*x/2-x+4*Math.log(x+1))'],
 [T`\(\int\frac{2x+5}{x+2}\,dx\)`,T`\(2x+\ln|x+2|+C\)`,'D(x=>(2*x+5)/(x+2),x=>2*x+Math.log(x+2))'],
 [T`\(\int\frac{x^2}{x^2+1}\,dx\)`,T`\(x-\arctan x+C\)`,'D(x=>x*x/(x*x+1),x=>x-Math.atan(x))'],
 [T`\(\int\frac{x^3-1}{x-1}\,dx\)`,T`\(\frac{x^3}3+\frac{x^2}2+x+C\)`,'D(x=>(x**3-1)/(x-1),x=>x**3/3+x*x/2+x)'],
 [T`\(\int\frac1{x^2+4x+13}\,dx\)`,T`\(\frac13\arctan\frac{x+2}3+C\)`,'D(x=>1/(x*x+4*x+13),x=>Math.atan((x+2)/3)/3)'],
 [T`\(\int\frac1{x^2-6x+10}\,dx\)`,T`\(\arctan(x-3)+C\)`,'D(x=>1/(x*x-6*x+10),x=>Math.atan(x-3))']]}],
parts:[
 {b:'Choose u and dv',p:T`Match each integral to its \(u\) and \(dv\). That's the first step.`,h:['Integral',T`\(u\) and \(dv\)`],m:[
 [T`\(\int xe^{2x}\,dx\)`,T`\(u=x,\ dv=e^{2x}\,dx\)`],
 [T`\(\int x\cos x\,dx\)`,T`\(u=x,\ dv=\cos x\,dx\)`],
 [T`\(\int x^2\ln x\,dx\)`,T`\(u=\ln x,\ dv=x^2\,dx\)`],
 [T`\(\int\ln x\,dx\)`,T`\(u=\ln x,\ dv=dx\)`],
 [T`\(\int\arctan x\,dx\)`,T`\(u=\arctan x,\ dv=dx\)`],
 [T`\(\int x^2\sin x\,dx\)`,T`\(u=x^2,\ dv=\sin x\,dx\)`]]},
 {b:'Antiderivatives',p:'Now match the same integrals to their antiderivatives.',h:['Integral','Antiderivative'],m:[
 [T`\(\int xe^{2x}\,dx\)`,T`\(\frac12xe^{2x}-\frac14e^{2x}+C\)`,'D(x=>x*Math.exp(2*x),x=>x*Math.exp(2*x)/2-Math.exp(2*x)/4)'],
 [T`\(\int x\cos x\,dx\)`,T`\(x\sin x+\cos x+C\)`,'D(x=>x*Math.cos(x),x=>x*Math.sin(x)+Math.cos(x))'],
 [T`\(\int x^2\ln x\,dx\)`,T`\(\frac{x^3}3\ln x-\frac{x^3}9+C\)`,'D(x=>x*x*Math.log(x),x=>x**3/3*Math.log(x)-x**3/9)'],
 [T`\(\int\ln x\,dx\)`,T`\(x\ln x-x+C\)`,'D(Math.log,x=>x*Math.log(x)-x)'],
 [T`\(\int\arctan x\,dx\)`,T`\(x\arctan x-\frac12\ln(1+x^2)+C\)`,'D(Math.atan,x=>x*Math.atan(x)-Math.log(1+x*x)/2)'],
 [T`\(\int x^2\sin x\,dx\)`,T`\(-x^2\cos x+2x\sin x+2\cos x+C\)`,'D(x=>x*x*Math.sin(x),x=>-x*x*Math.cos(x)+2*x*Math.sin(x)+2*Math.cos(x))']]}],
partial:[
 {b:'Split the fraction',p:'Match each fraction to its partial fractions.',h:['Fraction','Partial fractions'],m:[
 [T`\(\frac{5x+1}{(x-1)(x+2)}\)`,T`\(\frac2{x-1}+\frac3{x+2}\)`,'E(x=>(5*x+1)/((x-1)*(x+2)),x=>2/(x-1)+3/(x+2))'],
 [T`\(\frac{x+5}{(x-1)(x+2)}\)`,T`\(\frac2{x-1}-\frac1{x+2}\)`,'E(x=>(x+5)/((x-1)*(x+2)),x=>2/(x-1)-1/(x+2))'],
 [T`\(\frac{4x}{(x+1)(x-1)}\)`,T`\(\frac2{x+1}+\frac2{x-1}\)`,'E(x=>4*x/((x+1)*(x-1)),x=>2/(x+1)+2/(x-1))'],
 [T`\(\frac1{x^2-1}\)`,T`\(\frac{1/2}{x-1}-\frac{1/2}{x+1}\)`,'E(x=>1/(x*x-1),x=>.5/(x-1)-.5/(x+1))'],
 [T`\(\frac3{x(x+3)}\)`,T`\(\frac1x-\frac1{x+3}\)`,'E(x=>3/(x*(x+3)),x=>1/x-1/(x+3))'],
 [T`\(\frac{2x+3}{x(x+3)}\)`,T`\(\frac1x+\frac1{x+3}\)`,'E(x=>(2*x+3)/(x*(x+3)),x=>1/x+1/(x+3))']]},
 {b:'Antiderivatives',p:'Now match each integral to its antiderivative.',h:['Integral','Antiderivative'],m:[
 [T`\(\int\frac{5x+1}{(x-1)(x+2)}\,dx\)`,T`\(2\ln|x-1|+3\ln|x+2|+C\)`,'D(x=>(5*x+1)/((x-1)*(x+2)),x=>2*Math.log(x-1)+3*Math.log(x+2),[2.5,3,4.5])'],
 [T`\(\int\frac{x+5}{(x-1)(x+2)}\,dx\)`,T`\(2\ln|x-1|-\ln|x+2|+C\)`,'D(x=>(x+5)/((x-1)*(x+2)),x=>2*Math.log(x-1)-Math.log(x+2),[2.5,3,4.5])'],
 [T`\(\int\frac{4x}{(x+1)(x-1)}\,dx\)`,T`\(2\ln|x+1|+2\ln|x-1|+C\)`,'D(x=>4*x/((x+1)*(x-1)),x=>2*Math.log(x+1)+2*Math.log(x-1),[2.5,3,4.5])'],
 [T`\(\int\frac1{x^2-1}\,dx\)`,T`\(\frac12\ln|x-1|-\frac12\ln|x+1|+C\)`,'D(x=>1/(x*x-1),x=>Math.log(x-1)/2-Math.log(x+1)/2,[2.5,3,4.5])'],
 [T`\(\int\frac3{x(x+3)}\,dx\)`,T`\(\ln|x|-\ln|x+3|+C\)`,'D(x=>3/(x*(x+3)),x=>Math.log(x)-Math.log(x+3))'],
 [T`\(\int\frac{2x+3}{x(x+3)}\,dx\)`,T`\(\ln|x|+\ln|x+3|+C\)`,'D(x=>(2*x+3)/(x*(x+3)),x=>Math.log(x)+Math.log(x+3))']]}],
improper:[{p:'Match each improper integral to its value.',h:['Integral','Value'],m:[
 [T`\(\int_1^\infty\frac1{x^2}\,dx\)`,T`\(1\)`,'N(0-(-1/1),1)'],
 [T`\(\int_0^\infty e^{-2x}\,dx\)`,T`\(\frac12\)`,'V(x=>Math.exp(-2*x),0,40,.5)'],
 [T`\(\int_0^1\frac1{\sqrt x}\,dx\)`,T`\(2\)`,'N(2*Math.sqrt(1)-2*Math.sqrt(0),2)'],
 [T`\(\int_0^\infty\frac1{1+x^2}\,dx\)`,T`\(\frac\pi2\)`,'N(Math.atan(1e12)-Math.atan(0),Math.PI/2)'],
 [T`\(\int_0^8x^{-1/3}\,dx\)`,T`\(6\)`,'N(1.5*8**(2/3),6)'],
 [T`\(\int_1^\infty\frac1x\,dx\)`,'It diverges']]}],
selectint:[
 {b:'Which move?',p:'Match each integral to the move that gets it started.',h:['Integral','First move'],m:[
 [T`\(\int x\sqrt{x^2+9}\,dx\)`,T`\(u\)-substitution`],
 [T`\(\int\frac{x^2+1}{x-1}\,dx\)`,'Long division'],
 [T`\(\int\frac1{x^2+2x+5}\,dx\)`,'Complete the square'],
 [T`\(\int x^2(x+3)\,dx\)`,'Multiply it out, then use the power rule'],
 [T`\(\int\frac3{1+x^2}\,dx\)`,'A basic rule. No setup needed.'],
 [T`\(\int x\ln x\,dx\)`,'Integration by parts',,'bc'],
 [T`\(\int\frac1{x^2-4}\,dx\)`,'Partial fractions',,'bc']]},
 {b:'Look-alikes',p:'These look alike but need different moves. Match each integral to its antiderivative.',h:['Integral','Antiderivative'],m:[
 [T`\(\int\frac x{x^2+4}\,dx\)`,T`\(\frac12\ln(x^2+4)+C\)`,'D(x=>x/(x*x+4),x=>Math.log(x*x+4)/2)'],
 [T`\(\int\frac1{x^2+4}\,dx\)`,T`\(\frac12\arctan\frac x2+C\)`,'D(x=>1/(x*x+4),x=>Math.atan(x/2)/2)'],
 [T`\(\int\frac{x^2}{x^2+4}\,dx\)`,T`\(x-2\arctan\frac x2+C\)`,'D(x=>x*x/(x*x+4),x=>x-2*Math.atan(x/2))'],
 [T`\(\int\frac{x^3}{x^2+4}\,dx\)`,T`\(\frac{x^2}2-2\ln(x^2+4)+C\)`,'D(x=>x**3/(x*x+4),x=>x*x/2-2*Math.log(x*x+4))'],
 [T`\(\int\frac x{\sqrt{x^2+4}}\,dx\)`,T`\(\sqrt{x^2+4}+C\)`,'D(x=>x/Math.sqrt(x*x+4),x=>Math.sqrt(x*x+4))'],
 [T`\(\int\frac1{x^2-4}\,dx\)`,T`\(\frac14\ln\left|\frac{x-2}{x+2}\right|+C\)`,'D(x=>1/(x*x-4),x=>Math.log((x-2)/(x+2))/4,[2.5,3,4.5])','bc']]}],
/* ---------- Unit 7 ---------- */
general:[{p:'Separate the variables. Match each differential equation to its general solution.',h:['Differential equation','General solution'],m:[
 [T`\(\frac{dy}{dx}=xy\)`,T`\(y=Ce^{x^2/2}\)`,'G((x,y)=>x*y,(x,C)=>C*Math.exp(x*x/2))'],
 [T`\(\frac{dy}{dx}=3y\)`,T`\(y=Ce^{3x}\)`,'G((x,y)=>3*y,(x,C)=>C*Math.exp(3*x))'],
 [T`\(\frac{dy}{dx}=\frac yx\)`,T`\(y=Cx\)`,'G((x,y)=>y/x,(x,C)=>C*x)'],
 [T`\(\frac{dy}{dx}=\frac xy\)`,T`\(y^2=x^2+C\)`,'G((x,y)=>x/y,(x,C)=>Math.sqrt(x*x+C*C+1))'],
 [T`\(\frac{dy}{dx}=e^{x-y}\)`,T`\(e^y=e^x+C\)`,'G((x,y)=>Math.exp(x-y),(x,C)=>Math.log(Math.exp(x)+C*C))'],
 [T`\(\frac{dy}{dx}=y^2\)`,T`\(y=-\frac1{x+C}\)`,'G((x,y)=>y*y,(x,C)=>-1/(x+C*C+3))']]}],
growth:[{p:T`Every model here is \(y=y_0e^{kt}\), with \(t\) in years. Match each situation to its \(k\).`,h:['Situation',T`\(k\)`],m:[
 ['Doubles every 5 years',T`\(\frac{\ln2}5\)`,'N(Math.exp(5*Math.LN2/5),2)'],
 ['Doubles every 2 years',T`\(\frac{\ln2}2\)`],
 ['Triples every 5 years',T`\(\frac{\ln3}5\)`,'N(Math.exp(5*Math.log(3)/5),3)'],
 ['Half-life of 5 years',T`\(-\frac{\ln2}5\)`,'N(Math.exp(-5*Math.LN2/5),.5)'],
 ['Half-life of 10 years',T`\(-\frac{\ln2}{10}\)`],
 ['Grows continuously at 5% per year',T`\(0.05\)`]]}],
/* ---------- Unit 8 ---------- */
average:[{p:'Match each function and interval to its average value.',h:['Function','Average value'],m:[
 [T`\(x^2\) on \([0,3]\)`,T`\(3\)`,'V(x=>x*x/3,0,3,3)'],
 [T`\(2x+1\) on \([1,5]\)`,T`\(7\)`,'V(x=>(2*x+1)/4,1,5,7)'],
 [T`\(\sqrt x\) on \([0,4]\)`,T`\(\frac43\)`,'V(x=>Math.sqrt(x)/4,0,4,4/3,1e-4)'],
 [T`\(\sin x\) on \([0,\pi]\)`,T`\(\frac2\pi\)`,'V(x=>Math.sin(x)/Math.PI,0,Math.PI,2/Math.PI)'],
 [T`\(e^x\) on \([0,1]\)`,T`\(e-1\)`,'V(Math.exp,0,1,Math.E-1)'],
 [T`\(\frac1x\) on \([1,e]\)`,T`\(\frac1{e-1}\)`,'V(x=>1/x/(Math.E-1),1,Math.E,1/(Math.E-1))']]}],
motion2:[{p:T`A particle moves along a line with velocity \(v(t)\) and acceleration \(a(t)\). Match each quantity to the expression that gives it.`,h:['Quantity','Expression'],m:[
 ['Displacement from t = 0 to t = 6',T`\(\int_0^6v(t)\,dt\)`],
 ['Total distance from t = 0 to t = 6',T`\(\int_0^6|v(t)|\,dt\)`],
 ['Position at t = 6, if x(0) = 2',T`\(2+\int_0^6v(t)\,dt\)`],
 ['Velocity at t = 6, if v(0) = 3',T`\(3+\int_0^6a(t)\,dt\)`],
 ['Average velocity from t = 0 to t = 6',T`\(\frac16\int_0^6v(t)\,dt\)`],
 ['Acceleration at t = 6',T`\(v'(6)\)`]]}],
between:[{p:'Match each region to the integral for its area.',h:['Region between','Area'],m:[
 [T`\(y=x\) and \(y=x^2\)`,T`\(\int_0^1(x-x^2)\,dx\)`],
 [T`\(y=\sqrt x\) and \(y=x\)`,T`\(\int_0^1(\sqrt x-x)\,dx\)`],
 [T`\(y=2x\) and \(y=x^2\)`,T`\(\int_0^2(2x-x^2)\,dx\)`],
 [T`\(y=x\) and \(y=x^3\), for \(x\ge0\)`,T`\(\int_0^1(x-x^3)\,dx\)`],
 [T`\(y=4-x^2\) and the x-axis`,T`\(\int_{-2}^2(4-x^2)\,dx\)`],
 [T`\(y=e^x\) and \(y=1\), from \(x=0\) to \(x=1\)`,T`\(\int_0^1(e^x-1)\,dx\)`]]}],
betweeny:[{p:'Slice sideways. Match each region to the integral for its area.',h:['Region between','Area'],m:[
 [T`\(x=y^2\) and \(x=4\)`,T`\(\int_{-2}^2(4-y^2)\,dy\)`],
 [T`\(x=y^2\) and \(x=y+2\)`,T`\(\int_{-1}^2(y+2-y^2)\,dy\)`],
 [T`\(x=y^2\) and \(x=2y\)`,T`\(\int_0^2(2y-y^2)\,dy\)`],
 [T`\(x=y\) and \(x=y^3\), for \(y\ge0\)`,T`\(\int_0^1(y-y^3)\,dy\)`],
 [T`\(y=\sqrt x\), the y-axis and \(y=2\)`,T`\(\int_0^2y^2\,dy\)`],
 [T`\(y=\ln x\), the y-axis, \(y=0\) and \(y=1\)`,T`\(\int_0^1e^y\,dy\)`]]}],
cross:[{p:T`The base is the region under \(y=f(x)\). Match each cross section to its area \(A(x)\).`,h:['Each slice is a',T`\(A(x)\)`],m:[
 [T`square with side \(f(x)\)`,T`\([f(x)]^2\)`],
 [T`rectangle, twice as tall as it is wide`,T`\(2[f(x)]^2\)`],
 [T`rectangle, half as tall as it is wide`,T`\(\frac12[f(x)]^2\)`],
 [T`rectangle with height 3`,T`\(3f(x)\)`],
 [T`rectangle with height 1`,T`\(f(x)\)`]]}],
cross2:[{p:T`The base is the region under \(y=f(x)\). Match each cross section to its area \(A(x)\).`,h:['Each slice is a',T`\(A(x)\)`],m:[
 [T`semicircle with diameter \(f(x)\)`,T`\(\frac\pi8[f(x)]^2\)`],
 [T`equilateral triangle with side \(f(x)\)`,T`\(\frac{\sqrt3}4[f(x)]^2\)`],
 [T`isosceles right triangle, leg \(f(x)\) on the base`,T`\(\frac12[f(x)]^2\)`],
 [T`isosceles right triangle, hypotenuse \(f(x)\) on the base`,T`\(\frac14[f(x)]^2\)`],
 [T`square with side \(f(x)\)`,T`\([f(x)]^2\)`]]}],
disc:[{p:'Match each solid to the integral for its volume.',h:['Spin this region','Volume'],m:[
 [T`under \(y=\sqrt x\), \(0\le x\le4\), around the x-axis`,T`\(\pi\int_0^4x\,dx\)`],
 [T`under \(y=x^2\), \(0\le x\le2\), around the x-axis`,T`\(\pi\int_0^2x^4\,dx\)`],
 [T`under \(y=e^x\), \(0\le x\le1\), around the x-axis`,T`\(\pi\int_0^1e^{2x}\,dx\)`],
 [T`under \(y=\frac1x\), \(1\le x\le3\), around the x-axis`,T`\(\pi\int_1^3\frac1{x^2}\,dx\)`],
 [T`between \(y=x^2\), \(y=4\) and the y-axis, around the y-axis`,T`\(\pi\int_0^4y\,dy\)`],
 [T`between \(y=x^3\), \(y=8\) and the y-axis, around the y-axis`,T`\(\pi\int_0^8y^{2/3}\,dy\)`]]}],
disc2:[{p:'Match each solid to the integral for its volume.',h:['Spin this region','Volume'],m:[
 [T`between \(y=x^2\) and \(y=4\), around \(y=4\)`,T`\(\pi\int_{-2}^2(4-x^2)^2\,dx\)`],
 [T`between \(y=x^2\) and \(y=1\), around \(y=1\)`,T`\(\pi\int_{-1}^1(1-x^2)^2\,dx\)`],
 [T`between \(y=\sqrt x\), \(y=2\) and the y-axis, around \(y=2\)`,T`\(\pi\int_0^4(2-\sqrt x)^2\,dx\)`],
 [T`under \(y=\sqrt x\), \(0\le x\le4\), around \(x=4\)`,T`\(\pi\int_0^2(4-y^2)^2\,dy\)`],
 [T`under \(y=x^2\), \(0\le x\le2\), around \(x=2\)`,T`\(\pi\int_0^4(2-\sqrt y)^2\,dy\)`],
 [T`under \(y=x\), \(0\le x\le3\), around \(x=3\)`,T`\(\pi\int_0^3(3-y)^2\,dy\)`]]}],
washer1:[{p:'Match each solid to the integral for its volume.',h:['Spin the region between','Volume'],m:[
 [T`\(y=x\) and \(y=x^2\), around the x-axis`,T`\(\pi\int_0^1(x^2-x^4)\,dx\)`],
 [T`\(y=x\) and \(y=x^2\), around the y-axis`,T`\(\pi\int_0^1(y-y^2)\,dy\)`],
 [T`\(y=\sqrt x\) and \(y=x\), around the x-axis`,T`\(\pi\int_0^1(x-x^2)\,dx\)`],
 [T`\(y=2x\) and \(y=x^2\), around the x-axis`,T`\(\pi\int_0^2(4x^2-x^4)\,dx\)`],
 [T`\(y=2x\) and \(y=x^2\), around the y-axis`,T`\(\pi\int_0^4\left(y-\frac{y^2}4\right)dy\)`],
 [T`\(y=x\) and \(y=x^3\), \(x\ge0\), around the x-axis`,T`\(\pi\int_0^1(x^2-x^6)\,dx\)`]]}],
washer:[{p:'Match each solid to the integral for its volume. Outer radius first.',h:['Spin the region between','Volume'],m:[
 [T`\(y=x\) and \(y=x^2\), around \(y=-1\)`,T`\(\pi\int_0^1{\big[(x+1)^2}-{(x^2+1)^2\big]}dx\)`],
 [T`\(y=x\) and \(y=x^2\), around \(y=2\)`,T`\(\pi\int_0^1{\big[(2-x^2)^2}-{(2-x)^2\big]}dx\)`],
 [T`\(y=x\) and \(y=x^2\), around \(x=-1\)`,T`\(\pi\int_0^1{\big[(\sqrt y+1)^2}-{(y+1)^2\big]}dy\)`],
 [T`\(y=x\) and \(y=x^2\), around \(x=3\)`,T`\(\pi\int_0^1{\big[(3-y)^2}-{(3-\sqrt y)^2\big]}dy\)`],
 [T`\(y=\sqrt x\) and \(y=x\), around \(y=-2\)`,T`\(\pi\int_0^1{\big[(\sqrt x+2)^2}-{(x+2)^2\big]}dx\)`],
 [T`\(y=\sqrt x\) and \(y=x\), around \(y=1\)`,T`\(\pi\int_0^1{\big[(1-x)^2}-{(1-\sqrt x)^2\big]}dx\)`]]}],
arc:[{p:'Match each curve to the integral for its arc length.',h:['Curve','Arc length'],m:[
 [T`\(y=x^2\) on \([0,1]\)`,T`\(\int_0^1\sqrt{1+4x^2}\,dx\)`],
 [T`\(y=x^3\) on \([0,1]\)`,T`\(\int_0^1\sqrt{1+9x^4}\,dx\)`],
 [T`\(y=e^x\) on \([0,1]\)`,T`\(\int_0^1\sqrt{1+e^{2x}}\,dx\)`],
 [T`\(y=\sin x\) on \([0,\pi]\)`,T`\(\int_0^\pi\sqrt{1+\cos^2x}\,dx\)`],
 [T`\(y=\ln x\) on \([1,e]\)`,T`\(\int_1^e\sqrt{1+\frac1{x^2}}\,dx\)`],
 [T`\(y=\frac23x^{3/2}\) on \([0,3]\)`,T`\(\int_0^3\sqrt{1+x}\,dx\)`]]}],
};
Object.assign(MATCH,self.MATCH_A2||{});/* the Algebra 2 sets live in lab/a2/match.js */
self.MATCH=MATCH;

/* ================= THE ACTIVITY ================= */
const $=i=>document.getElementById(i),bcPage=document.body.dataset.course==='bc',work=$('work');if(!work||!$('ti'))return;
const tex=e=>{if(self.renderMathInElement)renderMathInElement(e,{delimiters:[{left:'\\(',right:'\\)',display:false}],throwOnError:false,preProcess:q=>{const m=q.replace(/\\R(?![a-zA-Z])/g,'\\textcolor{#d9201f}').replace(/\\B(?![a-zA-Z])/g,'\\textcolor{#1769b5}');return /\\(lim|int|sum|frac)(?![a-z])/.test(m)?'\\displaystyle '+m:m}})};/* full-size fractions, so they're easy to read on a card */
const words=t=>self.mathWords&&mathWords(t)||t;
const box=document.createElement('div');box.id='mt';box.tabIndex=-1;box.hidden=true;
box.innerHTML='<div class="ask-top"><h3>Match Them Up</h3><span id="mt-n"></span></div><div id="mt-sets"></div><p id="mt-p"></p><div id="mt-grid"></div><p id="mt-say" aria-live="polite"></p><div id="mt-go"><button id="mt-re">Shuffle and Start Over</button></div>';
($('step')||null)?$('step').before(box):work.append(box);
let id=null,si=0,set=null,order=[],got=[],pick=null,miss=0,busy=0;
/* a shuffle that never starts a card across from its partner */
function shuffle(n,seed){let h=seed>>>0||1;const a=[...Array(n).keys()],r=()=>(h=Math.imul(h^h>>>15,2246822519)>>>0,h/4294967296);for(let t=0;t<20;t++){for(let i=n-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}if(n<2||a.every((v,i)=>v!==i))break}return a}
const seedOf=s=>{let h=7;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;return h};
function load(newId){id=newId;const sets=(MATCH[id]||[]).filter(s=>bcPage||!s.bc);box.hidden=!sets.length;if(!sets.length)return;if(si>=sets.length)si=0;
 $('mt-sets').innerHTML=sets.length>1?sets.map((s,i)=>`<button data-s="${i}" aria-pressed="${i===si}">${words(s.b)}</button>`).join(''):'';$('mt-sets').hidden=sets.length<2;
 start(sets[si],seedOf(id+si))}
function start(s,seed){set={...s,m:s.m.filter(p=>bcPage||p[3]!=='bc')};order=shuffle(set.m.length,seed);got=[];pick=null;miss=0;busy=0;
 $('mt-p').innerHTML=words(set.p);$('mt-say').textContent='';
 /* one grid, so each row is as tall as its taller card and the two columns line up */
 $('mt-grid').innerHTML=`<h4 style="grid-column:1">${words(set.h[0])}</h4><h4 style="grid-column:2">${words(set.h[1])}</h4>`+set.m.map((p,i)=>`<button class="mt-c" data-side="a" data-i="${i}" aria-pressed="false" style="grid-column:1;grid-row:${i+2}">${words(p[0])}</button>`).join('')+order.map((i,r)=>`<button class="mt-c" data-side="b" data-i="${i}" aria-pressed="false" style="grid-column:2;grid-row:${r+2}">${words(set.m[i][1])}</button>`).join('');
 tex(box);count()}
function count(){const n=set.m.length;$('mt-n').textContent=got.length===n?`All ${n} matched`+(miss?`, ${miss} ${miss===1?'miss':'misses'}`:', no misses'):`${got.length} of ${n} matched`}
const card=(side,i)=>box.querySelector(`.mt-c[data-side="${side}"][data-i="${i}"]`);
function choose(b){if(busy||b.classList.contains('done'))return;const side=b.dataset.side,i=+b.dataset.i;
 if(!pick||pick.side===side){if(pick)card(pick.side,pick.i).setAttribute('aria-pressed','false');if(pick&&pick.side===side&&pick.i===i){pick=null;return}pick={side,i};b.setAttribute('aria-pressed','true');return}
 const a=card(pick.side,pick.i),other=pick.i;pick=null;a.setAttribute('aria-pressed','false');
 if(other===i){got.push(i);const k=got.length;for(const e of[a,b]){e.classList.add('done');e.dataset.k=k;e.style.setProperty('--m',`var(--m${(k-1)%6})`);e.setAttribute('aria-description',`Matched, pair ${k}`)}
  $('mt-say').textContent=got.length===set.m.length?'You matched them all.':'Yes, that pair matches.';count();if(got.length===set.m.length)finish()}
 else{miss++;busy=1;for(const e of[a,b])e.classList.add('no');$('mt-say').textContent='Not a match. Try again.';setTimeout(()=>{for(const e of[a,b])e.classList.remove('no');busy=0},650);count()}}
/* once every pair is found, line each answer up beside its partner */
function finish(){set.m.forEach((p,i)=>card('b',i).style.gridRow=i+2);box.classList.add('lined')}
box.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.classList.contains('mt-c'))return choose(b);if(b.dataset.s!==undefined){si=+b.dataset.s;box.classList.remove('lined');return load(id)}if(b.id==='mt-re'){box.classList.remove('lined');const sets=(MATCH[id]||[]).filter(s=>bcPage||!s.bc);start(sets[si],Date.now())}});
/* the notes page redraws its title every time a topic opens, so watch for that */
const sync=()=>{const l=self.LAB&&LAB.cur;if(l&&l.id!==id){si=0;box.classList.remove('lined');load(l.id)}};
new MutationObserver(sync).observe($('ti'),{childList:true,characterData:true,subtree:true});sync();
})();
