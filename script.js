/* =====================
script.js
===================== */
/* Cole em script.js */
const ctx = document.getElementById('statsChart');


new Chart(ctx, {
type: 'line',
data: {
labels: ['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez'],
datasets: [{
label: 'Acessos Mensais',
data: [120, 190, 300, 250, 400, 380, 460, 500, 480, 530, 600, 650],
borderWidth: 3,
tension: 0.4,
borderColor: 'rgb(96,165,250)',
backgroundColor: 'rgba(96,165,250,0.3)'
}]
},
options: {
scales: {
y: {
beginAtZero: true
}
}
}
});