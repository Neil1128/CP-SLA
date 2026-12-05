
// TIME AND VELOCITY DATA

const t = [0,1,2,3,4,5,6,7,8,9,10];

const v = [0,3,7,12,16,19,20,20,18,15,12];


// TRAPEZOIDAL RULE CALCULATION

const s = [0];

for (let i = 1; i < t.length; i++) {

    s.push(
        s[i-1] +
        0.5 * (v[i] + v[i-1]) * (t[i] - t[i-1])
    );

}


// RECTANGLE RULE CALCULATION

const rect = v.slice(0,-1).reduce((a,b) => a+b, 0);


// DISPLAY TOTAL DISPLACEMENT

document.getElementById('trapTotal').textContent =
    s[s.length-1].toFixed(2) + ' m';

document.getElementById('rectTotal').textContent =
    rect.toFixed(2) + ' m';


// GENERATE DATA TABLE

document.getElementById('dataRows').innerHTML =
    t.map((x,i) =>
        `<tr>
            <td>${x}</td>
            <td>${v[i]}</td>
            <td>${s[i].toFixed(2)}</td>
        </tr>`
    ).join('');


// SLIDER AND TIMER

const slider = document.getElementById('timeSlider');

let timer = null;


// GRAPH AXES FUNCTION

function axes(ctx,w,h,ymax,label) {

    ctx.clearRect(0,0,w,h);

    const L=48, R=16, T=18, B=38;

    ctx.strokeStyle='#8b98a9';
    ctx.lineWidth=1;

    ctx.beginPath();
    ctx.moveTo(L,T);
    ctx.lineTo(L,h-B);
    ctx.lineTo(w-R,h-B);
    ctx.stroke();

    ctx.font='12px Arial';
    ctx.fillStyle='#536174';

    for(let k=0;k<=4;k++) {

        let y=h-B-k*(h-B-T)/4;

        ctx.strokeStyle='#e8edf4';
        ctx.beginPath();
        ctx.moveTo(L,y);
        ctx.lineTo(w-R,y);
        ctx.stroke();

        ctx.fillText((ymax*k/4).toFixed(0),8,y+4);
    }

    for(let k=0;k<=10;k+=2) {

        let x=L+k*(w-L-R)/10;

        ctx.fillText(k,x-4,h-15);
    }

    ctx.fillText('Time (s)',w/2-25,h-3);

    ctx.save();

    ctx.translate(13,h/2+25);
    ctx.rotate(-Math.PI/2);
    ctx.fillText(label,0,0);

    ctx.restore();

    return {
        X:x=>L+x*(w-L-R)/10,
        Y:y=>h-B-y/ymax*(h-B-T),
        L,R,T,B
    };

}


// DRAW BOTH GRAPHS

function draw() {

    // VELOCITY VS TIME GRAPH

    const cv=document.getElementById('vChart');
    const c=cv.getContext('2d');

    const g=axes(c,cv.width,cv.height,22,'Velocity (m/s)');

    c.beginPath();

    c.moveTo(g.X(0),g.Y(0));

    for(let i=0;i<t.length;i++) {
        c.lineTo(g.X(t[i]),g.Y(v[i]));
    }

    c.lineTo(g.X(10),g.Y(0));
    c.closePath();

    c.fillStyle='rgba(35,132,190,.22)';
    c.fill();

    c.beginPath();

    t.forEach((x,i)=>
        i ? c.lineTo(g.X(x),g.Y(v[i]))
          : c.moveTo(g.X(x),g.Y(v[i]))
    );

    c.strokeStyle='#1478b8';
    c.lineWidth=3;
    c.stroke();

    t.forEach((x,i)=>{

        c.beginPath();
        c.arc(g.X(x),g.Y(v[i]),4,0,Math.PI*2);
        c.fillStyle='#1478b8';
        c.fill();

    });


    // DISPLACEMENT VS TIME GRAPH

    const cs=document.getElementById('sChart');
    const d=cs.getContext('2d');

    const h=axes(d,cs.width,cs.height,150,'Displacement (m)');

    d.beginPath();

    s.forEach((y,i)=>
        i ? d.lineTo(h.X(t[i]),h.Y(y))
          : d.moveTo(h.X(t[i]),h.Y(y))
    );

    d.strokeStyle='#23945f';
    d.lineWidth=3;
    d.stroke();

    s.forEach((y,i)=>{

        d.beginPath();
        d.arc(h.X(t[i]),h.Y(y),4,0,Math.PI*2);
        d.fillStyle='#23945f';
        d.fill();

    });

}


// UPDATE SIMULATION

function update(i) {

    slider.value=i;

    document.getElementById('sliderVal').textContent=i;
    document.getElementById('timeVal').textContent=i;

    document.getElementById('velVal').textContent=v[i];

    document.getElementById('dispVal').textContent=
        s[i].toFixed(2);

    document.getElementById('car').style.left=
        (5+i*9)+'%';

}


// STOP SIMULATION

function stop() {

    if(timer) {
        clearInterval(timer);
        timer=null;
    }

    document.getElementById('play').textContent='▶ Play';

}


// SLIDER FUNCTIONALITY

slider.addEventListener('input',()=>{

    stop();

    update(+slider.value);

});


// PLAY AND PAUSE BUTTON

document.getElementById('play').addEventListener('click',()=>{

    if(timer) {
        stop();
        return;
    }

    if(+slider.value>=10) {
        update(0);
    }

    document.getElementById('play').textContent='Ⅱ Pause';

    timer=setInterval(()=>{

        let n=+slider.value+1;

        update(n);

        if(n>=10) {
            stop();
        }

    },850);

});


// RESET BUTTON

document.getElementById('reset').addEventListener('click',()=>{

    stop();

    update(0);

});


// INITIALIZE PROJECT

draw();

update(0);
