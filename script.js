const second = document.querySelector('.seconds');
const minutes = document.querySelector('.minutes');

const minute = document.querySelector('.minute');
const hour = document.querySelector('.hour');

for (let s = 0; s < 60; s++) {
    const mSpikeEl = document.createElement('i');
    const sSpikeEl = document.createElement('i');
    mSpikeEl.className = 'spike';
    sSpikeEl.className = 'spike';
    mSpikeEl.style.setProperty('--rotate', `${6 * s}deg`);
    sSpikeEl.style.setProperty('--rotate', `${6 * s}deg`);
    mSpikeEl.setAttribute('data-i', s);
    sSpikeEl.setAttribute('data-i', s);

    second.append(sSpikeEl);
    minutes.append(mSpikeEl);
}

let minuteAngle = 0;
let secondAngle = 0;

function getTime() {
    const data = new Date();
    const s = data.getSeconds();
    const m = data.getMinutes();
    const h = data.getHours();

    hour.textContent = h;
    minute.textContent = m;

    minuteAngle = m * 6;
    minutes.style.setProperty("--dRotate", `${minuteAngle}deg`);

    secondAngle = s * 6; // smoother
    second.style.setProperty("--dRotate", `${secondAngle}deg`);
}

getTime();
setInterval(getTime, 1000);
