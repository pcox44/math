// The "Explore" strip on every simulation: guess first, set it up with one tap, then check.
// Each simulation has a guess (q, options, right answer, how to test it, answer) and a few steps (question, setup, answer).
(()=>{
const E=i=>document.getElementById(i),fire=(e,t)=>e.dispatchEvent(new Event(t,{bubbles:true}));
const V=(i,v)=>{const e=E(i);e.value=v;fire(e,'input');fire(e,'change')},X=i=>E(i).click(),Q=s=>document.querySelector(s).click(),C=(i,on)=>{if(E(i).checked!==on)E(i).click()},N=n=>Q(`[data-n="${n}"]`);
/* Stick Drop finishes changing its target before it can run */
const T=(t,f)=>{const go=()=>{if(busy)return setTimeout(go,60);V('t',t);setTimeout(f,60)};go()};
const G={
'monty-hall':{g:['The host shows you a goat. Is it better to stay or switch?',['Stay','Switch','It doesn\'t matter'],1,()=>{V('n','3');X('clr');X('k')},'Switch. You win about 2/3 of the time by switching and 1/3 by staying. Your first pick is wrong 2/3 of the time, and then the other door has the prize.'],s:[
 ['Use 10 doors. The host opens 8 goats and leaves one other door. Do you still trust your first pick?',()=>{V('n','10');X('clr');X('k')},'No. Your first pick is right only 1 time in 10, so switching wins 9 times in 10.'],
 ['What is the chance of winning by switching with n doors?',()=>{V('n','5');X('clr');X('k')},'(n − 1)/n. You lose only if your first pick was right, and that chance is 1/n. With 5 doors it\'s 80%.'],
 ['Your friend says it\'s 50-50 because two doors are left. What would you tell them?',()=>{V('n','10');X('clr')},'The host isn\'t choosing at random. The host knows where the prize is and never opens that door, so the door they leave closed tells you something.']]},
penney:{g:['Which pattern is the best one to pick first?',['HHH','HTH','They\'re all tied'],1,()=>{C('rev',false);X('clr');Q('[data-p="HTH"]');X('k')},'Of these, HTH. It still wins only 1/3 of the time, but HHH wins 1/8. HTT, THH, and THT are also 1/3, and that\'s the best you can do going first.'],s:[
 ['Pick HHH. Why does THH almost always get there first?',()=>{C('rev',false);Q('[data-p="HHH"]');X('one')},'Unless the first three flips are HHH, there\'s a T right before the first HHH. That T makes THH show up earlier. So HHH wins only 1/8 of the time.'],
 ['What rule does the computer use? Try a few patterns and compare its letters with yours.',()=>{C('rev',false);Q('[data-p="HHT"]')},'It takes the opposite of your second letter, then your first two letters. For HHT, that\'s T then HH, so THH.'],
 ['Now the computer picks first. Can you win at least 2/3 of the time?',()=>C('rev',true),'Use its rule against it: the opposite of its second letter, then its first two letters.'],
 ['Find four patterns that beat each other in a circle, like rock, paper, scissors.',()=>{C('rev',false);Q('[data-p="THH"]')},'THH beats HHT, HHT beats HTT, HTT beats TTH, and TTH beats THH. There is no best pattern.']]},
blackwell:{g:['You see one of two hidden numbers. Can any plan beat 50%?',['No, it\'s a coin flip','Yes, by a little or a lot'],1,()=>{V('a',40);V('b',65);X('k')},'Yes. With 40 and 65 you win 62.5% of the time. Your random number lands between them 25% of the time, and then you can\'t lose.'],s:[
 ['Put the numbers far apart, then close together. What happens to your chance?',()=>{V('a',5);V('b',95);X('k')},'Far apart is easier. With 5 and 95 the chance is 95%. With 49 and 50 it\'s only 50.5%, but that\'s still more than half.'],
 ['Find two numbers that give exactly a 75% chance.',()=>{V('a',40);V('b',65)},'Any two numbers that are 50 apart, like 20 and 70. The chance is ½ + ½(50/100).'],
 ['Play one round at a time. Is your number below both, between, or above both?',()=>{V('a',30);V('b',70);X('one')},'Below both or above both, you win half the time. Between them, you win every time.'],
 ['Hide the numbers from yourself. Do you still beat 50%?',()=>{X('mys');X('k')},'Yes. You never needed to know the numbers. The trick works for any two different numbers.']]},
schur:{g:['With 2 colors, how far can you get before a + b = c in one color?',['4','5','You can go forever'],0,()=>{V('k',2);X('clear')},'4. Going to 5 is impossible, and the next step shows why.'],s:[
 ['Get to 5 with 2 colors. Start with 1 red. What does that force?',()=>{V('k',2);V('n',5);X('clear');C('hint',true);if(E('board'))E('board').children[0].click()},'1 is red, so 2 is blue (1 + 1). Then 4 is red (2 + 2), and 3 is blue (1 + 3). Now 5 can\'t be red (1 + 4) or blue (2 + 3).'],
 ['With 3 colors, get to 13. Is there more than one way?',()=>{V('k',3);X('clear')},'There are exactly 3 ways, if you don\'t count swapping the colors. In all of them, 1, 4, 10, and 13 share a color.'],
 ['Color all the odd numbers red. Why is red always safe?',()=>{V('k',3);X('clear');for(let i=0;i<13;i+=2)E('board').children[i].click()},'Odd + odd is even. So two red numbers never add up to a red number.']]},
airplane:{g:['The first person sits in a random seat. What\'s the chance the last of 36 people gets their own seat?',['About 1 in 36','1 in 3','1 in 2'],2,()=>{V('n',36);X('k')},'1 in 2. Most people guess it\'s close to 0.'],s:[
 ['Does the size of the plane matter? Try 100 seats, then 5.',()=>{V('n',100);X('k')},'No. It\'s 1/2 for every plane with at least 2 seats.'],
 ['Work out a plane with 2 seats, then 3 seats, by hand.',()=>{V('n',3);X('one')},'2 seats: person 1 picks right half the time. 3 seats: 1/3 right away, plus 1/3 · 1/2 if they take seat 2. That adds up to 1/2 again.'],
 ['Board one person at a time. When does the mess end for good?',()=>{V('n',12);X('one')},'As soon as someone picks seat 1. After that, everyone else finds their own seat. If someone picks the last seat first, the last person is out of luck.']]},
prisoners:{g:['100 prisoners open random boxes. The chance everyone finds their number is almost 0. How good is the best plan?',['About 1%','About 10%','About 31%'],2,()=>{V('n','100');V('m',E('m').options[0].value);X('k')},'About 31%. Each prisoner starts at the box with their own number, then goes to the box with the number they found inside.'],s:[
 ['Color the loops. Can you tell who fails before anyone goes in?',()=>{V('n','100');V('m',E('m').options[0].value);C('lp',true);X('mix')},'Yes. A prisoner walks around the loop that has their number. If a loop is longer than 50, everyone in it fails. If no loop is that long, everyone survives.'],
 ['When the plan fails, how many people fail? Why so many at once?',()=>{V('n','100');V('m',E('m').options[0].value);C('lp',true);X('all')},'Always more than 50, because everyone in the long loop fails together. The plan puts all the bad luck in the same runs.'],
 ['Open boxes at random instead. Does the group ever make it?',()=>{V('n','100');V('m',E('m').options[1].value);C('lp',false);X('all')},'Not in your lifetime. Each person has a 1/2 chance, so all 100 is (1/2)¹⁰⁰.'],
 ['With 10 prisoners, what is the exact chance?',()=>{V('n','10');V('m',E('m').options[0].value);X('k')},'1 − (1/6 + 1/7 + 1/8 + 1/9 + 1/10), about 35.4%. The chance of a loop with exactly k people is 1/k when k is more than half.']]},
birthday:{g:['How many people do you need for a 50% chance that two share a birthday?',['23','60','183'],0,()=>{V('n',23);X('k')},'23, which gives 50.7%. With 22 people it\'s 47.6%.'],s:[
 ['How many people for a 99% chance?',()=>{V('n',57);X('k')},'57. You need all 366 only to be certain.'],
 ['Put in the size of your class. Would you bet on a match?',()=>{V('n',30);X('one')},'With 30 people the chance is about 71%, so bet yes.'],
 ['How many pairs are there with n people?',()=>{V('n',23);X('one')},'n(n − 1)/2. With 23 people that\'s 253 pairs, and each pair is a chance for a match. That\'s why it takes so few people.'],
 ['Add people one at a time until there\'s a match. How long does it usually take?',()=>X('grow'),'It changes a lot, but the average is about 25 people.']]},
bayes:{g:['2% of people use a drug, and the test is right 95% of the time. Someone tests positive. What\'s the chance they use it?',['95%','About 50%','About 28%'],2,()=>X('clr'),'About 28%. Most people don\'t use the drug, so even a small share of them testing positive is a lot of people.'],s:[
 ['Leave the test alone and make drug use more common. What happens?',()=>{X('clr');V('p',20)},'A positive test means more. At 20% it\'s about 83%. The test didn\'t change, only who is taking it.'],
 ['Make false positives 0. What does a positive test mean now?',()=>{X('clr');V('f',0)},'It\'s 100% certain. The only way to test positive is to use the drug.'],
 ['Test the positives again. Why is the second test so much better?',()=>{X('clr');X('again')},'It goes from 28% to about 88%. The second test starts with a group where 28% use the drug, not 2%.'],
 ['How rare does drug use have to be for a positive to be a coin flip?',()=>{X('clr');V('p',5)},'5%. Then true positives (95% of 5%) and false positives (5% of 95%) are equal.']]},
'st-petersburg':{g:['What would you pay to play once?',['$5 or less','$6 to $20','Anything'],null,()=>{V('c',10);X('h')},'There\'s no right answer. The expected prize is infinite, but half the time you win only $2. Most people won\'t pay even $20.'],s:[
 ['Play 10,000 games and watch the average. What causes the jumps?',()=>{X('clr');X('k')},'One giant prize. A single long run of heads can be worth more than thousands of other games put together.'],
 ['What percent of games pay $4 or less?',()=>{X('clr');X('k')},'75%. Half the games pay $2 and a quarter pay $4.'],
 ['Suppose you get nothing after 10 heads in a row. What is the expected prize now?',()=>X('clr'),'$10. Each of the 10 possible prizes adds exactly $1, because the prize doubles and the chance is cut in half.']]},
'porta-potty':{g:['You walk past 30 porta-potties and can\'t go back. How many should you skip before you start choosing?',['About 3','About 11','About 20'],1,()=>{V('N',30);V('r',37);N(1000)},'About 11, which is 37% of them. Then take the first one that beats everything you\'ve seen. You get the best one about 38% of the time.'],s:[
 ['Play it yourself first. Can you beat the rule?',()=>X('go'),'Over a lot of walks, no. No plan gets the very best one more than about 38% of the time with 30 potties.'],
 ['How can the rule lose? What goes wrong if you skip a lot?',()=>{V('r',75);X('watch')},'You can skip the best one by accident, or take a good one before the best shows up. If you skip a lot, you usually skipped the best one.'],
 ['Suppose any of the top 5 is fine. Should you skip more or less?',()=>{V('N',30);V('k',5);V('r',20);N(1000)},'Less. Skipping about 20% gets you a top 5 about 74% of the time.'],
 ['Go from 10 potties to 100. Does it get much harder?',()=>{V('N',100);V('r',37);N(1000)},'Hardly. The chance of getting the best goes from about 40% to about 37%, and it never drops below 1/e.']]},
pokemon:{g:['There are 12 Pokémon, all equally likely. About how many encounters does it take to catch all 12?',['About 12','About 24','About 37'],2,()=>{V('N',12);N(1000)},'About 37. The last few take most of the time.'],s:[
 ['Watch one hunt. How does the first half compare with the second half?',()=>{V('N',12);X('go')},'The first 6 take about 8 encounters. The last 6 take about 29, almost 4 times as long.'],
 ['Try all 151. How many times do you see each one while you wait for the last?',()=>{V('N',151);N(100)},'It takes about 845 encounters, so you see each one between 5 and 6 times on average.'],
 ['Why does the graph have a long tail on the right but not on the left?',()=>{V('N',12);N(10000)},'You can never finish in fewer than 12. But there\'s no limit on bad luck with the last one.']]},
'uniform-sum':{g:['Each stick is a random length from 0 to 1. On average, how many sticks to pass 1?',['Exactly 2','About 2.7','3'],1,()=>T(1,()=>N(1000)),'About 2.718, which is e.'],s:[
 ['Can you ever pass 1 with a single stick?',()=>T(1,()=>X('one')),'No. Every stick is shorter than 1, so you always need at least 2.'],
 ['Do 10 trials and look at the average. Now 1,000. What changes?',()=>T(1,()=>N(10)),'With 10 trials the average jumps around. With 1,000 it stays close to e every time.'],
 ['Set the target to 2. Is the average twice as big?',()=>T(2,()=>N(1000)),'No. It\'s about 4.67, less than 2e ≈ 5.44.'],
 ['For a big target t, the average is close to 2t + ⅔. Where does the ⅔ come from?',()=>T(10,()=>N(1000)),'The last stick goes past the target by about ⅓ on average. Each stick averages ½, so that\'s ⅔ of a stick extra.']]},
galton:{g:['Drop balls through 12 rows of pegs. Which bin will be fullest?',['Bin 0','Bin 6','They\'ll all be about even'],1,()=>{V('r',12);V('p',50);X('h')},'Bin 6. There are 924 paths to the middle and only 1 path to each end.'],s:[
 ['Drop some balls and watch one path. What decides which bin it lands in?',()=>{V('r',6);V('p',50);X('play')},'Only how many times it goes right. The order doesn\'t matter.'],
 ['About what percent land within 2 standard deviations?',()=>{V('r',12);V('p',50);X('h')},'About 96%. The empirical rule says 95%, and it gets closer with more rows.'],
 ['Change the chance to 80%. Where is the center now? Is it still symmetric?',()=>{V('r',12);V('p',80);X('h')},'The center moves to 12 · 0.8 = 9.6. It\'s not quite symmetric. The tail on the left is longer.'],
 ['With 4 rows, what is the chance of landing in bin 0?',()=>{V('r',4);V('p',50);X('h')},'(1/2)⁴ = 1/16, about 6%. The ball has to go left every time.']]},
buffon:{g:['Throw footballs at random and count how many cross a line. What number is hiding in the count?',['e','π','√2'],1,()=>N(1000),'π. The chance of crossing is 2L/(πD), so you can solve for π.'],s:[
 ['Throw 10 and write down your estimate. Reset and repeat. How spread out are they?',()=>{X('reset');N(10)},'Very spread out. With 10 throws you can easily be off by 1 or more.'],
 ['Are more throws always closer to π?',()=>{X('reset');N(100)},'No. The estimate can drift away for a while. But the shaded band keeps getting narrower.'],
 ['How many times more throws do you need to cut the typical distance in half?',()=>{X('reset');N(1000)},'4 times as many. The error shrinks like 1/√N.'],
 ['Do short or long footballs give better estimates?',()=>{V('len',.1);N(1000)},'Long ones. Short footballs hardly ever cross, so each throw tells you less.'],
 ['If L is half of D, what is the chance of crossing?',()=>{V('len',.5);N(1000)},'1/π, about 32%. So π is about N/H, throws divided by crossings.']]},
ants:{g:['Two ants start at opposite corners of a square. On average, how many rounds until they meet?',['1','2','4'],1,()=>{C('far',true);V('sides',4);N(1000)},'2. Each round the gap stays at 2 half the time, and the other half they meet.'],s:[
 ['Put the ants next to each other on 3, 5, 7, and 9 sides. What\'s the pattern in the exact average?',()=>{V('sides',7);C('far',false);V('a',0);V('b',1);N(1000)},'2, 4, 6, 8. With n sides (n odd), it\'s n − 1.'],
 ['Keep them far apart and double the sides. How many times longer does it take?',()=>{C('far',true);V('sides',40);N(1000)},'About 4 times. With 20 sides the average is 50, and with 40 sides it\'s 200. In a random walk, going twice as far takes 4 times as long.'],
 ['Why is the average bigger than the middle run?',()=>{C('far',true);V('sides',12);N(10000)},'A few very long runs pull the average up. The middle run doesn\'t care how long they are.']]},
barnsley:{g:['Start with one dot. Four random rules place all the rest. How many dots until you see a fern?',['About 100','A few thousand','About a million'],1,()=>{V('pre','fern');V('sp',3)},'A few thousand. At first it looks like dust, and then the shape shows up.'],s:[
 ['Go one dot at a time. Can you predict where the next one lands?',()=>{V('pre','fern');X('one')},'You can\'t know which rule comes next. But the biggest rule is picked 85% of the time, so usually the dot moves up a little.'],
 ['Show what each rule does. What do the smaller frames mean?',()=>{V('pre','fern');V('sp',4.6);C('box',true)},'Each rule shrinks the whole fern into one of the small frames. So the fern is made of smaller copies of itself.'],
 ['Turn off the lowest left leaf. What do you lose?',()=>{V('pre','fern');C('box',false);V('sp',4.6);const e=document.querySelectorAll('#rules input')[2];e.value=0;fire(e,'input')},'Every left leaf, all the way up. The other left leaves were copies of the first one.'],
 ['Pick the triangle. What do its three rules have in common?',()=>{V('sp',3.5);V('pre','tri')},'Each one says to go halfway to a corner. That\'s enough to make the Sierpinski triangle.']]},
abundancy:{g:['Add up every divisor of a number, then divide by the number. Can the answer be more than 3?',['No, 3 is the limit','Yes, but it\'s rare'],1,()=>V('n',180),'Yes. 180 is the first one, with abundancy 3.03. There is no limit if you go far enough.'],s:[
 ['Check a few primes. Why are they always deficient?',()=>V('n',7),'A prime p has only two divisors, 1 and p. So its abundancy is 1 + 1/p, which is never more than 1.5.'],
 ['Try multiples of 6. Why is every one bigger than 6 abundant?',()=>V('n',18),'A half, a third, and a sixth of the number add up to the number itself. Add 1 and the number, and you\'re over 2.'],
 ['What is the smallest odd abundant number? Guess first.',()=>{V('n',1);X('oa')},'945 = 3 · 3 · 3 · 5 · 7. Odd numbers have a hard time because they can\'t use ½.'],
 ['What happens to 2, 4, 8, 16, …?',()=>V('n',1024),'They get closer to 2 but never reach it. The abundancy of a power of 2 is always 2 − 1/n.']]},
colors:{g:['Color the primes in rows of 6. How many columns do they use after the first row?',['2','4','All 6'],0,()=>{Q('#pre button:nth-child(3)');V('N',96)},'2. Everything else is a multiple of 2 or 3. So every prime after 3 is 1 more or 1 less than a multiple of 6.'],s:[
 ['Color the multiples of 5 and slide the row length from 4 to 6. What happens to the stripes?',()=>{V('lay','rows');V('w',4);V('N',60);rules=[['mult',5],['none',3],['none',5]];ui();go()},'With rows of 5 they make one column. With 4 or 6 they lean, one way for 4 and the other way for 6, because each row is off by 1.'],
 ['Where do the squares go on the square spiral?',()=>{V('lay','ulam');V('N',400);rules=[['sq',2],['none',3],['none',5]];ui();go()},'On one long diagonal. Even squares go up one end and odd squares go down the other. Each time the spiral fills in a square, it\'s at a corner.'],
 ['Which numbers have an odd number of factors?',()=>{V('lay','rows');V('w',12);V('N',288);rules=[['oddf',2],['none',3],['none',5]];ui();go()},'The perfect squares. Factors come in pairs, except when a factor is paired with itself.']]},
floor:{g:['Pick a random point in the square, divide x by y, and round down. Is the answer even or odd more often?',['Even','Odd','About the same'],0,()=>{X('reset');N(1000)},'Even, about 65% of the time. Half the square has x < y, and there the answer is 0.'],s:[
 ['Point at spots along one line through the bottom left corner. What stays the same?',()=>{X('reset');N(1000)},'The answer. On that line x/y never changes. That\'s why the picture is made of wedges.'],
 ['Where is the wedge for 2? Sketch it, then check.',()=>{V('mode','4');C('full',true)},'Between the lines y = x/2 and y = x/3. That\'s where x/y is at least 2 but less than 3.'],
 ['Watch the average floor. What kind of point makes it jump?',()=>{V('mode','2');C('full',false);X('reset');N(10000)},'A point very close to the bottom edge. Dividing by a tiny y gives a huge number. The average never settles down.']]},
mathdance:{g:['Which dancers never move, no matter what grid you pick?',['The two opposite corners','The middle one','Nobody'],0,()=>{V('n',6);V('m',4)},'The first and the last, in opposite corners. Counting across or up, they get the same number both ways.'],s:[
 ['Make a square grid. How many dances until everyone is home?',()=>{V('n',6);V('m',6);X('one')},'2. The dance flips the grid over its diagonal, and flipping twice puts it back.'],
 ['Try 13 columns and 2 rows. It\'s a perfect shuffle of 26 cards. How many shuffles put the deck back?',()=>{V('n',13);V('m',2);X('all')},'20. Each shuffle multiplies a card\'s position by 2 and takes the remainder after dividing by 25.'],
 ['Swap the rows and columns. What stays the same?',()=>{V('n',2);V('m',13)},'The loops and the number of dances. Swapping them runs the dance backward.']]},
collatz:{g:['Start at 27. About how many steps does it take to reach 1?',['Under 30','About 50','Over 100'],2,()=>{V('n',27);X('go')},'Over 100. It takes 111 steps and climbs all the way to 9,232 first. But 26 takes only 10 steps.'],s:[
 ['Which numbers go straight down and never triple?',()=>{V('n',64);X('go')},'The powers of 2, like 64. Every time you cut one in half, it\'s still even until you reach 1.'],
 ['Every odd number goes up. What always happens on the very next step?',()=>V('n',7),'It gets cut in half. An odd number times 3 is odd, and adding 1 makes it even. So it never goes up twice in a row.'],
 ['Which start under 100 takes the most steps? Look for the highest dot on the bottom graph.',()=>V('N',100),'97, with 118 steps.'],
 ['28 and 29 both take 18 steps. Why? Step through both and look for a match.',()=>{V('n',28);X('one')},'After 3 steps they both land on 22. From there the paths are the same.']]},
life:{g:['Draw 6 cells in a row and press Play. What happens?',['They live forever','They die out','They grow without end'],1,()=>row(6),'They die out after 12 generations. The number you start with matters a lot.'],s:[
 ['Now try 3, 4, 5, and 7 in a row. What does each one turn into?',()=>row(7),'3 flips back and forth forever. 4 becomes a shape that never changes. 5 becomes four flipping lines. 7 becomes four copies of the shape 4 makes.'],
 ['Draw a shape that never changes. What\'s the smallest one?',()=>{V('pat','draw');X('clear')},'4 cells, like a 2 by 2 block. Each cell has 3 neighbors, and no empty cell has 3.'],
 ['Drop the R-pentomino. It has only 5 cells. How long until it settles down?',()=>{V('pat','rpent');V('sp',30)},'On an endless board, 1,103 generations. Here the edges wrap around, so it will be different.'],
 ['Drop a glider. Then click to add another one in its path. What can happen?',()=>{V('pat','glider');V('sp',8)},'They can wipe each other out, leave blocks or flipping lines behind, or make a bigger mess. It depends on exactly how they hit.']]}
};
/* draw k cells in a row in the middle of the Game of Life board */
function row(k){V('pat','draw');E('clear').click();const y=rows>>1,x=(cols-k)>>1;mode=1;line(x,y,x+k-1,y);draw();V('sp',4);E('play').click()}
const me=document.currentScript,here=location.pathname.replace(/\/(index\.html)?$/,'').split('/').pop().replace('.html',''),slug=me.dataset.sim||here,D=G[slug];if(!D)return;
const root='https://pcox44.github.io/',O=[['monty-hall','Monty Hall',1],['penney','Penney\'s Game',1],['blackwell','Blackwell\'s Bet',1],['schur','Schur Colorings'],['airplane','Airplane Seats',1],['prisoners','100 Prisoners',1],['birthday','The Birthday Problem',1],['bayes','The Drug Test Problem',1],['st-petersburg','St. Petersburg Paradox',1],['porta-potty','Porta-Potty Picker'],['pokemon','Gotta Catch \'Em All'],['uniform-sum','Stick Drop'],['galton','Galton Board',1],['buffon','π Football Bombs'],['ants','Ants on a Polygon'],['barnsley','Barnsley Fern'],['abundancy','Abundancy Explorer',1],['colors','Coloring with Numbers'],['floor','Quotient Floor'],['mathdance','Math Dance'],['life','Game of Life'],['collatz','Collatz Path',1]];
const css=document.createElement('style');css.textContent=`.gd{background:#fff;padding:16px 22px 18px;display:grid;gap:12px}
.gd .top{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;justify-content:space-between}.gd h2{margin:0;font-size:1.25rem}
.gd .tabs{display:flex;gap:6px}.gd .tabs button{min-width:42px;padding:6px 8px;border-width:3px;line-height:1.1}.gd .tabs .ok{background:var(--b);color:#fff}.gd .tabs [aria-current]{background:var(--k);color:#fff}
.gd .q{font-size:1.28rem;font-weight:750;line-height:1.3;max-width:58ch;margin:0;outline:none}.gd .act{display:flex;flex-wrap:wrap;gap:8px;padding:0;border:0}.gd .act button{flex:0 1 auto;padding:9px 16px}
.gd .ans{background:var(--paper);border-left:10px solid var(--b);padding:12px 16px;font-size:1.08rem;max-width:74ch;margin:0}.gd .ans b{display:block}
.gd [hidden],.why[hidden]{display:none!important}.gd .pick{background:var(--k);color:#fff}
.ideas.one{grid-template-columns:minmax(0,1fr)}.ideas .top2{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between}.ideas .top2 h2{margin:0}.ideas .why{margin-top:14px}
.nx{display:flex;flex-wrap:wrap;gap:var(--bar)}.nx a{flex:1 1 260px;background:#fff;color:var(--k);padding:16px 22px;font-weight:750;text-underline-offset:3px}.nx a:first-child{background:var(--y)}
@media(max-width:820px){.gd{padding:12px 14px 14px;gap:10px}.gd .q{font-size:1.12rem}.gd .act button{flex:1 1 auto}.gd .tabs button{min-width:40px;min-height:40px}}`;document.head.append(css);
const box=document.createElement('section');box.className='gd';box.setAttribute('aria-label','Explore');document.querySelector('.app').before(box);
const steps=[{q:D.g[0],o:D.g[1],r:D.g[2],set:D.g[3],a:D.g[4]},...D.s.map(s=>({q:s[0],set:s[1],a:s[2]}))].map(s=>({...s,pick:null,ran:0,seen:0}));let at=0;
box.innerHTML='<div class="top"><h2></h2><div class="tabs" role="group" aria-label="Questions"></div></div><p class="q" tabindex="-1"></p><div class="act"></div><p class="ans" role="status" hidden></p>';
const[h2,tabs,q,act,ans]=['h2','.tabs','.q','.act','.ans'].map(s=>box.querySelector(s)),mk=(t,f,c='')=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.className=c;b.onclick=f;return b};
const top=()=>box.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
function show(focus){const s=steps[at],last=at===steps.length-1;h2.textContent=at?'Try This':'Guess First';tabs.replaceChildren(...steps.map((x,i)=>{const b=mk(i+1,()=>{at=i;show()},x.seen?'ok':'');if(i===at)b.setAttribute('aria-current','step');b.setAttribute('aria-label',`Question ${i+1}${x.seen?', done':''}`);return b}));
 q.textContent=s.q;const B=[];if(s.o&&s.pick===null)s.o.forEach((t,i)=>B.push(mk(t,()=>{s.pick=i;show(1)})));else{
  const run=()=>{s.ran=1;s.set();show();top()};B.push(mk(s.ran?'Set It Up Again':s.o?'Test It':'Set It Up',run,s.ran||s.seen?'':'main'));if(!s.seen)B.push(mk('Show the Answer',()=>{s.seen=1;show()},s.ran?'main':''));else if(!last)B.push(mk('Next Question',()=>{at++;show(1)},'main'));else B.push(mk('See Why It Works',()=>{open(1)},'main'))}
 act.replaceChildren(...B);ans.hidden=!(s.seen||s.o&&s.pick!==null);ans.textContent='';
 if(!ans.hidden){if(s.o&&s.pick!==null){const b=document.createElement('b');b.textContent=`You guessed: ${s.o[s.pick]}.${s.seen?s.r===null?'':s.pick===s.r?' You got it!':' Not this time.':' Now test it.'}`;ans.append(b)}if(s.seen)ans.append(s.a)}
 if(focus)q.focus({preventScroll:true})}
/* the explanation stays closed until you want it */
const ideas=document.querySelector('.ideas'),why=ideas.children[0],tl=why.querySelector('h2'),body=document.createElement('div');ideas.classList.add('one');while(ideas.children[1])ideas.children[1].remove();
body.className='why';body.hidden=true;[...why.childNodes].forEach(n=>{if(n!==tl)body.append(n)});const hd=document.createElement('div');hd.className='top2';const bt=mk('Show Me Why',()=>open(body.hidden));bt.setAttribute('aria-expanded','false');hd.append(tl,bt);why.append(hd,body);
function open(o){body.hidden=!o;bt.textContent=o?'Hide':'Show Me Why';bt.setAttribute('aria-expanded',!!o);if(o)ideas.scrollIntoView({block:'nearest',behavior:'smooth'})}
const i=O.findIndex(x=>x[0]===slug),n=O[(i+1)%O.length],nx=document.createElement('nav');nx.className='nx';nx.setAttribute('aria-label','More');nx.innerHTML=`<a href="${n[2]?root+'math/sims/'+n[0]+'.html':root+n[0]+'/'}">Next: ${n[1]}</a><a href="${root}math/cool.html">All the Cool Math Stuff</a>`;ideas.after(nx);
show();
})();
